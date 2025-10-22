import React, { createContext, useContext, useState, useEffect } from 'react';

interface GameState {
  highScore: number;
  totalGamesPlayed: number;
  currentStreak: number;
  powerUpsInventory: {
    shield: number;
    timeSlow: number;
    scoreBoost: number;
    checkpoint: number;
  };
}

interface GameContextType {
  gameState: GameState;
  updateScore: (score: number) => void;
  updateStreak: (streak: number) => void;
  usePowerUp: (type: keyof GameState['powerUpsInventory']) => void;
  purchasePowerUp: (type: keyof GameState['powerUpsInventory']) => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

const initialGameState: GameState = {
  highScore: 8500,
  totalGamesPlayed: 23,
  currentStreak: 5,
  powerUpsInventory: {
    shield: 2,
    timeSlow: 1,
    scoreBoost: 3,
    checkpoint: 0,
  },
};

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [gameState, setGameState] = useState<GameState>(() => {
    const saved = localStorage.getItem('arcadevault-gamestate');
    return saved ? JSON.parse(saved) : initialGameState;
  });

  // Save to localStorage whenever gameState changes
  useEffect(() => {
    localStorage.setItem('arcadevault-gamestate', JSON.stringify(gameState));
  }, [gameState]);

  const updateScore = (score: number) => {
    setGameState(prev => ({
      ...prev,
      highScore: Math.max(prev.highScore, score),
      totalGamesPlayed: prev.totalGamesPlayed + 1,
    }));
  };

  const updateStreak = (streak: number) => {
    setGameState(prev => ({
      ...prev,
      currentStreak: streak,
    }));
  };

  const usePowerUp = (type: keyof GameState['powerUpsInventory']) => {
    setGameState(prev => ({
      ...prev,
      powerUpsInventory: {
        ...prev.powerUpsInventory,
        [type]: Math.max(0, prev.powerUpsInventory[type] - 1),
      },
    }));
  };

  const purchasePowerUp = (type: keyof GameState['powerUpsInventory']) => {
    setGameState(prev => ({
      ...prev,
      powerUpsInventory: {
        ...prev.powerUpsInventory,
        [type]: prev.powerUpsInventory[type] + 1,
      },
    }));
  };

  return (
    <GameContext.Provider
      value={{
        gameState,
        updateScore,
        updateStreak,
        usePowerUp,
        purchasePowerUp,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

export function useGameContext() {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error('useGameContext must be used within a GameProvider');
  }
  return context;
}