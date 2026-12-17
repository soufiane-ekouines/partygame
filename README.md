# PartyPlay

PartyPlay is a Vite and React party-game application.

## Vercel deployment

The repository includes `vercel.json` for a static Vite deployment:

- Build command: `npm run build`
- Output directory: `dist`
- Node.js: 20 or newer

Import the repository into Vercel and deploy it. No environment variables are required for the static Firebase client configuration in `firebase-applet-config.json`.

## Backend limitation

The current multiplayer and license backend is implemented in `server.ts` as a long-running Express and WebSocket process with local file storage. It is not supported by a static Vercel deployment.

Before enabling multiplayer or license administration on Vercel, run the backend on a persistent Node.js host that supports WebSockets and persistent storage, or migrate its rooms and license data to Vercel-compatible external services such as Firebase/Firestore and a hosted WebSocket service.
