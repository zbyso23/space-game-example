import { storeManager } from "./stores";

const userTokenMap: Map<string, string> = new Map();

export const createUser = (userName: string) => {
  let token: string;
  if (!userTokenMap.has(userName)) {
    token = userName;
    userTokenMap.set(userName, token);
  } else {
    token = userTokenMap.get(userName)!;
  }
  const store = storeManager.getUserStore(token);
  return { store, token };
}

export const getUserStoreByToken = (token: string | undefined) => {
  if (!token) {
    throw new Error('Invalid token');
  }
  return storeManager.getUserStore(token);
}