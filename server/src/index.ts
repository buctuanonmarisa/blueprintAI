import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { config } from './config/env.js';
import { analyzeRouter } from './presentation/analyzeRouter.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();

// ── Middleware ────────────────────────────────────────────────────────────────
app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(express.json({ limit: '50kb' }));

// ── API routes ────────────────────────────────────────────────────────────────
app.use('/api', analyzeRouter);

// ── Serve React app in production ─────────────────────────────────────────────
if (config.nodeEnv === 'production') {
  const clientDist = path.join(__dirname, '../../client/dist');
  app.use(express.static(clientDist));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(clientDist, 'index.html'));
  });
}

// ── Start server ──────────────────────────────────────────────────────────────
app.listen(config.port, () => {
  console.log(`\n🚀 Server running on http://localhost:${config.port}`);
  if (config.nodeEnv !== 'production') {
    console.log(`   Frontend dev server: http://localhost:5173`);
  }
});
