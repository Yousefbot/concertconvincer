// Game Types and Interfaces

export interface Car {
  id: string;
  name: string;
  brand: string;
  price: number;
  speed: number;
  handling: number;
  drift: number;
  acceleration: number;
}

export interface CarCustomization {
  color: string;
  hasSpoiler: boolean;
  hasFrontBumper: boolean;
  hasRearBumper: boolean;
  suspension: 'stock' | 'lowered' | 'sport' | 'race';
}

export interface OwnedCar extends Car {
  customization: CarCustomization;
}

export interface GameSettings {
  keybinds: {
    forward: string;
    backward: string;
    left: string;
    right: string;
    brake: string;
    handbrake: string;
  };
  graphics: 'low' | 'medium' | 'high' | 'ultra';
  showFps: boolean;
  sound: {
    master: number;
    music: number;
    effects: number;
  };
}

export interface GameState {
  credits: number;
  currentCar: OwnedCar;
  ownedCars: OwnedCar[];
  settings: GameSettings;
  highScores: Record<string, number>;
}

export type GameScreen = 
  | 'menu'
  | 'play'
  | 'mapSelect'
  | 'marketplace'
  | 'tuning'
  | 'settings'
  | 'credits'
  | 'game';

export type MapType = 'city' | 'forest' | 'desert' | 'mountain';

export interface MapInfo {
  id: MapType;
  name: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard';
}
