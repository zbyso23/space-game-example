'use client'

import React, { createContext, useContext } from 'react';
import { AppStore } from './appStore';

export class RootStore {
  appStore: AppStore;

  constructor() {
    this.appStore = new AppStore();
  }
}

// vytvoříme context
const StoreContext = createContext<RootStore | null>(null);

// provider
export function StoreProvider({ children }: { children: React.ReactNode }) {
  // v Nextu/SSR – pro každý request chceš nový RootStore
  const store = React.useMemo(() => new RootStore(), []);
  return <StoreContext.Provider value={store}>{children}</StoreContext.Provider>;
}

// hook pro pohodlný přístup
export function useStores() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStores must be used within StoreProvider');
  return ctx;
}
