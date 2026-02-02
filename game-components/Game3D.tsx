import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Sky, useKeyboardControls } from '@react-three/drei';
import { Physics, usePlane, useBox } from '@react-three/cannon';
import * as THREE from 'three';
import { useGame } from '../contexts/GameContext';

interface CarProps {
  position: [number, number, number];
  onDriftScore: (score: number) => void;
}

const Car: React.FC<CarProps> = ({ position, onDriftScore }) => {
  const { gameState } = useGame();
  const currentCar = gameState.currentCar;
  
  const [ref, api] = useBox<THREE.Mesh>(() => ({
    mass: 1200,
    position,
    args: [2, 1, 4],
  }));

  const velocity = useRef([0, 0, 0]);
  const angularVelocity = useRef([0, 0, 0]);
  const [isDrifting, setIsDrifting] = useState(false);
  const [driftTime, setDriftTime] = useState(0);

  useEffect(() => {
    const unsubscribeVelocity = api.velocity.subscribe((v) => (velocity.current = v));
    const unsubscribeAngular = api.angularVelocity.subscribe((v) => (angularVelocity.current = v));
    return () => {
      unsubscribeVelocity();
      unsubscribeAngular();
    };
  }, [api]);

  useFrame((state, delta) => {
    if (!ref.current) return;

    const { forward, backward, left, right, brake, handbrake } = getKeys();
    
    const forwardDirection = new THREE.Vector3(0, 0, 1);
    forwardDirection.applyQuaternion(ref.current.quaternion);

    // Base stats
    const maxSpeed = 60 * (currentCar.speed / 100);
    const acceleration = 35 * (currentCar.acceleration / 100);
    const handling = 4 * (currentCar.handling / 100);
    const driftFactor = 1.5 * (currentCar.drift / 100);

    let force = new THREE.Vector3();
    
    if (forward) {
      force.add(forwardDirection.multiplyScalar(acceleration));
    }
    if (backward) {
      force.add(forwardDirection.multiplyScalar(-acceleration * 0.6));
    }

    api.applyForce([force.x, force.y, force.z], [0, 0, 0]);

    // Steering
    let angularForce = 0;
    const currentSpeed = Math.sqrt(
      velocity.current[0] ** 2 + velocity.current[2] ** 2
    );
    
    if (left && currentSpeed > 2) {
      angularForce = handling * (handbrake ? driftFactor : 1);
    }
    if (right && currentSpeed > 2) {
      angularForce = -handling * (handbrake ? driftFactor : 1);
    }

    if (angularForce !== 0) {
      api.angularVelocity.set(0, angularForce, 0);
    }

    // Drift detection and scoring
    const lateralVelocity = Math.abs(velocity.current[0]);
    const isCurrentlyDrifting = handbrake && lateralVelocity > 5 && currentSpeed > 15;
    
    if (isCurrentlyDrifting) {
      setIsDrifting(true);
      setDriftTime((prev) => {
        const newTime = prev + delta;
        // Award credits based on drift time and speed
        if (newTime % 0.5 < delta) {
          const score = Math.floor(lateralVelocity * currentSpeed * 0.5);
          onDriftScore(score);
        }
        return newTime;
      });
    } else if (isDrifting) {
      setIsDrifting(false);
      setDriftTime(0);
    }

    // Damping
    if (!forward && !backward) {
      api.velocity.set(
        velocity.current[0] * 0.98,
        velocity.current[1],
        velocity.current[2] * 0.98
      );
    }

    // Speed limit
    if (currentSpeed > maxSpeed) {
      const ratio = maxSpeed / currentSpeed;
      api.velocity.set(
        velocity.current[0] * ratio,
        velocity.current[1],
        velocity.current[2] * ratio
      );
    }

    // Braking
    if (brake) {
      api.velocity.set(
        velocity.current[0] * 0.95,
        velocity.current[1],
        velocity.current[2] * 0.95
      );
    }
  });

  return (
    <mesh ref={ref} castShadow>
      <boxGeometry args={[2, 1, 4]} />
      <meshStandardMaterial 
        color={currentCar.customization.color} 
        metalness={0.8} 
        roughness={0.2} 
      />
      {/* Spoiler */}
      {currentCar.customization.hasSpoiler && (
        <mesh position={[0, 0.8, -1.8]}>
          <boxGeometry args={[1.8, 0.1, 0.5]} />
          <meshStandardMaterial color={currentCar.customization.color} />
        </mesh>
      )}
    </mesh>
  );
};

const Ground: React.FC<{ mapType: string }> = ({ mapType }) => {
  const [ref] = usePlane<THREE.Mesh>(() => ({
    rotation: [-Math.PI / 2, 0, 0],
    position: [0, 0, 0],
  }));

  const getGroundColor = () => {
    switch (mapType) {
      case 'city':
        return '#2d3748';
      case 'forest':
        return '#22543d';
      case 'desert':
        return '#d69e2e';
      case 'mountain':
        return '#4a5568';
      default:
        return '#2d3748';
    }
  };

  return (
    <mesh ref={ref} receiveShadow>
      <planeGeometry args={[1000, 1000]} />
      <meshStandardMaterial color={getGroundColor()} />
    </mesh>
  );
};

const Track: React.FC<{ mapType: string }> = ({ mapType }) => {
  // Create simple track obstacles/decorations based on map type
  const obstacles = [];
  
  for (let i = 0; i < 20; i++) {
    const angle = (i / 20) * Math.PI * 2;
    const radius = 30 + Math.random() * 20;
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;
    
    obstacles.push(
      <Obstacle key={i} position={[x, 1, z]} mapType={mapType} />
    );
  }
  
  return <>{obstacles}</>;
};

const Obstacle: React.FC<{ position: [number, number, number]; mapType: string }> = ({ 
  position, 
  mapType 
}) => {
  const [ref] = useBox<THREE.Mesh>(() => ({
    position,
    args: [2, 2, 2],
    type: 'Static',
  }));

  const getObstacleColor = () => {
    switch (mapType) {
      case 'city':
        return '#718096';
      case 'forest':
        return '#2f855a';
      case 'desert':
        return '#c05621';
      case 'mountain':
        return '#718096';
      default:
        return '#718096';
    }
  };

  return (
    <mesh ref={ref} castShadow>
      <boxGeometry args={[2, 2, 2]} />
      <meshStandardMaterial color={getObstacleColor()} />
    </mesh>
  );
};

function getKeys() {
  return {
    forward: isKeyPressed('w'),
    backward: isKeyPressed('s'),
    left: isKeyPressed('a'),
    right: isKeyPressed('d'),
    brake: isKeyPressed(' '),
    handbrake: isKeyPressed('shift'),
  };
}

function isKeyPressed(key: string): boolean {
  if (typeof window === 'undefined') return false;
  const keyMap: { [key: string]: string[] } = {
    w: ['KeyW', 'ArrowUp'],
    s: ['KeyS', 'ArrowDown'],
    a: ['KeyA', 'ArrowLeft'],
    d: ['KeyD', 'ArrowRight'],
    ' ': ['Space'],
    shift: ['ShiftLeft', 'ShiftRight'],
  };
  return keyMap[key]?.some(code => (window as any).__keys?.[code]) || false;
}

export const Game3D: React.FC = () => {
  const { selectedMap, setCurrentScreen, addCredits } = useGame();
  const [score, setScore] = useState(0);
  const [totalCredits, setTotalCredits] = useState(0);
  const [showFps, setShowFps] = useState(true);
  const [fps, setFps] = useState(60);

  useEffect(() => {
    // Setup keyboard listener
    if (typeof window !== 'undefined') {
      (window as any).__keys = {};
      const handleKeyDown = (e: KeyboardEvent) => {
        (window as any).__keys[e.code] = true;
      };
      const handleKeyUp = (e: KeyboardEvent) => {
        (window as any).__keys[e.code] = false;
      };
      window.addEventListener('keydown', handleKeyDown);
      window.addEventListener('keyup', handleKeyUp);
      return () => {
        window.removeEventListener('keydown', handleKeyDown);
        window.removeEventListener('keyup', handleKeyUp);
      };
    }
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setFps(Math.floor(Math.random() * 10 + 55)); // Simulate FPS
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleDriftScore = (points: number) => {
    setScore((prev) => prev + points);
    setTotalCredits((prev) => prev + points);
  };

  const handleExit = () => {
    addCredits(totalCredits);
    alert(`Game Over! You earned ${totalCredits} credits!`);
    setCurrentScreen('menu');
  };

  return (
    <div className="relative w-full h-screen">
      {/* 3D Canvas */}
      <Canvas shadows>
        <Sky sunPosition={[100, 20, 100]} />
        <ambientLight intensity={0.5} />
        <directionalLight
          position={[10, 20, 10]}
          intensity={1}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />
        
        <Physics gravity={[0, -20, 0]}>
          <Ground mapType={selectedMap || 'city'} />
          <Car position={[0, 2, 0]} onDriftScore={handleDriftScore} />
          <Track mapType={selectedMap || 'city'} />
        </Physics>

        <PerspectiveCamera makeDefault position={[0, 15, 20]} fov={75} />
        <OrbitControls target={[0, 0, 0]} />
      </Canvas>

      {/* HUD */}
      <div className="absolute top-4 left-4 right-4 pointer-events-none">
        <div className="flex justify-between items-start">
          {/* Left Side - Stats */}
          <div className="bg-black/60 backdrop-blur-md rounded-xl p-4 text-white">
            <div className="text-sm text-gray-300 mb-1">Drift Score</div>
            <div className="text-3xl font-bold text-yellow-400">{score.toLocaleString()}</div>
            <div className="text-xs text-gray-400 mt-2">
              Credits Earned: {totalCredits.toLocaleString()}
            </div>
          </div>

          {/* Right Side - FPS */}
          {showFps && (
            <div className="bg-black/60 backdrop-blur-md rounded-xl p-4 text-white">
              <div className="text-sm text-gray-300">FPS</div>
              <div className="text-2xl font-bold">{fps}</div>
            </div>
          )}
        </div>
      </div>

      {/* Controls Info */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/60 backdrop-blur-md rounded-xl p-4 text-white text-sm pointer-events-none">
        <div className="flex gap-6">
          <span>W/↑ Forward</span>
          <span>S/↓ Backward</span>
          <span>A/← Left</span>
          <span>D/→ Right</span>
          <span>SPACE Brake</span>
          <span>SHIFT Drift</span>
        </div>
      </div>

      {/* Exit Button */}
      <button
        onClick={handleExit}
        className="absolute top-4 right-4 px-6 py-3 bg-red-600 hover:bg-red-500 text-white rounded-xl font-bold transition-all pointer-events-auto"
      >
        EXIT GAME
      </button>
    </div>
  );
};
