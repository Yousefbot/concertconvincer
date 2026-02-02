import React from 'react';
import { GameProvider, useGame } from './contexts/GameContext';
import { MainMenu } from './game-components/MainMenu';
import { MapSelection } from './game-components/MapSelection';
import { Marketplace } from './game-components/Marketplace';
import { Tuning } from './game-components/Tuning';
import { Settings } from './game-components/Settings';
import { Credits } from './game-components/Credits';
import { Game3D } from './game-components/Game3D';

const GameContent: React.FC = () => {
  const { currentScreen } = useGame();

  switch (currentScreen) {
    case 'menu':
      return <MainMenu />;
    case 'mapSelect':
      return <MapSelection />;
    case 'marketplace':
      return <Marketplace />;
    case 'tuning':
      return <Tuning />;
    case 'settings':
      return <Settings />;
    case 'credits':
      return <Credits />;
    case 'game':
      return <Game3D />;
    default:
      return <MainMenu />;
  }
};

const GameApp: React.FC = () => {
  return (
    <GameProvider>
      <GameContent />
    </GameProvider>
  );
};

export default GameApp;
