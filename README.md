# PartyPlay

PartyPlay is a Vite and React party-game application.

## Vercel deployment

The repository includes `vercel.json` for a static Vite deployment:

- Build command: `npm run build`
- Output directory: `dist`
- Node.js: 20 or newer

Import the repository into Vercel and deploy it. This deploys the frontend only. Configure `VITE_API_BASE_URL` in the Vercel project settings to point to the backend's HTTPS origin, then redeploy. Optionally set `VITE_WS_URL` to the backend's `wss://.../ws` endpoint; otherwise it is derived from the API URL.

## Backend limitation

The current multiplayer and license backend is implemented in `server.ts` as a long-running Express and WebSocket process with local file storage. It is not supported by a static Vercel deployment. Run it on a persistent Node.js host with WebSocket support and persistent storage.

On the backend host, set `CORS_ALLOWED_ORIGINS` to the exact Vercel site origin (and any preview origins you use). Set `ADMIN_EMAIL` and a stable `LICENSE_HMAC_SECRET` on the backend as well. Without a configured backend, multiplayer and license API requests will show a configuration message instead of the JSON parsing error.
