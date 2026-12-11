/**
 * MASTERPIECE API — Cloudflare Worker
 * Fixed upstream allow-list; never acts as an arbitrary URL proxy.
 */
const ALLOWED_ORIGINS = new Set([
  "https://abrkosty08-dev.github.io",
  "https://my-music-weve.vercel.app",
  "https://masterpice-git-main-kosty-abr-lp.vercel.app",
  "http://localhost:8787",
  "http://127.0.0.1:8787",
  "http://localhost:8788",
  "http://127.0.0.1:8788"
]);
const JSON_HEADERS = { "content-type": "application/json; charset=utf-8" };
function json(data, status=200, origin="") {
  return new Response(JSON.stringify(data), { status, headers: {
    ...JSON_HEADERS,
    "access-control-allow-origin": ALLOWED_ORIGINS.has(origin) ? origin : "https://abrkosty08-dev.github.io",
    "access-control-allow-methods": "GET, OPTIONS",
    "access-control-allow-headers": "content-type",
    "access-control-max-age": "86400",
    "vary": "Origin",
    "x-content-type-options": "nosniff"
  }});
}
function cors(origin) {
  return new Response(null, { status: 204, headers: {
    "access-control-allow-origin": ALLOWED_ORIGINS.has(origin) ? origin : "https://abrkosty08-dev.github.io",
    "access-control-allow-methods": "GET, OPTIONS",
    "access-control-allow-headers": "content-type",
    "access-control-max-age": "86400",
    "vary": "Origin"
  }});
}
function param(url, key, max=120) {
  return (url.searchParams.get(key) || "").trim().slice(0,max);
}
async function upstream(url, headers={}, ttl=300) {
  const cacheKey = new Request(url, { method: "GET" });
  const cache = caches.default;
  const cached = await cache.match(cacheKey);
  if (cached) return cached;
  const response = await fetch(url, { headers: { "user-agent": "MASTERPIECE-Music-Web/1.0 (GitHub Pages)", ...headers } });
  if (!response.ok) throw new Error("Upstream service returned " + response.status);
  const body = await response.text();
  const result = new Response(body, { status: 200, headers: {
    "content-type": response.headers.get("content-type") || "application/json; charset=utf-8",
    "cache-control": "public, max-age=" + ttl,
    "x-content-type-options": "nosniff"
  }});
  await cache.put(cacheKey, result.clone());
  return result;
}
export default {
  async fetch(request, env) {
    const origin = request.headers.get("origin") || "";
    const url = new URL(request.url);
    if (request.method === "OPTIONS") return cors(origin);
    if (request.method !== "GET") return json({ error: "Method not allowed" }, 405, origin);
    if (origin && !ALLOWED_ORIGINS.has(origin)) return json({ error: "Origin not allowed" }, 403, origin);
    try {
      if (url.pathname === "/" || url.pathname === "/health") return json({ ok: true, service: "MASTERPIECE API", version: 1 }, 200, origin);
      if (url.pathname === "/api/adapters") return json({ adapters: [
        { id: "musicbrainz", status: "ready", features: ["artist-search", "release-search", "recording-search"] },
        { id: "deezer", status: "ready", features: ["track-search", "charts", "30-second-previews"] },
        { id: "listenbrainz", status: "ready", features: ["trending-artists", "popular-recordings"] },
        { id: "discogs", status: env.DISCOGS_TOKEN ? "ready" : "needs-secret", features: ["artist-search", "release-search"] }
      ]}, 200, origin);
      if (url.pathname === "/api/catalog") {
        const response = await upstream("https://raw.githubusercontent.com/NuclearPlayer/plugin-registry/master/plugins.json", {}, 300);
        return new Response(response.body, { status: 200, headers: { ...Object.fromEntries(response.headers), "access-control-allow-origin": origin || "https://abrkosty08-dev.github.io", "vary": "Origin" } });
      }
      if (url.pathname === "/api/musicbrainz/search") {
        const query = param(url, "q", 160);
        if (!query) return json({ error: "Missing q" }, 400, origin);
        const entity = param(url, "type", 20) || "recording";
        if (!["artist","release","recording"].includes(entity)) return json({ error: "Unsupported type" }, 400, origin);
        const target = "https://musicbrainz.org/ws/2/" + entity + "/?query=" + encodeURIComponent(query) + "&fmt=json&limit=15";
        const response = await upstream(target, { accept: "application/json" }, 30);
        return new Response(response.body, { status: 200, headers: { ...Object.fromEntries(response.headers), "access-control-allow-origin": origin, "vary": "Origin" } });
      }
      if (url.pathname === "/api/deezer/search") {
        const query = param(url, "q", 160);
        if (!query) return json({ error: "Missing q" }, 400, origin);
        const target = "https://api.deezer.com/search/track?q=" + encodeURIComponent(query) + "&limit=20";
        const response = await upstream(target, {}, 45);
        return new Response(response.body, { status: 200, headers: { ...Object.fromEntries(response.headers), "access-control-allow-origin": origin, "vary": "Origin" } });
      }
      if (url.pathname === "/api/deezer/charts") {
        const target = "https://api.deezer.com/chart/0/tracks?limit=20";
        const response = await upstream(target, {}, 180);
        return new Response(response.body, { status: 200, headers: { ...Object.fromEntries(response.headers), "access-control-allow-origin": origin, "vary": "Origin" } });
      }
      if (url.pathname === "/api/listenbrainz/trending") {
        const target = "https://api.listenbrainz.org/1/stats/sitewide/artists?range=week&count=20";
        const response = await upstream(target, {}, 300);
        return new Response(response.body, { status: 200, headers: { ...Object.fromEntries(response.headers), "access-control-allow-origin": origin, "vary": "Origin" } });
      }
      if (url.pathname === "/api/discogs/search") {
        if (!env.DISCOGS_TOKEN) return json({ error: "Discogs API token is not configured on the server." }, 503, origin);
        const query = param(url, "q", 160);
        if (!query) return json({ error: "Missing q" }, 400, origin);
        const target = "https://api.discogs.com/database/search?q=" + encodeURIComponent(query) + "&type=release&per_page=15";
        const response = await upstream(target, { authorization: "Discogs token=" + env.DISCOGS_TOKEN }, 60);
        return new Response(response.body, { status: 200, headers: { ...Object.fromEntries(response.headers), "access-control-allow-origin": origin, "vary": "Origin" } });
      }
      return json({ error: "Route not found" }, 404, origin);
    } catch (error) {
      return json({ error: error && error.message ? error.message : "Upstream request failed" }, 502, origin);
    }
  }
};
