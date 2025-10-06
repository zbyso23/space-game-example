import { Router } from 'express';
import { createUser } from '../session';

export const authRouter = Router();

authRouter.post('/login', (req, res) => {
  const name = req.body?.name;
  if (!name || typeof name !== 'string') {
    return res.status(400).json({ error: 'Invalid name' });
  }
  const { token } = createUser(name);
  res.json({ token });
});