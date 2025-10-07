import { UserStore } from "./stores/UserStore";

declare global {
  namespace Express {
    interface Request {
      store: UserStore;
    }
  }
}

export {};