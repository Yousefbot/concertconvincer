import React, { useState } from 'react';
import { useGame } from '../contexts/GameContext';

const TUNING_PRICES = {
  color: 500,
  spoiler: 2000,
  frontBumper: 1500,
  rearBumper: 1500,
  suspension: {
    lowered: 1000,
    sport: 2500,
    race: 5000,
  },
};

const COLOR_OPTIONS = [
  { name: 'Blue', value: '#1e40af' },
  { name: 'Red', value: '#dc2626' },
  { name: 'Black', value: '#000000' },
  { name: 'White', value: '#ffffff' },
  { name: 'Yellow', value: '#fbbf24' },
  { name: 'Green', value: '#16a34a' },
  { name: 'Purple', value: '#9333ea' },
  { name: 'Orange', value: '#ea580c' },
];

export const Tuning: React.FC = () => {
  const { setCurrentScreen, gameState, updateCarCustomization, addCredits } = useGame();
  const [selectedColor, setSelectedColor] = useState(gameState.currentCar.customization.color);

  const currentCar = gameState.currentCar;
  const customization = currentCar.customization;

  const handleColorChange = () => {
    if (gameState.credits >= TUNING_PRICES.color) {
      updateCarCustomization(currentCar.id, { color: selectedColor });
      addCredits(-TUNING_PRICES.color);
    } else {
      alert('Not enough credits!');
    }
  };

  const handleSpoilerToggle = () => {
    if (!customization.hasSpoiler && gameState.credits >= TUNING_PRICES.spoiler) {
      updateCarCustomization(currentCar.id, { hasSpoiler: true });
      addCredits(-TUNING_PRICES.spoiler);
    } else if (!customization.hasSpoiler) {
      alert('Not enough credits!');
    }
  };

  const handleFrontBumperToggle = () => {
    if (!customization.hasFrontBumper && gameState.credits >= TUNING_PRICES.frontBumper) {
      updateCarCustomization(currentCar.id, { hasFrontBumper: true });
      addCredits(-TUNING_PRICES.frontBumper);
    } else if (!customization.hasFrontBumper) {
      alert('Not enough credits!');
    }
  };

  const handleRearBumperToggle = () => {
    if (!customization.hasRearBumper && gameState.credits >= TUNING_PRICES.rearBumper) {
      updateCarCustomization(currentCar.id, { hasRearBumper: true });
      addCredits(-TUNING_PRICES.rearBumper);
    } else if (!customization.hasRearBumper) {
      alert('Not enough credits!');
    }
  };

  const handleSuspensionChange = (type: 'lowered' | 'sport' | 'race') => {
    const price = TUNING_PRICES.suspension[type];
    if (gameState.credits >= price) {
      updateCarCustomization(currentCar.id, { suspension: type });
      addCredits(-price);
    } else {
      alert('Not enough credits!');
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
          <h1 className="text-4xl font-black text-white">TUNING SHOP</h1>
          <div className="text-right">
            <p className="text-gray-400 text-sm">Your Credits</p>
            <p className="text-2xl font-bold text-yellow-400">
              {gameState.credits.toLocaleString()}
            </p>
          </div>
        </div>

        {/* Current Car */}
        <div className="bg-black/40 backdrop-blur-md rounded-2xl p-6 mb-8 border border-white/10">
          <p className="text-gray-400 text-sm mb-2">Currently Tuning</p>
          <h2 className="text-3xl font-bold text-white">
            {currentCar.brand} {currentCar.name}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Paint Job */}
          <div className="bg-black/40 backdrop-blur-md rounded-2xl p-6 border border-white/10">
            <h3 className="text-2xl font-bold text-white mb-4">🎨 Paint Job</h3>
            <div className="grid grid-cols-4 gap-3 mb-4">
              {COLOR_OPTIONS.map((color) => (
                <button
                  key={color.value}
                  onClick={() => setSelectedColor(color.value)}
                  className={`aspect-square rounded-xl border-4 transition-all ${
                    selectedColor === color.value
                      ? 'border-yellow-400 scale-110'
                      : 'border-white/20 hover:border-white/40'
                  }`}
                  style={{ backgroundColor: color.value }}
                  title={color.name}
                />
              ))}
            </div>
            <button
              onClick={handleColorChange}
              disabled={selectedColor === customization.color}
              className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl font-bold transition-all"
            >
              Apply Color - {TUNING_PRICES.color} Credits
            </button>
          </div>

          {/* Aerodynamics */}
          <div className="bg-black/40 backdrop-blur-md rounded-2xl p-6 border border-white/10">
            <h3 className="text-2xl font-bold text-white mb-4">✈️ Aerodynamics</h3>
            <div className="space-y-3">
              <button
                onClick={handleSpoilerToggle}
                disabled={customization.hasSpoiler}
                className="w-full py-3 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-500 hover:to-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl font-bold transition-all flex items-center justify-between px-4"
              >
                <span>Rear Spoiler</span>
                <span>
                  {customization.hasSpoiler ? '✓ Installed' : `${TUNING_PRICES.spoiler} Credits`}
                </span>
              </button>
              <button
                onClick={handleFrontBumperToggle}
                disabled={customization.hasFrontBumper}
                className="w-full py-3 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-500 hover:to-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl font-bold transition-all flex items-center justify-between px-4"
              >
                <span>Front Bumper</span>
                <span>
                  {customization.hasFrontBumper
                    ? '✓ Installed'
                    : `${TUNING_PRICES.frontBumper} Credits`}
                </span>
              </button>
              <button
                onClick={handleRearBumperToggle}
                disabled={customization.hasRearBumper}
                className="w-full py-3 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-500 hover:to-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl font-bold transition-all flex items-center justify-between px-4"
              >
                <span>Rear Bumper</span>
                <span>
                  {customization.hasRearBumper
                    ? '✓ Installed'
                    : `${TUNING_PRICES.rearBumper} Credits`}
                </span>
              </button>
            </div>
          </div>

          {/* Suspension */}
          <div className="bg-black/40 backdrop-blur-md rounded-2xl p-6 border border-white/10 lg:col-span-2">
            <h3 className="text-2xl font-bold text-white mb-4">🔧 Suspension</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {[
                { type: 'stock' as const, label: 'Stock', price: 0, description: 'Default setup' },
                {
                  type: 'lowered' as const,
                  label: 'Lowered',
                  price: TUNING_PRICES.suspension.lowered,
                  description: 'Better handling',
                },
                {
                  type: 'sport' as const,
                  label: 'Sport',
                  price: TUNING_PRICES.suspension.sport,
                  description: 'Improved drift',
                },
                {
                  type: 'race' as const,
                  label: 'Race',
                  price: TUNING_PRICES.suspension.race,
                  description: 'Maximum performance',
                },
              ].map((susp) => (
                <button
                  key={susp.type}
                  onClick={() => susp.type !== 'stock' && handleSuspensionChange(susp.type)}
                  disabled={customization.suspension === susp.type || susp.type === 'stock'}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    customization.suspension === susp.type
                      ? 'border-yellow-400 bg-yellow-400/20'
                      : 'border-white/20 hover:border-white/40 bg-white/5'
                  } disabled:cursor-not-allowed`}
                >
                  <p className="text-white font-bold mb-1">{susp.label}</p>
                  <p className="text-gray-400 text-sm mb-2">{susp.description}</p>
                  <p className="text-yellow-400 text-sm font-bold">
                    {susp.price === 0 ? 'Free' : `${susp.price} Credits`}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
