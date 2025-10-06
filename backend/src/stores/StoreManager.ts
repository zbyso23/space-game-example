import { UserStore } from "./UserStore";

export class StoreManager {
  private users: Map<string, UserStore>;

  constructor() {
    this.users = new Map<string, UserStore>();
  }

  getUserStore(name: string) {
    if (!this.users.has(name)) {
      this.users.set(name, new UserStore(name));
    }
    return this.users.get(name)!;
  }

  clear() {
    this.users = new Map<string, UserStore>();
  }
}

export const storeManager = new StoreManager();