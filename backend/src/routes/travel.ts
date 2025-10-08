import { Router } from "express";
import { authMiddleware } from "../middleware/authMiddleware";

export const travelRouter = Router();

travelRouter.get('/travel/:location', authMiddleware, (req, res) => {
  const store = req.store;
  const location = req.params.location;

  if (typeof location !== 'string') {
    return res.status(400).json({ error: 'Missing or invalid location' });
  }

  store.travel();
  res.json({ location });
});
