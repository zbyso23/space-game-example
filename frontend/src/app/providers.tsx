'use client'

import { StoreProvider } from '@/stores';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { enableStaticRendering } from 'mobx-react-lite';
import { NuqsAdapter } from 'nuqs/adapters/next/app';
import { ReactNode, useState } from 'react';
import { Toaster } from 'sonner';
import { GameProvider } from './libs/game/GameContext';

enableStaticRendering(typeof window === 'undefined');

export default function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      <StoreProvider>
        <NuqsAdapter>
          <GameProvider>
            <Toaster position="top-center" richColors />
            {children}
          </GameProvider>
        </NuqsAdapter>
      </StoreProvider>
    </QueryClientProvider>
  )
}
