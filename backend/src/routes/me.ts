import { Router } from 'express';
import { authMiddleware } from '../middleware/authMiddleware';

export const meRouter = Router();

meRouter.get('/me', authMiddleware, (req, res) => {
  const store = (req as any).store;
  res.json(store.getState());
});
