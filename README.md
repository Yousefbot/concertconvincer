# 🏎️ Drift Kings - 3D Drifting Game

A high-quality 3D drifting game built with React, Three.js, and React Three Fiber. Master the art of drifting with realistic car physics and earn credits to unlock and customize your dream cars!

## 🎮 Game Features

### Main Menu
- **PLAY**: Select from multiple maps and start drifting
- **MARKETPLACE**: Browse and purchase over 20 realistic cars from brands like BMW, Mercedes, Lamborghini, Ferrari, Pagani, and more
- **TUNING**: Customize your car with paint jobs, spoilers, bumpers, and suspension upgrades
- **SETTINGS**: Configure keybinds, graphics quality, FPS display, and sound levels
- **CREDITS**: View game information and credits

### 🚗 Car Collection
Starting with the BMW M4, unlock 20+ realistic cars including:
- **BMW**: M3 GTR, M5 CS
- **Mercedes-Benz**: AMG GT R, C63 S AMG, SLS AMG
- **Lamborghini**: Huracán EVO, Aventador SVJ, Urus Performante
- **Ferrari**: 488 Pista, F8 Tributo, SF90 Stradale
- **Pagani**: Huayra BC, Zonda R
- **Porsche**: 911 GT3 RS, 918 Spyder
- **McLaren**: 720S, P1
- And more!

### 🗺️ Maps
- **Tokyo Nights**: Urban streets with tight corners and neon lights
- **Mountain Pass**: Winding forest roads with elevation changes
- **Desert Highway**: Wide open roads for high-speed drifting
- **Alpine Peak**: Treacherous mountain roads with hairpin turns

### 💰 Credit System
- Earn credits by drifting - the longer and faster you drift, the more you earn
- Chain drifts together for bonus multipliers
- Use credits to purchase new cars or upgrade your current ride

### 🔧 Car Customization
- **Paint Jobs**: 8 color options
- **Aerodynamics**: Front bumper, rear bumper, and spoiler
- **Suspension**: Stock, lowered, sport, and race options
- Each upgrade affects your car's appearance and performance

### ⚙️ Settings
- **Keybinds**: Customize all controls
- **Graphics**: Low, Medium, High, Ultra quality settings
- **FPS Counter**: Toggle on/off
- **Sound**: Adjust master, music, and effects volume

## 🎯 Controls
- **W / ↑**: Forward
- **S / ↓**: Backward
- **A / ←**: Turn Left
- **D / →**: Turn Right
- **SPACE**: Brake
- **SHIFT**: Handbrake/Drift

## 🚀 Getting Started

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```

### Build
```bash
npm run build
```

### Preview Build
```bash
npm run preview
```

## 🛠️ Technology Stack
- **React 19**: Modern UI framework
- **Three.js**: 3D graphics rendering
- **React Three Fiber**: React renderer for Three.js
- **React Three Drei**: Useful helpers for R3F
- **Cannon.js**: Physics engine for realistic car dynamics
- **TypeScript**: Type-safe code
- **Tailwind CSS**: Styling
- **Vite**: Fast build tool

## 📋 Game Architecture

### File Structure
```
concertconvincer/
├── game-types.ts              # Type definitions
├── game-data/
│   ├── cars.ts               # Car database
│   └── maps.ts               # Map configurations
├── contexts/
│   └── GameContext.tsx       # Global game state management
├── game-components/
│   ├── MainMenu.tsx          # Main menu screen
│   ├── MapSelection.tsx      # Map selection screen
│   ├── Marketplace.tsx       # Car marketplace
│   ├── Tuning.tsx           # Car customization shop
│   ├── Settings.tsx         # Game settings
│   ├── Credits.tsx          # Credits page
│   └── Game3D.tsx           # 3D game scene with physics
├── GameApp.tsx              # Main game app component
└── index.tsx                # Entry point
```

### State Management
The game uses React Context API for global state management:
- Player credits and progression
- Owned cars and current car selection
- Car customizations
- Game settings
- High scores

### Physics System
- Realistic car physics using Cannon.js
- Dynamic drift detection and scoring
- Speed-based handling and acceleration
- Customizable car stats affecting gameplay

## 🎨 Credits

**Made by Yousef Ahmed**

All car brands and names are trademarks of their respective owners.

## 📝 License

This is a portfolio project created for demonstration purposes.

---

**Enjoy drifting! 🏁**
