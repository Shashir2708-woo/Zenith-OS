import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { aiRouter } from './routes/ai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, '.env') });
dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3002;

// Middleware
app.use(cors({ origin: '*' }));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Health Check
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ONLINE',
    system: 'ZENITH Personal Intelligence OS Server',
    version: '4.8.0',
    timestamp: Date.now(),
    port: PORT,
  });
});

// AI Routes
app.use('/api', aiRouter);

// Start Server
const server = app.listen(PORT, '0.0.0.0', () => {
  console.log(`========================================`);
  console.log(`  ZENITH AI CORE BACKEND ONLINE        `);
  console.log(`  Endpoint: http://localhost:${PORT}     `);
  console.log(`========================================`);
});

export default app;
