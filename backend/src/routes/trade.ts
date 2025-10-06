import { Router } from "express";
import type { Resource } from "../stores/types";
import { authMiddleware } from "../middleware/authMiddleware";

export const tradeRouter = Router();

tradeRouter.post('/buy', authMiddleware, (req, res) => {
  const store = (req as any).store;
  const resource = req.body?.resource as Resource;
  const location = req.body?.location;

  if (!resource || typeof resource !== 'object' || typeof location !== 'string') {
    return res.status(400).json({ error: 'Invalid data' });
  }

  try {
    store.buy(location, resource);
    res.json(store.getState());
  } catch (e: any) {
    res.status(400).json({ error: e.message });
  }
});

tradeRouter.post('/sell', authMiddleware, (req, res) => {
  const store = (req as any).store;
  const resource = req.body?.resource as Resource;
  const location = req.body?.location;

  if (!resource || typeof resource !== 'object' || typeof location !== 'string') {
    return res.status(400).json({ error: 'Invalid data' });
  }

  try {
    store.sell(location, resource);
    res.json(store.getState());
  } catch (e: any) {
    res.status(400).json({ error: e.message });
  }
});
