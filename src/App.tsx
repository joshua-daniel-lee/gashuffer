import { useRef } from 'react';
import { IRefPhaserGame, PhaserGame } from './PhaserGame';

function App()
{
    //  References to the PhaserGame component (game and scene are exposed)
    const phaserRef = useRef<IRefPhaserGame | null>(null);

    // Event emitted from the PhaserGame component
    const currentScene = (scene: Phaser.Scene) => {
        // Scene change handler - ready for Gas Huffer implementation
    }

    return (
        <div id="app">
            {/* Spooky Navigation Bar */}
            <nav className="spooky-nav">
                <div className="nav-content">
                    <div className="nav-brand">
                        <span className="nav-title">GAS HUFFER</span>
                        <span className="nav-subtitle">Haunted House Adventure</span>
                    </div>
                    <div className="nav-links">
                        <a href="#game" className="nav-link">Play</a>
                        <a href="#about" className="nav-link">About</a>
                        <a href="#controls" className="nav-link">Controls</a>
                        <a href="#credits" className="nav-link">Credits</a>
                    </div>
                </div>
            </nav>

            {/* Game Container with Spooky Border */}
            <main className="game-container">
                <div className="game-border">
                    <div className="border-decoration top-left"></div>
                    <div className="border-decoration top-right"></div>
                    <div className="border-decoration bottom-left"></div>
                    <div className="border-decoration bottom-right"></div>
                    
                    <div className="game-frame">
                        <PhaserGame ref={phaserRef} currentActiveScene={currentScene} />
                    </div>
                </div>
                
                {/* Side Decorations */}
                <div className="side-decorations">
                    <div className="left-decoration">
                        <div className="ghost-decoration"></div>
                        <div className="mist-decoration"></div>
                    </div>
                    <div className="right-decoration">
                        <div className="ghost-decoration"></div>
                        <div className="mist-decoration"></div>
                    </div>
                </div>
            </main>

            {/* Spooky Footer */}
            <footer className="spooky-footer">
                <div className="footer-content">
                    <div className="footer-section">
                        <h3>Game Info</h3>
                        <p>Navigate the haunted house and survive the supernatural encounters.</p>
                    </div>
                    <div className="footer-section">
                        <h3>Controls</h3>
                        <p>WASD or Arrow Keys to move • SPACE to interact • ESC for menu</p>
                    </div>
                    <div className="footer-section">
                        <h3>Credits</h3>
                        <p>Created with Phaser 3 & React • Spooky Green Theme</p>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>&copy; 2024 Gas Huffer - Haunted House Adventure</p>
                </div>
            </footer>
        </div>
    )
}

export default App
