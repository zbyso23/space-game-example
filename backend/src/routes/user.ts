import { Router } from "express";
import { createUser, getUserStoreByToken } from "../session";

export const userRouter = Router();

userRouter.post("/login", (req, res) => {
  const { name } = req.body;
  if (!name || typeof name !== "string") {
    return res.status(400).json({ error: "Name is required" });
  }
  const { token } = createUser(name);
  res.json({ token });
});

userRouter.get("/me", (req, res) => {
  try {
    const auth = req.headers.authorization;
    const userStore = getUserStoreByToken(auth);
    res.json(userStore.getState());
  } catch {
    res.status(401).json({ error: "Missing or invalid token" });
  }
});
