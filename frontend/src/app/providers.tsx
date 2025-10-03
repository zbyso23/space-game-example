'use client'

import { ReactNode, useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { enableStaticRendering } from 'mobx-react-lite';
import { StoreProvider } from '@/stores';
enableStaticRendering(typeof window === 'undefined');

export default function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      <StoreProvider>
        {children}
      </StoreProvider>
    </QueryClientProvider>
  )
}
