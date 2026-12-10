# MASTERPIECE API

GitHub Pages hosts the frontend; Cloudflare Workers hosts the API.

## Deploy on Windows (PowerShell)

```powershell
cd backend
npm install
npx wrangler login
npx wrangler deploy
```

Copy the Worker URL shown by Wrangler. In MASTERPIECE open Plugins → Connect server and paste the URL. The website checks `/health` before saving it in this browser.

## Discogs (optional)

Create a Discogs API token and configure it as a Worker secret:

```powershell
npx wrangler secret put DISCOGS_TOKEN
```

Never put API tokens in frontend files or localStorage.

## Working server-backed adapters

- MusicBrainz: artist, release and recording search.
- Deezer Dashboard: charts and official 30-second preview URLs where provided.
- ListenBrainz Dashboard: trending artists.
- Discogs: release search after `DISCOGS_TOKEN` is configured.

The remaining Nuclear Player catalogue entries are still marked as being adapted. Nuclear desktop plugins are not automatically compatible with a browser; streaming providers, OAuth flows, native tools and downloader-based plugins require separate implementation, provider credentials and testing.
