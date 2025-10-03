import { UserStore } from "./UserStore";

class StoreManager {
  private users = new Map<string, UserStore>();

  getUserStore(name: string) {
    if (!this.users.has(name)) {
      this.users.set(name, new UserStore(name));
    }
    return this.users.get(name)!;
  }
}

export const storeManager = new StoreManager();