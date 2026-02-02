import React from 'react';
import { useGame } from '../contexts/GameContext';

export const Credits: React.FC = () => {
  const { setCurrentScreen } = useGame();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 flex items-center justify-center p-6">
      <div className="max-w-2xl w-full">
        <button
          onClick={() => setCurrentScreen('menu')}
          className="mb-8 px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl font-bold transition-all"
        >
          ← BACK
        </button>

        <div className="bg-black/40 backdrop-blur-md rounded-3xl p-12 border border-white/10 text-center">
          {/* Main Title */}
          <div className="mb-12">
            <h1 className="text-6xl font-black text-white mb-4 tracking-wider">
              DRIFT <span className="text-yellow-400">KINGS</span>
            </h1>
            <div className="h-1 w-32 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto"></div>
          </div>

          {/* Made By Section */}
          <div className="mb-12">
            <p className="text-gray-400 text-sm uppercase tracking-widest mb-4">Created By</p>
            <h2 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500 mb-2">
              Yousef Ahmed
            </h2>
            <p className="text-xl text-gray-300">Game Developer & Designer</p>
          </div>

          {/* Decorative Elements */}
          <div className="space-y-6 mb-12">
            <div className="flex items-center justify-center gap-4 text-4xl">
              <span>🏎️</span>
              <span>💨</span>
              <span>🏁</span>
            </div>
          </div>

          {/* Features List */}
          <div className="bg-white/5 rounded-2xl p-6 mb-8">
            <h3 className="text-xl font-bold text-white mb-4">Game Features</h3>
            <div className="grid grid-cols-2 gap-4 text-gray-300 text-sm">
              <div>✓ Realistic Car Physics</div>
              <div>✓ Multiple Maps</div>
              <div>✓ Car Customization</div>
              <div>✓ Dynamic Drifting</div>
              <div>✓ 20+ Licensed Cars</div>
              <div>✓ Tuning System</div>
            </div>
          </div>

          {/* Technology Stack */}
          <div className="text-gray-400 text-xs uppercase tracking-widest mb-4">
            Built With
          </div>
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {['React', 'Three.js', 'React Three Fiber', 'TypeScript', 'Cannon.js'].map(
              (tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 bg-white/10 rounded-full text-white text-sm font-semibold"
                >
                  {tech}
                </span>
              )
            )}
          </div>

          {/* Copyright */}
          <div className="text-gray-500 text-sm">
            <p>© 2026 Drift Kings. All rights reserved.</p>
            <p className="mt-2">
              All car brands and names are trademarks of their respective owners.
            </p>
          </div>

          {/* Thank You Message */}
          <div className="mt-8 pt-8 border-t border-white/10">
            <p className="text-2xl font-bold text-white mb-2">Thank You for Playing! 🎮</p>
            <p className="text-gray-400">Keep drifting and stay awesome!</p>
          </div>
        </div>
      </div>
    </div>
  );
};
