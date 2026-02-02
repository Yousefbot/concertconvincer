import { MapInfo } from '../game-types';

export const MAPS: MapInfo[] = [
  {
    id: 'city',
    name: 'Tokyo Nights',
    description: 'Urban streets with tight corners and neon lights. Perfect for technical drifting.',
    difficulty: 'medium',
  },
  {
    id: 'forest',
    name: 'Mountain Pass',
    description: 'Winding forest roads with challenging elevation changes.',
    difficulty: 'hard',
  },
  {
    id: 'desert',
    name: 'Desert Highway',
    description: 'Wide open roads ideal for high-speed drifting and beginners.',
    difficulty: 'easy',
  },
  {
    id: 'mountain',
    name: 'Alpine Peak',
    description: 'Treacherous mountain roads with hairpin turns. For experts only.',
    difficulty: 'hard',
  },
];

export const getMapById = (id: string): MapInfo | undefined => {
  return MAPS.find(map => map.id === id);
};
