'use client';

import { StoreProvider } from '@/stores';
import { enableStaticRendering } from 'mobx-react-lite';
import { ReactNode } from 'react';

enableStaticRendering(typeof window === 'undefined');

export function StoreProviderWrapper({ children }: { children: ReactNode }) {
  return (
    <StoreProvider>
      {children}
    </StoreProvider>
  )
}
