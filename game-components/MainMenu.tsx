import React from 'react';
import { useGame } from '../contexts/GameContext';

export const MainMenu: React.FC = () => {
  const { setCurrentScreen, gameState } = useGame();

  const menuButtons = [
    { label: 'PLAY', action: () => setCurrentScreen('mapSelect'), icon: '🏁' },
    { label: 'MARKETPLACE', action: () => setCurrentScreen('marketplace'), icon: '🏪' },
    { label: 'TUNING', action: () => setCurrentScreen('tuning'), icon: '🔧' },
    { label: 'SETTINGS', action: () => setCurrentScreen('settings'), icon: '⚙️' },
    { label: 'CREDITS', action: () => setCurrentScreen('credits'), icon: '✨' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 flex items-center justify-center p-6">
      <div className="max-w-4xl w-full">
        {/* Title */}
        <div className="text-center mb-12 animate-pulse">
          <h1 className="text-7xl font-black text-white mb-4 tracking-wider drop-shadow-2xl">
            DRIFT <span className="text-yellow-400">KINGS</span>
          </h1>
          <p className="text-xl text-gray-300">Master the art of drifting</p>
        </div>

        {/* Current Car & Credits */}
        <div className="bg-black/40 backdrop-blur-md rounded-2xl p-6 mb-8 border border-white/10">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-gray-400 text-sm uppercase tracking-wider mb-1">Current Car</p>
              <p className="text-2xl font-bold text-white">
                {gameState.currentCar.brand} {gameState.currentCar.name}
              </p>
            </div>
            <div className="text-right">
              <p className="text-gray-400 text-sm uppercase tracking-wider mb-1">Credits</p>
              <p className="text-3xl font-bold text-yellow-400">
                {gameState.credits.toLocaleString()}
              </p>
            </div>
          </div>
        </div>

        {/* Menu Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {menuButtons.map((button, index) => (
            <button
              key={index}
              onClick={button.action}
              className="group relative bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white rounded-xl p-6 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl border-2 border-white/20"
            >
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold tracking-wider">{button.label}</span>
                <span className="text-4xl group-hover:scale-110 transition-transform">
                  {button.icon}
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Footer */}
        <div className="text-center mt-12 text-gray-400">
          <p className="text-sm">Use WASD to drive, SPACE to brake, SHIFT for handbrake</p>
        </div>
      </div>
    </div>
  );
};
