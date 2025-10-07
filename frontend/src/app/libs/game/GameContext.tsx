import { createContext, useContext, useState } from 'react';

type GameContextType = {
  token: string | null;
  setToken: (token: string) => void;
};

const GameContext = createContext<GameContextType | undefined>(undefined);
GameContext.displayName = 'GameContext';

export const GameProvider = ({ children }: { children: React.ReactNode }) => {
  const [token, setToken] = useState<string | null>(null);

  return (
    <GameContext.Provider value={{ token, setToken }}>
      {children}
    </GameContext.Provider>
  );
};

export const useGameContext = () => {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGameContext must be used within GameProvider');
  return ctx;
};
