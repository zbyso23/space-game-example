import { ReactNode } from 'react';
import { QueryProvider } from './QueryProvider';
import { StoreProviderWrapper } from './StoreProviderWrapper';
import { GameProviderWrapper } from './GameProviderWrapper';
import { NuqsProvider } from './NuqsProvider';
import { Toaster } from 'sonner';

export function ClientProviders({ children }: { children: ReactNode }) {
  return (
    <QueryProvider>
      <StoreProviderWrapper>
        <NuqsProvider>
          <GameProviderWrapper>
            <Toaster position="top-center" richColors />
            {children}
          </GameProviderWrapper>
        </NuqsProvider>
      </StoreProviderWrapper>
    </QueryProvider>
  )
}