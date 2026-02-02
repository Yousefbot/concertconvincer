import React from 'react';
import { useGame } from '../contexts/GameContext';
import { MAPS } from '../game-data/maps';
import { MapType } from '../game-types';

export const MapSelection: React.FC = () => {
  const { setCurrentScreen, setSelectedMap } = useGame();

  const handleMapSelect = (mapId: MapType) => {
    setSelectedMap(mapId);
    setCurrentScreen('game');
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return 'text-green-400 bg-green-400/20';
      case 'medium':
        return 'text-yellow-400 bg-yellow-400/20';
      case 'hard':
        return 'text-red-400 bg-red-400/20';
      default:
        return 'text-gray-400 bg-gray-400/20';
    }
  };

  const getMapEmoji = (mapId: MapType) => {
    switch (mapId) {
      case 'city':
        return '🌃';
      case 'forest':
        return '🌲';
      case 'desert':
        return '🏜️';
      case 'mountain':
        return '⛰️';
      default:
        return '🏁';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <button
            onClick={() => setCurrentScreen('menu')}
            className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl font-bold transition-all"
          >
            ← BACK
          </button>
          <h1 className="text-4xl font-black text-white">SELECT TRACK</h1>
          <div className="w-32"></div>
        </div>

        {/* Maps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {MAPS.map((map) => (
            <button
              key={map.id}
              onClick={() => handleMapSelect(map.id)}
              className="group relative bg-black/40 backdrop-blur-md rounded-2xl p-8 border-2 border-white/10 hover:border-white/30 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl text-left overflow-hidden"
            >
              {/* Background Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-purple-600/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>

              {/* Content */}
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-4">
                  <span className="text-6xl">{getMapEmoji(map.id)}</span>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${getDifficultyColor(
                      map.difficulty
                    )}`}
                  >
                    {map.difficulty}
                  </span>
                </div>

                <h3 className="text-3xl font-bold text-white mb-2">{map.name}</h3>
                <p className="text-gray-300 leading-relaxed">{map.description}</p>

                <div className="mt-6 flex items-center text-yellow-400">
                  <span className="text-lg font-bold group-hover:translate-x-2 transition-transform">
                    START RACE →
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Info Box */}
        <div className="mt-8 bg-black/40 backdrop-blur-md rounded-xl p-6 border border-white/10">
          <p className="text-gray-300 text-center">
            💡 <span className="font-bold text-white">Tip:</span> The more you drift, the more
            credits you earn! Chain drifts for bonus multipliers.
          </p>
        </div>
      </div>
    </div>
  );
};
