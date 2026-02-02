import React, { useState } from 'react';
import { useGame } from '../contexts/GameContext';
import { CARS } from '../game-data/cars';
import { OwnedCar } from '../game-types';

export const Marketplace: React.FC = () => {
  const { setCurrentScreen, gameState, purchaseCar } = useGame();
  const [selectedCar, setSelectedCar] = useState<string | null>(null);

  const handlePurchase = (car: typeof CARS[0]) => {
    if (gameState.ownedCars.some(c => c.id === car.id)) {
      alert('You already own this car!');
      return;
    }

    const newCar: OwnedCar = {
      ...car,
      customization: {
        color: '#ffffff',
        hasSpoiler: false,
        hasFrontBumper: false,
        hasRearBumper: false,
        suspension: 'stock',
      },
    };

    if (purchaseCar(newCar)) {
      alert(`Successfully purchased ${car.brand} ${car.name}!`);
      setSelectedCar(null);
    } else {
      alert('Not enough credits!');
    }
  };

  const isOwned = (carId: string) => gameState.ownedCars.some(c => c.id === carId);

  const getStatColor = (value: number) => {
    if (value >= 90) return 'bg-green-500';
    if (value >= 75) return 'bg-blue-500';
    if (value >= 60) return 'bg-yellow-500';
    return 'bg-gray-500';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <button
            onClick={() => setCurrentScreen('menu')}
            className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl font-bold transition-all"
          >
            ← BACK
          </button>
          <h1 className="text-4xl font-black text-white">MARKETPLACE</h1>
          <div className="text-right">
            <p className="text-gray-400 text-sm">Your Credits</p>
            <p className="text-2xl font-bold text-yellow-400">
              {gameState.credits.toLocaleString()}
            </p>
          </div>
        </div>

        {/* Cars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CARS.map((car) => {
            const owned = isOwned(car.id);
            const canAfford = gameState.credits >= car.price;
            const isSelected = selectedCar === car.id;

            return (
              <div
                key={car.id}
                className={`bg-black/40 backdrop-blur-md rounded-2xl p-6 border-2 transition-all duration-300 ${
                  isSelected
                    ? 'border-yellow-400 shadow-2xl shadow-yellow-400/20'
                    : 'border-white/10 hover:border-white/30'
                } ${owned ? 'opacity-75' : ''}`}
              >
                {/* Car Header */}
                <div className="mb-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="text-gray-400 text-xs uppercase">{car.brand}</p>
                      <h3 className="text-xl font-bold text-white">{car.name}</h3>
                    </div>
                    {owned && (
                      <span className="px-2 py-1 bg-green-500/20 text-green-400 rounded text-xs font-bold">
                        OWNED
                      </span>
                    )}
                  </div>

                  {/* Price */}
                  <div className="flex items-center gap-2">
                    {car.price === 0 ? (
                      <span className="text-green-400 font-bold">STARTER CAR</span>
                    ) : (
                      <>
                        <span className="text-2xl font-bold text-yellow-400">
                          {car.price.toLocaleString()}
                        </span>
                        <span className="text-gray-400">credits</span>
                      </>
                    )}
                  </div>
                </div>

                {/* Stats */}
                <div className="space-y-3 mb-6">
                  {[
                    { label: 'Speed', value: car.speed },
                    { label: 'Handling', value: car.handling },
                    { label: 'Drift', value: car.drift },
                    { label: 'Acceleration', value: car.acceleration },
                  ].map((stat) => (
                    <div key={stat.label}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-400">{stat.label}</span>
                        <span className="text-white font-bold">{stat.value}</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${getStatColor(stat.value)}`}
                          style={{ width: `${stat.value}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Action Button */}
                {!owned && car.price > 0 && (
                  <button
                    onClick={() => handlePurchase(car)}
                    disabled={!canAfford}
                    className={`w-full py-3 rounded-xl font-bold transition-all ${
                      canAfford
                        ? 'bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-500 hover:to-blue-500 text-white'
                        : 'bg-gray-700 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    {canAfford ? 'PURCHASE' : 'INSUFFICIENT CREDITS'}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
