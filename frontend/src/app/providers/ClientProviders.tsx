'use client';

import { ReactNode } from 'react';
import { QueryProvider } from './QueryProvider';
import { StoreProviderWrapper } from './StoreProviderWrapper';
import { GameProviderWrapper } from './GameProviderWrapper';
import { NuqsProvider } from './NuqsProvider';
import { Toaster } from 'sonner';
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import { CacheProvider } from '@emotion/react';
import createCache from '@emotion/cache';

const muiCache = createCache({ key: 'mui', prepend: true });

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#1976d2' },
    background: { default: '#fafafa' },
  },
});

export function ClientProviders({ children }: { children: ReactNode }) {
  return (
    <CacheProvider value={muiCache}>
      <ThemeProvider theme={theme}>
        <QueryProvider>
          <StoreProviderWrapper>
            <NuqsProvider>
              <GameProviderWrapper>
                <Toaster position="top-center" richColors />
                <CssBaseline />
                {children}
              </GameProviderWrapper>
            </NuqsProvider>
          </StoreProviderWrapper>
        </QueryProvider>
      </ThemeProvider>
    </CacheProvider>
  )
}