# Gas Huffer - Project Development Plan

## Project Overview

**Gas Huffer** is a 2D haunted house exploration game built with Phaser 3 and Next.js. Players explore multiple haunted houses in a theme park setting, collecting "Broken Heart Pieces" while avoiding monsters. The game leverages the hybrid React-Phaser architecture for modern web game development.

## Core Game Concept

- **Genre**: 2D Top-down Exploration/Adventure
- **Setting**: Spooky theme park with multiple haunted houses
- **Objective**: Collect Broken Heart Pieces from each haunted house
- **Challenge**: Avoid monsters while exploring
- **Progression**: Hub world with multiple levels to unlock

## Development Phases

---

## Phase 1: Foundational Setup
**Timeline**: 1-2 weeks  
**Goal**: Establish minimum viable gameplay loop

### Core User Stories
- ✅ As a player, I want to move my character with keyboard controls
- ✅ As a player, I want to explore a single haunted house level
- ✅ As a player, I want to collect a special item to complete the level

### Development Tasks

#### 1.1 Project Cleanup & Initialization
**Priority**: High  
**Estimated Time**: 2-3 hours  
**Status**: ✅ COMPLETED

- [x] **Clean Template Demo Content**
  - Remove demo state variables from `src/App.tsx`
  - Strip demo UI elements and button handlers
  - Clean `src/game/scenes/MainMenu.ts` of logo animations
  - Remove unused assets (`logo.png`, `star.png`)
  - Reset `src/game/scenes/Game.ts` to blank state

#### 1.2 Player Character Implementation
**Priority**: High  
**Estimated Time**: 4-6 hours  
**Status**: ✅ COMPLETED

- [x] **Basic Player Entity**
  - Create player as primitive rectangle (32x32, white)
  - Enable physics body for collision detection
  - Implement keyboard input handling (WASD/Arrow keys)
  - Add smooth movement with velocity-based controls
  - Set appropriate movement speed (160 pixels/second)

#### 1.3 Level Creation System
**Priority**: High  
**Estimated Time**: 6-8 hours

- [ ] **Tilemap Integration**
  - Set up Tiled map editor workflow
  - Create first haunted house layout (`house1.json`)
  - Implement tilemap loading in `Preloader.ts`
  - Add collision layer for walls and boundaries
  - Configure tileset properties for collision detection

#### 1.4 Camera & World Bounds
**Priority**: Medium  
**Estimated Time**: 2-3 hours

- [ ] **Camera System**
  - Implement smooth camera following
  - Set world bounds based on tilemap dimensions
  - Configure camera deadzone for smooth movement
  - Add camera bounds to prevent showing empty areas

#### 1.5 Collectible System
**Priority**: High  
**Estimated Time**: 3-4 hours

- [ ] **Broken Heart Piece**
  - Create collectible as primitive shape (24x24, magenta)
  - Implement physics overlap detection
  - Add collection feedback (sound placeholder)
  - Remove collected items from scene

#### 1.6 Win Condition
**Priority**: High  
**Estimated Time**: 2-3 hours

- [ ] **Level Completion**
  - Trigger win state on heart piece collection
  - Transition to temporary victory screen
  - Prepare foundation for level progression system

**Phase 1 Deliverables:**
- Playable character with smooth movement
- Single explorable level with collision
- Collectible item with win condition
- Basic camera system

---

## Phase 2: Core Gameplay Mechanics
**Timeline**: 2-3 weeks  
**Goal**: Add challenge, conflict, and player feedback systems

### Core User Stories
- ✅ As a player, I want to face hostile monsters that challenge me
- ✅ As a player, I want a health system to understand danger
- ✅ As a player, I want clear feedback when I succeed or fail
- ✅ As a player, I want to see my health status in the UI

### Development Tasks

#### 2.1 Enemy System
**Priority**: High  
**Estimated Time**: 6-8 hours

- [ ] **Basic Monster AI**
  - Create monster entity (32x32, red rectangle)
  - Implement simple chase behavior (move toward player)
  - Add detection radius (200 pixels)
  - Set monster movement speed (80 pixels/second)
  - Add multiple monsters per level support

#### 2.2 Health & Combat System
**Priority**: High  
**Estimated Time**: 4-6 hours

- [ ] **Player Health Mechanics**
  - Implement 3-heart health system
  - Add collision detection between player and monsters
  - Create temporary invulnerability after damage (1 second)
  - Add visual feedback for damage (alpha flashing)
  - Implement health regeneration mechanics (optional)

#### 2.3 Game Over System
**Priority**: High  
**Estimated Time**: 3-4 hours

- [ ] **Failure State**
  - Trigger game over when health reaches zero
  - Create proper Game Over scene with restart option
  - Add death animation/effect
  - Implement respawn or level restart mechanics

#### 2.4 React-Phaser UI Integration
**Priority**: High  
**Estimated Time**: 5-7 hours

- [ ] **Health Display System**
  - Create health state in React (`useState`)
  - Implement EventBus communication for health updates
  - Design heart-based health display component
  - Add real-time health synchronization
  - Style health UI with CSS

**Phase 2 Deliverables:**
- Functional enemy AI with chase behavior
- Complete health and damage system
- Game over/restart functionality
- React UI displaying game state

---

## Phase 3: Content Expansion & World Building
**Timeline**: 3-4 weeks  
**Goal**: Create multi-level structure with persistent progress

### Core User Stories
- ✅ As a player, I want to choose which haunted house to explore
- ✅ As a player, I want the game to remember my progress
- ✅ As a player, I want to continue my game after closing the browser

### Development Tasks

#### 3.1 Hub World Creation
**Priority**: High  
**Estimated Time**: 8-10 hours

- [ ] **Park Map Scene**
  - Create new `ParkMap.ts` scene class
  - Design theme park tilemap with house entrances
  - Implement trigger zones for house entrances
  - Add visual indicators for completed/available houses
  - Create smooth transitions between hub and levels

#### 3.2 Level Architecture Refactor
**Priority**: High  
**Estimated Time**: 6-8 hours

- [ ] **Scalable Level System**
  - Create `HauntedHouseScene.ts` base class
  - Refactor existing level to extend base class
  - Implement level-specific configuration system
  - Create template for rapid level creation
  - Add level metadata (name, difficulty, requirements)

#### 3.3 Multiple House Implementation
**Priority**: Medium  
**Estimated Time**: 10-12 hours

- [ ] **Additional Haunted Houses**
  - Create `House2.ts`, `House3.ts` extending base class
  - Design unique layouts for each house
  - Implement progressive difficulty scaling
  - Add house-specific monster types/behaviors
  - Create unique collectible placement strategies

#### 3.4 Progress Tracking System
**Priority**: High  
**Estimated Time**: 5-7 hours

- [ ] **Game State Management**
  - Implement Phaser Scene Registry for state
  - Track collected heart pieces per house
  - Add completion timestamps and statistics
  - Create progress validation system
  - Implement unlock conditions for new houses

#### 3.5 Persistence Layer
**Priority**: High  
**Estimated Time**: 4-6 hours

- [ ] **Local Storage Integration**
  - Create `GameStateManager.ts` utility
  - Implement save/load functionality
  - Add automatic save on progress milestones
  - Create save file validation and error handling
  - Add save file versioning for future updates

**Phase 3 Deliverables:**
- Hub world with multiple house entrances
- 3+ unique haunted house levels
- Complete progress tracking system
- Local storage save/load functionality

---

## Phase 4: UI/UX Enhancement & Polish
**Timeline**: 2-3 weeks  
**Goal**: Professional user interface and smooth user experience

### Core User Stories
- ✅ As a player, I want a polished main menu with game options
- ✅ As a player, I want an informative in-game HUD
- ✅ As a player, I want to pause the game when needed
- ✅ As a player, I want smooth transitions between game areas

### Development Tasks

#### 4.1 Main Menu Overhaul
**Priority**: High  
**Estimated Time**: 6-8 hours

- [ ] **Professional Menu System**
  - Design React-based main menu component
  - Implement New Game/Continue Game buttons
  - Add Continue button state management (disabled if no save)
  - Create game options/settings menu
  - Add credits and help sections

#### 4.2 In-Game HUD System
**Priority**: High  
**Estimated Time**: 8-10 hours

- [ ] **Comprehensive HUD**
  - Create modular HUD component system
  - Implement health display with heart icons
  - Add collected items counter
  - Create mini-map system (optional)
  - Add current objective display
  - Design responsive HUD layout

#### 4.3 Pause System Implementation
**Priority**: Medium  
**Estimated Time**: 5-7 hours

- [ ] **Pause Menu Functionality**
  - Implement ESC key pause detection
  - Create React-based pause overlay
  - Add resume/restart/quit options
  - Implement proper game state pausing
  - Add pause menu animations

#### 4.4 Visual Polish & Transitions
**Priority**: Medium  
**Estimated Time**: 6-8 hours

- [ ] **Scene Transition System**
  - Implement fade-in/fade-out effects
  - Add loading screens for level transitions
  - Create smooth camera transitions
  - Add particle effects for collectibles
  - Implement screen shake for impacts

#### 4.5 Accessibility & Usability
**Priority**: Medium  
**Estimated Time**: 4-6 hours

- [ ] **Accessibility Features**
  - Add keyboard navigation for menus
  - Implement colorblind-friendly UI
  - Add text scaling options
  - Create clear visual feedback systems
  - Add sound/music volume controls

**Phase 4 Deliverables:**
- Professional main menu system
- Complete in-game HUD
- Functional pause system
- Polished visual transitions

---

## Phase 5: Asset Integration & Audio
**Timeline**: 2-3 weeks  
**Goal**: Replace placeholder art with final assets and add audio

### Core User Stories
- ✅ As a player, I want appealing pixel art that matches the theme
- ✅ As a player, I want to see my character animate smoothly
- ✅ As a player, I want atmospheric audio that enhances the experience

### Development Tasks

#### 5.1 Art Asset Pipeline
**Priority**: High  
**Estimated Time**: 4-6 hours (setup)

- [ ] **Asset Management System**
  - Organize final art assets in `public/assets/`
  - Create asset naming conventions
  - Set up sprite sheet specifications (32x32 base)
  - Implement asset loading optimization
  - Create asset replacement workflow

#### 5.2 Character Animation System
**Priority**: High  
**Estimated Time**: 8-10 hours

- [ ] **Player & Monster Sprites**
  - Replace primitive shapes with sprite sheets
  - Create walking animations (4-direction)
  - Implement idle animations
  - Add damage/hurt animations
  - Create death animations
  - Optimize animation frame rates

#### 5.3 Environment Art Integration
**Priority**: High  
**Estimated Time**: 6-8 hours

- [ ] **Tileset & Environment**
  - Replace placeholder tilesets with final art
  - Update Tiled maps with new graphics
  - Add environmental details and decorations
  - Implement parallax background layers
  - Add atmospheric lighting effects

#### 5.4 Audio System Implementation
**Priority**: High  
**Estimated Time**: 8-10 hours

- [ ] **Music & Sound Effects**
  - Implement background music system
  - Add ambient sound effects for atmosphere
  - Create sound effects for player actions
  - Add monster sound effects
  - Implement audio volume controls
  - Optimize audio file formats and sizes

#### 5.5 Visual Effects & Polish
**Priority**: Medium  
**Estimated Time**: 6-8 hours

- [ ] **Particle Effects & Polish**
  - Add particle effects for collectibles
  - Create damage/impact effects
  - Implement screen effects (flash, shake)
  - Add UI animations and transitions
  - Create atmospheric effects (fog, shadows)

**Phase 5 Deliverables:**
- Complete art asset integration
- Fully animated characters
- Atmospheric audio system
- Polished visual effects

---

## Technical Architecture Improvements

### Performance Optimization
- [ ] Implement object pooling for monsters/projectiles
- [ ] Add texture atlas optimization
- [ ] Implement efficient collision detection
- [ ] Add frame rate optimization
- [ ] Create memory management system

### Code Quality & Maintainability
- [ ] Add comprehensive TypeScript types
- [ ] Implement unit testing for game logic
- [ ] Add ESLint rules for game development
- [ ] Create code documentation
- [ ] Implement error handling and logging

### Deployment & Distribution
- [ ] Set up automated build pipeline
- [ ] Implement production optimization
- [ ] Add analytics and telemetry
- [ ] Create deployment documentation
- [ ] Set up version control workflow

---

## Risk Assessment & Mitigation

### Technical Risks
1. **Performance Issues**: Mitigate with object pooling and optimization
2. **Browser Compatibility**: Test across major browsers early
3. **Asset Loading**: Implement progressive loading and fallbacks
4. **State Management**: Use proven patterns and thorough testing

### Scope Risks
1. **Feature Creep**: Stick to defined phases and user stories
2. **Art Asset Delays**: Have placeholder art ready for all features
3. **Audio Integration**: Plan audio implementation early in development

### Timeline Risks
1. **Underestimated Complexity**: Add 20% buffer to all estimates
2. **Integration Issues**: Plan integration testing between phases
3. **Polish Time**: Reserve adequate time for final polish phase

---

## Success Metrics

### Technical Metrics
- [ ] 60 FPS performance on target devices
- [ ] < 3 second initial load time
- [ ] < 1 second scene transition time
- [ ] Zero critical bugs in final release

### Gameplay Metrics
- [ ] Complete gameplay loop functional
- [ ] All user stories implemented
- [ ] Smooth player progression curve
- [ ] Engaging challenge/difficulty balance

### User Experience Metrics
- [ ] Intuitive controls and UI
- [ ] Clear visual and audio feedback
- [ ] Accessible to target audience
- [ ] Professional presentation quality

---

## Post-Launch Considerations

### Potential Enhancements
- [ ] Additional haunted houses (DLC-style content)
- [ ] Multiplayer cooperative mode
- [ ] Achievement system
- [ ] Leaderboards and statistics
- [ ] Mobile device support
- [ ] Progressive Web App features

### Maintenance & Updates
- [ ] Bug fix and patch system
- [ ] Content update pipeline
- [ ] Community feedback integration
- [ ] Performance monitoring
- [ ] Analytics and user behavior tracking

This comprehensive plan provides a structured approach to developing Gas Huffer while leveraging the strengths of the Phaser-Next.js template architecture. Each phase builds upon the previous one, ensuring a solid foundation while maintaining development momentum.
