/**
 * MASTERPIECE API — Vercel serverless function.
 * Serves the same fixed routes as the original Cloudflare Worker.
 * This is a fixed upstream allow-list, not an arbitrary URL proxy.
 */
const ALLOWED_ORIGINS = new Set([
  "https://abrkosty08-dev.github.io",
  "https://my-music-weve.vercel.app",
  "https://masterpice-git-main-kosty-abr-lp.vercel.app"
]);

function setCors(req, res) {
  const origin = req.headers.origin || "";
  if (origin && ALLOWED_ORIGINS.has(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
  }
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "content-type");
  res.setHeader("Access-Control-Max-Age", "86400");
  res.setHeader("X-Content-Type-Options", "nosniff");
  return origin;
}

function sendJson(res, status, data) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(data));
}

function param(url, key, max = 120) {
  return (url.searchParams.get(key) || "").trim().slice(0, max);
}

async function upstream(url, headers = {}, ttl = 60) {
  const response = await fetch(url, {
    headers: {
      "user-agent": "MASTERPIECE-Music-Web/1.0",
      ...headers
    }
  });
  if (!response.ok) {
    throw new Error("Upstream service returned " + response.status);
  }
  return {
    body: await response.text(),
    contentType: response.headers.get("content-type") || "application/json; charset=utf-8",
    cacheControl: "public, max-age=" + ttl + ", s-maxage=" + ttl
  };
}

module.exports = async function handler(req, res) {
  const origin = setCors(req, res);
  const url = new URL(req.url || "/", "https://" + (req.headers.host || "localhost"));

  if (req.method === "OPTIONS") {
    res.statusCode = 204;
    return res.end();
  }
  if (req.method !== "GET") {
    return sendJson(res, 405, { error: "Method not allowed" });
  }
  if (origin && !ALLOWED_ORIGINS.has(origin)) {
    return sendJson(res, 403, { error: "Origin not allowed" });
  }

  try {
    const route = url.pathname;
    if (route === "/api/health") {
      return sendJson(res, 200, { ok: true, service: "MASTERPIECE API", version: 1 });
    }
    if (route === "/api/adapters") {
      return sendJson(res, 200, { adapters: [
        { id: "musicbrainz", status: "ready", features: ["artist-search", "release-search", "recording-search"] },
        { id: "deezer", status: "ready", features: ["track-search", "charts", "30-second-previews"] },
        { id: "listenbrainz", status: "ready", features: ["trending-artists", "popular-recordings"] },
        { id: "discogs", status: process.env.DISCOGS_TOKEN ? "ready" : "needs-secret", features: ["artist-search", "release-search"] }
      ]});
    }
    if (route === "/api/search") {
      const query = param(url, "q", 160);
      if (!query || query.length < 2) return sendJson(res, 400, { error: "Enter at least 2 characters." });
      const encoded = encodeURIComponent(query);
      // Deezer exposes separate public metadata search endpoints for artists, albums and tracks.
      const requests = await Promise.allSettled([
        upstream("https://api.deezer.com/search/artist?q=" + encoded + "&limit=6", {}, 45),
        upstream("https://api.deezer.com/search/album?q=" + encoded + "&limit=6", {}, 45),
        upstream("https://api.deezer.com/search/track?q=" + encoded + "&limit=8", {}, 45)
      ]);
      const parse = (result) => {
        if (result.status !== "fulfilled") return null;
        try {
          const value = JSON.parse(result.value.body);
          return value && Array.isArray(value.data) ? value.data : null;
        } catch { return null; }
      };
      const artists = parse(requests[0]);
      const albums = parse(requests[1]);
      const tracks = parse(requests[2]);
      const sources = {
        deezerArtists: !!artists,
        deezerAlbums: !!albums,
        deezerTracks: !!tracks
      };
      if (!Object.values(sources).some(Boolean)) {
        return sendJson(res, 502, { error: "Music search is temporarily unavailable.", sources });
      }
      res.setHeader("Cache-Control", "public, max-age=15, s-maxage=30, stale-while-revalidate=120");
      return sendJson(res, 200, {
        artists: artists || [],
        releases: albums || [],
        tracks: tracks || [],
        sources
      });
    }
    if (route === "/api/catalog") {
      const result = await upstream("https://raw.githubusercontent.com/NuclearPlayer/plugin-registry/master/plugins.json", {}, 300);
      res.setHeader("Content-Type", result.contentType);
      res.setHeader("Cache-Control", result.cacheControl);
      return res.end(result.body);
    }
    if (route === "/api/musicbrainz/search") {
      const query = param(url, "q", 160);
      if (!query) return sendJson(res, 400, { error: "Missing q" });
      const entity = param(url, "type", 20) || "recording";
      if (!["artist", "release", "recording"].includes(entity)) {
        return sendJson(res, 400, { error: "Unsupported type" });
      }
      const target = "https://musicbrainz.org/ws/2/" + entity + "/?query=" +
        encodeURIComponent(query) + "&fmt=json&limit=15";
      const result = await upstream(target, { accept: "application/json" }, 30);
      res.setHeader("Content-Type", result.contentType);
      res.setHeader("Cache-Control", result.cacheControl);
      return res.end(result.body);
    }
    if (route === "/api/deezer/search") {
      const query = param(url, "q", 160);
      if (!query) return sendJson(res, 400, { error: "Missing q" });
      const target = "https://api.deezer.com/search/track?q=" + encodeURIComponent(query) + "&limit=20";
      const result = await upstream(target, {}, 45);
      res.setHeader("Content-Type", result.contentType);
      res.setHeader("Cache-Control", result.cacheControl);
      return res.end(result.body);
    }
    if (route === "/api/deezer/track") {
      const id = param(url, "id", 20);
      if (!/^\d+$/.test(id)) return sendJson(res, 400, { error: "A valid Deezer track id is required." });
      const result = await upstream("https://api.deezer.com/track/" + id, {}, 30);
      let track = null;
      try { track = JSON.parse(result.body); } catch { track = null; }
      if (!track || !track.id) return sendJson(res, 502, { error: "Track information is temporarily unavailable." });
      res.setHeader("Cache-Control", "no-store");
      return sendJson(res, 200, { track });
    }
    if (route === "/api/deezer/artist") {
      const id = param(url, "id", 20);
      if (!/^\d+$/.test(id)) return sendJson(res, 400, { error: "A valid Deezer artist id is required." });
      const requests = await Promise.allSettled([
        upstream("https://api.deezer.com/artist/" + id, {}, 120),
        upstream("https://api.deezer.com/artist/" + id + "/top?limit=10", {}, 90),
        upstream("https://api.deezer.com/artist/" + id + "/albums?limit=12", {}, 120)
      ]);
      const parse = (result) => {
        if (result.status !== "fulfilled") return null;
        try { return JSON.parse(result.value.body); } catch { return null; }
      };
      const artist = parse(requests[0]);
      const tracksData = parse(requests[1]);
      const albumsData = parse(requests[2]);
      if (!artist) return sendJson(res, 502, { error: "Artist information is temporarily unavailable." });
      res.setHeader("Cache-Control", "public, max-age=60, s-maxage=120, stale-while-revalidate=300");
      return sendJson(res, 200, {
        artist,
        tracks: tracksData && Array.isArray(tracksData.data) ? tracksData.data : [],
        albums: albumsData && Array.isArray(albumsData.data) ? albumsData.data : []
      });
    }
    if (route === "/api/deezer/album") {
      const id = param(url, "id", 20);
      if (!/^\d+$/.test(id)) return sendJson(res, 400, { error: "A valid Deezer album id is required." });
      const requests = await Promise.allSettled([
        upstream("https://api.deezer.com/album/" + id, {}, 120),
        upstream("https://api.deezer.com/album/" + id + "/tracks?limit=30", {}, 90)
      ]);
      const parse = (result) => {
        if (result.status !== "fulfilled") return null;
        try { return JSON.parse(result.value.body); } catch { return null; }
      };
      const album = parse(requests[0]);
      const tracksData = parse(requests[1]);
      if (!album) return sendJson(res, 502, { error: "Album information is temporarily unavailable." });
      res.setHeader("Cache-Control", "public, max-age=60, s-maxage=120, stale-while-revalidate=300");
      return sendJson(res, 200, {
        album,
        tracks: tracksData && Array.isArray(tracksData.data) ? tracksData.data : []
      });
    }
    if (route === "/api/deezer/charts") {
      const result = await upstream("https://api.deezer.com/chart/0/tracks?limit=20", {}, 180);
      res.setHeader("Content-Type", result.contentType);
      res.setHeader("Cache-Control", result.cacheControl);
      return res.end(result.body);
    }
    if (route === "/api/listenbrainz/trending") {
      const result = await upstream("https://api.listenbrainz.org/1/stats/sitewide/artists?range=week&count=20", {}, 300);
      res.setHeader("Content-Type", result.contentType);
      res.setHeader("Cache-Control", result.cacheControl);
      return res.end(result.body);
    }
    if (route === "/api/discogs/search") {
      if (!process.env.DISCOGS_TOKEN) {
        return sendJson(res, 503, { error: "Discogs API token is not configured on the server." });
      }
      const query = param(url, "q", 160);
      if (!query) return sendJson(res, 400, { error: "Missing q" });
      const target = "https://api.discogs.com/database/search?q=" +
        encodeURIComponent(query) + "&type=release&per_page=15";
      const result = await upstream(target, {
        authorization: "Discogs token=" + process.env.DISCOGS_TOKEN
      }, 60);
      res.setHeader("Content-Type", result.contentType);
      res.setHeader("Cache-Control", result.cacheControl);
      return res.end(result.body);
    }
    return sendJson(res, 404, { error: "Route not found" });
  } catch (error) {
    return sendJson(res, 502, {
      error: error && error.message ? error.message : "Upstream request failed"
    });
  }
};
