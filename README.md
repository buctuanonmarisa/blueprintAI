# Presales Analyzer — Local Setup

This project uses npm workspaces: a React frontend (`client`) and an Express TypeScript backend (`server`). Follow these steps to run it locally on Windows PowerShell.

Prerequisites
- Node.js v18+ and npm (check with `node -v` and `npm -v`).

Quick start (development)
1. Open PowerShell and change to the project root:

```powershell
cd "C:\Users\Marisa Buctuanon\Desktop\Personal Projects\Presales"
```

2. Install dependencies (root workspace installs both `client` and `server`):

```powershell
npm install
```

3. Set the required environment variable and start both dev servers:

```powershell
$env:ANTHROPIC_API_KEY="your_real_anthropic_key"
npm run dev
```

- Frontend dev server: http://localhost:5173
- Backend dev server: http://localhost:3001 (default, see `server/src/config/env.ts`)

Run only client or only server

```powershell
# client only
npm run dev -w client

# server only (ensure ANTHROPIC_API_KEY is set)
$env:ANTHROPIC_API_KEY="your_real_anthropic_key"
npm run dev -w server
```

Build & run production

```powershell
# build both packages
npm run build

# set production env and start the built server
$env:NODE_ENV="production"
$env:ANTHROPIC_API_KEY="your_real_anthropic_key"
npm start
```

Notes
- The server will serve the built client when `NODE_ENV=production`. See the server's startup and static-serve logic in [server/src/index.ts](server/src/index.ts#L1-L40).
- Required env vars are read in [server/src/config/env.ts](server/src/config/env.ts#L1-L20). At minimum set `ANTHROPIC_API_KEY`.

Optional: create a `server/.env` file (only used for local dev with `dotenv`):

```
ANTHROPIC_API_KEY=your_real_anthropic_key
PORT=3001
NODE_ENV=development
```

Troubleshooting
- If `npm run dev` fails: ensure Node/npm versions, remove `node_modules` and reinstall: `npm ci` or `npm install`.
- If server complains about a missing env var, confirm `ANTHROPIC_API_KEY` is set in the shell or `server/.env`.
