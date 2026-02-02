import React, { useState } from 'react';
import { useGame } from '../contexts/GameContext';

export const Settings: React.FC = () => {
  const { setCurrentScreen, gameState, updateSettings, resetGame } = useGame();
  const [keybinds, setKeybinds] = useState(gameState.settings.keybinds);
  const [graphics, setGraphics] = useState(gameState.settings.graphics);
  const [showFps, setShowFps] = useState(gameState.settings.showFps);
  const [sound, setSound] = useState(gameState.settings.sound);

  const handleSave = () => {
    updateSettings({
      keybinds,
      graphics,
      showFps,
      sound,
    });
    alert('Settings saved!');
  };

  const handleReset = () => {
    if (confirm('Are you sure you want to reset the entire game? This cannot be undone!')) {
      resetGame();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <button
            onClick={() => setCurrentScreen('menu')}
            className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl font-bold transition-all"
          >
            ← BACK
          </button>
          <h1 className="text-4xl font-black text-white">SETTINGS</h1>
          <div className="w-32"></div>
        </div>

        <div className="space-y-6">
          {/* Keybinds */}
          <div className="bg-black/40 backdrop-blur-md rounded-2xl p-6 border border-white/10">
            <h3 className="text-2xl font-bold text-white mb-4">⌨️ Keybinds</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.entries(keybinds).map(([action, key]) => (
                <div key={action} className="flex items-center justify-between">
                  <label className="text-gray-300 capitalize">
                    {action.replace(/([A-Z])/g, ' $1').trim()}:
                  </label>
                  <input
                    type="text"
                    value={key}
                    onChange={(e) =>
                      setKeybinds({ ...keybinds, [action]: e.target.value.toLowerCase() })
                    }
                    maxLength={10}
                    className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white uppercase w-32 text-center focus:border-yellow-400 outline-none"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Graphics */}
          <div className="bg-black/40 backdrop-blur-md rounded-2xl p-6 border border-white/10">
            <h3 className="text-2xl font-bold text-white mb-4">🎮 Graphics</h3>
            <div className="space-y-4">
              <div>
                <label className="text-gray-300 block mb-2">Quality Level:</label>
                <div className="grid grid-cols-4 gap-3">
                  {(['low', 'medium', 'high', 'ultra'] as const).map((level) => (
                    <button
                      key={level}
                      onClick={() => setGraphics(level)}
                      className={`py-3 rounded-xl font-bold capitalize transition-all ${
                        graphics === level
                          ? 'bg-yellow-400 text-gray-900'
                          : 'bg-white/10 text-white hover:bg-white/20'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-between">
                <label className="text-gray-300">Show FPS Counter:</label>
                <button
                  onClick={() => setShowFps(!showFps)}
                  className={`px-6 py-2 rounded-lg font-bold transition-all ${
                    showFps
                      ? 'bg-green-600 text-white'
                      : 'bg-white/10 text-gray-400 hover:bg-white/20'
                  }`}
                >
                  {showFps ? 'ON' : 'OFF'}
                </button>
              </div>
            </div>
          </div>

          {/* Sound */}
          <div className="bg-black/40 backdrop-blur-md rounded-2xl p-6 border border-white/10">
            <h3 className="text-2xl font-bold text-white mb-4">🔊 Sound</h3>
            <div className="space-y-4">
              {Object.entries(sound).map(([type, value]) => (
                <div key={type}>
                  <div className="flex justify-between text-gray-300 mb-2 capitalize">
                    <label>{type} Volume:</label>
                    <span className="text-white font-bold">{value}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={value}
                    onChange={(e) =>
                      setSound({ ...sound, [type]: parseInt(e.target.value) })
                    }
                    className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-yellow-400"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Save & Reset */}
          <div className="flex gap-4">
            <button
              onClick={handleSave}
              className="flex-1 py-4 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-500 hover:to-blue-500 text-white rounded-xl font-bold text-lg transition-all"
            >
              SAVE SETTINGS
            </button>
            <button
              onClick={handleReset}
              className="px-8 py-4 bg-red-600 hover:bg-red-500 text-white rounded-xl font-bold text-lg transition-all"
            >
              RESET GAME
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
