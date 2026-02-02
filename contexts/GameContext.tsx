import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { GameState, GameScreen, OwnedCar, GameSettings, MapType } from '../game-types';
import { getStartingCar } from '../game-data/cars';

interface GameContextType {
  gameState: GameState;
  currentScreen: GameScreen;
  selectedMap: MapType | null;
  setCurrentScreen: (screen: GameScreen) => void;
  setSelectedMap: (map: MapType | null) => void;
  addCredits: (amount: number) => void;
  purchaseCar: (car: OwnedCar) => boolean;
  setCurrentCar: (carId: string) => void;
  updateCarCustomization: (carId: string, customization: Partial<OwnedCar['customization']>) => void;
  updateSettings: (settings: Partial<GameSettings>) => void;
  resetGame: () => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

const DEFAULT_SETTINGS: GameSettings = {
  keybinds: {
    forward: 'w',
    backward: 's',
    left: 'a',
    right: 'd',
    brake: 'space',
    handbrake: 'shift',
  },
  graphics: 'high',
  showFps: true,
  sound: {
    master: 100,
    music: 70,
    effects: 80,
  },
};

const createDefaultGameState = (): GameState => {
  const startingCar = getStartingCar();
  const ownedCar: OwnedCar = {
    ...startingCar,
    customization: {
      color: '#1e40af', // Blue
      hasSpoiler: false,
      hasFrontBumper: false,
      hasRearBumper: false,
      suspension: 'stock',
    },
  };

  return {
    credits: 5000, // Starting credits
    currentCar: ownedCar,
    ownedCars: [ownedCar],
    settings: DEFAULT_SETTINGS,
    highScores: {},
  };
};

export const GameProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [gameState, setGameState] = useState<GameState>(() => {
    const saved = localStorage.getItem('driftingGameState');
    return saved ? JSON.parse(saved) : createDefaultGameState();
  });
  
  const [currentScreen, setCurrentScreen] = useState<GameScreen>('menu');
  const [selectedMap, setSelectedMap] = useState<MapType | null>(null);

  // Save game state to localStorage
  useEffect(() => {
    localStorage.setItem('driftingGameState', JSON.stringify(gameState));
  }, [gameState]);

  const addCredits = (amount: number) => {
    setGameState(prev => ({
      ...prev,
      credits: prev.credits + amount,
    }));
  };

  const purchaseCar = (car: OwnedCar): boolean => {
    if (gameState.credits >= car.price) {
      setGameState(prev => ({
        ...prev,
        credits: prev.credits - car.price,
        ownedCars: [...prev.ownedCars, car],
      }));
      return true;
    }
    return false;
  };

  const setCurrentCar = (carId: string) => {
    const car = gameState.ownedCars.find(c => c.id === carId);
    if (car) {
      setGameState(prev => ({
        ...prev,
        currentCar: car,
      }));
    }
  };

  const updateCarCustomization = (
    carId: string,
    customization: Partial<OwnedCar['customization']>
  ) => {
    setGameState(prev => {
      const updatedCars = prev.ownedCars.map(car =>
        car.id === carId
          ? {
              ...car,
              customization: { ...car.customization, ...customization },
            }
          : car
      );

      const updatedCurrentCar =
        prev.currentCar.id === carId
          ? {
              ...prev.currentCar,
              customization: { ...prev.currentCar.customization, ...customization },
            }
          : prev.currentCar;

      return {
        ...prev,
        ownedCars: updatedCars,
        currentCar: updatedCurrentCar,
      };
    });
  };

  const updateSettings = (settings: Partial<GameSettings>) => {
    setGameState(prev => ({
      ...prev,
      settings: { ...prev.settings, ...settings },
    }));
  };

  const resetGame = () => {
    setGameState(createDefaultGameState());
    setCurrentScreen('menu');
    setSelectedMap(null);
    localStorage.removeItem('driftingGameState');
  };

  return (
    <GameContext.Provider
      value={{
        gameState,
        currentScreen,
        selectedMap,
        setCurrentScreen,
        setSelectedMap,
        addCredits,
        purchaseCar,
        setCurrentCar,
        updateCarCustomization,
        updateSettings,
        resetGame,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
};
