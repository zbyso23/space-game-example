import type { Request, Response, NextFunction } from 'express';
import { getUserStoreByToken } from '../session';

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const token = req.headers['x-token'];
  if (typeof token !== 'string') {
    return res.status(401).json({ error: 'Missing or invalid token' });
  }

  try {
    const store = getUserStoreByToken(token);
    (req as any).store = store;
    next();
  } catch (e: any) {
    res.status(401).json({ error: e.message });
  }
};
