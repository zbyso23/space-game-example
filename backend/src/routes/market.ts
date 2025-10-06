import { Router } from 'express';
import { authMiddleware } from '../middleware/authMiddleware';

export const marketRouter = Router();

marketRouter.get('/market/:location', authMiddleware, (req, res) => {
  const store = (req as any).store;
  const location = req.params.location;

  if (typeof location !== 'string') {
    return res.status(400).json({ error: 'Missing or invalid location' });
  }

  const prices = store.markets.getPrices(location as any);
  res.json({ location, prices });
});
