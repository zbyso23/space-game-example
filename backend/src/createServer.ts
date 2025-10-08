import express from 'express';
import cors from 'cors';
import { tradeRouter } from './routes/trade';
import { marketRouter } from './routes/market';
import { authRouter } from './routes/auth';
import { meRouter } from './routes/me';
import { travelRouter } from './routes/travel';

export const createServer = () => {
  const app = express();
  app.use(cors());
  app.use(express.json());

  app.use('/api', authRouter);
  app.use('/api', meRouter);
  app.use('/api', tradeRouter);
  app.use('/api', marketRouter);
  app.use('/api', travelRouter);

  return app;
}
