'use client';

import { ReactNode } from 'react';
import { GameProvider } from '../libs/game/GameContext';

export function GameProviderWrapper({ children }: { children: ReactNode }) {
  return (
    <GameProvider>
      {children}
    </GameProvider>
  )
}
