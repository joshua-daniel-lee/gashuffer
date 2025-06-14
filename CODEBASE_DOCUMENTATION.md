# Phaser Next.js Template - Codebase Documentation

## Overview

This is a **Phaser 3 Next.js Template** that demonstrates how to integrate Phaser 3 game engine with Next.js React framework. It provides a complete setup for building web games with modern web technologies, featuring bidirectional communication between React components and Phaser game scenes.

## Project Information

- **Name**: template-nextjs
- **Version**: 1.2.0
- **Author**: Phaser Studio <support@phaser.io>
- **License**: MIT
- **Repository**: https://github.com/phaserjs/template-nextjs

## Technology Stack

### Core Dependencies
- **Next.js 15.3.1** - React framework for web applications
- **React 19.0.0** - UI library
- **Phaser 3.90.0** - 2D game engine
- **TypeScript 5** - Type-safe JavaScript

### Development Tools
- **ESLint** - Code linting
- **TypeScript** - Static type checking
- **CSS Modules** - Scoped styling

## Architecture Overview

The project follows a hybrid architecture where:
1. **Next.js** handles the web application framework, routing, and React components
2. **Phaser** manages the game engine, scenes, and game objects
3. **EventBus** facilitates communication between React and Phaser
4. **Dynamic imports** ensure Phaser runs only on the client side (no SSR)

## Project Structure

```
├── public/                     # Static assets
│   ├── favicon.png            # Site favicon
│   └── assets/                # Game assets
│       ├── bg.png            # Background image
│       ├── logo.png          # Phaser logo
│       └── star.png          # Star sprite
├── src/
│   ├── pages/                 # Next.js pages
│   │   ├── _app.tsx          # Next.js app wrapper
│   │   ├── _document.tsx     # HTML document structure
│   │   └── index.tsx         # Home page
│   ├── styles/               # CSS styles
│   │   ├── globals.css       # Global styles
│   │   └── Home.module.css   # Home page styles
│   ├── App.tsx               # Main React component
│   ├── PhaserGame.tsx        # Phaser-React bridge component
│   └── game/                 # Phaser game code
│       ├── main.ts           # Game configuration and initialization
│       ├── EventBus.ts       # Event communication system
│       └── scenes/           # Phaser game scenes
│           ├── Boot.ts       # Initial loading scene
│           ├── Preloader.ts  # Asset loading scene
│           ├── MainMenu.ts   # Main menu scene
│           ├── Game.ts       # Main game scene
│           └── GameOver.ts   # Game over scene
├── next.config.mjs           # Next.js configuration
├── tsconfig.json            # TypeScript configuration
├── package.json             # Project dependencies and scripts
└── log.js                   # Anonymous usage analytics
```

## Key Components

### 1. Next.js Integration (`src/pages/index.tsx`)

The entry point that:
- Sets up the HTML head with meta tags and title
- Dynamically imports the main App component without SSR
- Uses Next.js font optimization with Inter font

```typescript
const AppWithoutSSR = dynamic(() => import("@/App"), { ssr: false });
```

### 2. Main App Component (`src/App.tsx`)

The primary React component that:
- Manages game state and React UI state
- Provides controls for interacting with the Phaser game
- Demonstrates React-to-Phaser communication

**Features:**
- **Scene Management**: Button to switch between game scenes
- **Sprite Control**: Toggle logo movement animation
- **Dynamic Sprite Creation**: Add new star sprites to the game
- **Position Tracking**: Display real-time sprite coordinates

### 3. Phaser-React Bridge (`src/PhaserGame.tsx`)

A crucial component that:
- Initializes the Phaser game instance
- Manages the game lifecycle (creation/destruction)
- Exposes game and scene references to React
- Handles scene change events via EventBus

**Key Interface:**
```typescript
export interface IRefPhaserGame {
    game: Phaser.Game | null;
    scene: Phaser.Scene | null;
}
```

### 4. Event Communication System (`src/game/EventBus.ts`)

A simple but powerful event emitter that enables:
- React → Phaser communication
- Phaser → React communication
- Scene change notifications
- Custom event handling

```typescript
// Usage example:
EventBus.emit('current-scene-ready', this);
EventBus.on('current-scene-ready', (scene) => { /* handle */ });
```

### 5. Game Configuration (`src/game/main.ts`)

Defines the Phaser game setup:
- **Canvas Size**: 1024x768 pixels
- **Background**: Blue (#028af8)
- **Render Type**: AUTO (WebGL with Canvas fallback)
- **Scene Order**: Boot → Preloader → MainMenu → Game → GameOver

## Game Scenes

### Boot Scene (`src/game/scenes/Boot.ts`)
- **Purpose**: Initial scene for loading critical assets
- **Assets**: Loads background image
- **Flow**: Automatically transitions to Preloader

### Preloader Scene (`src/game/scenes/Preloader.ts`)
- **Purpose**: Load all game assets with progress indication
- **Features**: 
  - Visual progress bar
  - Loads logo and star images
- **Flow**: Transitions to MainMenu when complete

### MainMenu Scene (`src/game/scenes/MainMenu.ts`)
- **Purpose**: Main menu with interactive elements
- **Features**:
  - Animated logo with tween controls
  - Position callback system for React integration
  - Scene transition capabilities
- **Interactive Elements**: Logo movement animation

### Game Scene (`src/game/scenes/Game.ts`)
- **Purpose**: Main gameplay area (placeholder for actual game)
- **Features**:
  - Green background overlay
  - Placeholder text encouraging development
  - Semi-transparent background image

### GameOver Scene (`src/game/scenes/GameOver.ts`)
- **Purpose**: Game over state
- **Features**:
  - Red background overlay
  - "Game Over" text display
  - Return to MainMenu functionality

## React-Phaser Communication Patterns

### 1. React Controlling Phaser
```typescript
// From React component
const scene = phaserRef.current.scene as MainMenu;
scene.changeScene(); // Call Phaser scene method
```

### 2. Phaser Notifying React
```typescript
// From Phaser scene
EventBus.emit('current-scene-ready', this);

// In React component
EventBus.on('current-scene-ready', (scene) => {
    setCanMoveSprite(scene.scene.key !== 'MainMenu');
});
```

### 3. Real-time Data Sync
```typescript
// Phaser tween with React callback
this.tweens.add({
    targets: this.logo,
    onUpdate: () => {
        reactCallback({
            x: Math.floor(this.logo.x),
            y: Math.floor(this.logo.y)
        });
    }
});
```

## Styling System

### Global Styles (`src/styles/globals.css`)
- **Theme**: Dark theme with white text on black background
- **Layout**: Flexbox centering for the main app
- **Interactive Elements**: Hover effects and disabled states for buttons
- **Typography**: Arial font family

### Component Styles
- **Button Styling**: Consistent button appearance with hover/active/disabled states
- **Sprite Position Display**: Formatted JSON display for coordinates
- **Responsive Design**: Full viewport height layout

## Build and Development

### Available Scripts
- `npm run dev` - Development server with analytics
- `npm run build` - Production build with analytics
- `npm run dev-nolog` - Development without analytics
- `npm run build-nolog` - Production build without analytics

### Configuration
- **Next.js Config**: Static export to `dist` directory
- **TypeScript**: Strict mode with path aliases (`@/*` → `./src/*`)
- **Target**: ES2017 for broad browser compatibility

## Analytics and Telemetry

The project includes optional anonymous usage analytics via `log.js`:
- **Data Collected**: Template name, build type (dev/prod), Phaser version
- **Privacy**: No personal data, project files, or device information
- **Purpose**: Help Phaser Studio understand template usage
- **Opt-out**: Use `-nolog` scripts or delete `log.js`

## Development Workflow

### Adding New Scenes
1. Create scene class extending `Phaser.Scene`
2. Add to scene array in `main.ts`
3. Emit `'current-scene-ready'` event for React integration
4. Handle scene in React components if needed

### Adding React-Phaser Interactions
1. Use `EventBus` for communication
2. Access game/scene via `phaserRef.current`
3. Implement callbacks for real-time data sync
4. Update React state based on game events

### Asset Management
- Place assets in `public/assets/`
- Load in appropriate scene (usually Preloader)
- Reference with relative path: `'assets/filename.ext'`

## Key Features Demonstrated

1. **Bidirectional Communication**: React ↔ Phaser event system
2. **Scene Management**: Programmatic scene transitions
3. **Animation Control**: Start/stop/pause tweens from React
4. **Dynamic Object Creation**: Add game objects from React
5. **Real-time Data Sync**: Live position tracking
6. **State Management**: Coordinated React and Phaser state
7. **Asset Loading**: Progressive loading with visual feedback
8. **Responsive Design**: Flexible layout system

## Use Cases

This template is ideal for:
- **Educational Games**: Interactive learning applications
- **Casual Web Games**: Browser-based gaming experiences
- **Game Prototypes**: Rapid game development and testing
- **Interactive Demos**: Product demonstrations with game elements
- **Hybrid Applications**: Apps combining traditional UI with game components

## Extension Points

The template can be extended with:
- **Game Logic**: Replace placeholder scenes with actual gameplay
- **UI Components**: Add more React controls and displays
- **Asset Pipeline**: Implement asset management systems
- **State Persistence**: Add save/load functionality
- **Multiplayer**: Integrate networking capabilities
- **Audio**: Add sound effects and music
- **Mobile Support**: Implement touch controls and responsive design

## Best Practices Demonstrated

1. **Separation of Concerns**: Clear boundaries between React UI and Phaser game logic
2. **Type Safety**: Full TypeScript integration
3. **Performance**: Client-side only game rendering
4. **Modularity**: Well-organized scene and component structure
5. **Communication**: Clean event-driven architecture
6. **Asset Management**: Organized loading and referencing system
7. **Development Experience**: Hot reloading and development tools

This template provides a solid foundation for building modern web games that combine the power of Phaser's game engine with React's component-based UI system.
