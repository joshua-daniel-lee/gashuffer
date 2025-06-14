import { GameObjects, Scene } from 'phaser';

import { EventBus } from '../EventBus';

export class MainMenu extends Scene
{
    private title!: GameObjects.Text;
    private subtitle!: GameObjects.Text;
    private menuButtons: GameObjects.Container[] = [];
    private selectedButtonIndex: number = 0;
    private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;

    constructor ()
    {
        super('MainMenu');
    }

    create ()
    {
        // Create spooky background elements
        this.createBackground();
        
        // Create title and subtitle
        this.createTitleElements();
        
        // Create pixel art decorations
        this.createPixelArtDecorations();
        
        // Create menu buttons
        this.createMenuButtons();
        
        // Set up input handling
        this.setupInput();

        EventBus.emit('current-scene-ready', this);
    }

    private createBackground()
    {
        // Create a gradient-like background using rectangles
        const bg1 = this.add.rectangle(512, 384, 1024, 768, 0x1a2b1a);
        const bg2 = this.add.rectangle(512, 200, 1024, 400, 0x0f1f0f, 0.3);
        
        // Add some atmospheric fog/mist effects
        for (let i = 0; i < 8; i++) {
            const mist = this.add.rectangle(
                Phaser.Math.Between(0, 1024),
                Phaser.Math.Between(0, 768),
                Phaser.Math.Between(100, 300),
                Phaser.Math.Between(50, 150),
                0x4a6b4a,
                0.1
            );
            mist.setRotation(Phaser.Math.Between(0, 360));
        }
    }

    private createTitleElements()
    {
        // Main title - Large and chunky but proportional
        this.title = this.add.text(512, 160, 'GAS HUFFER', {
            fontFamily: 'Arial Black, Arial, sans-serif',
            fontSize: 64,  // Large and chunky but proportional
            color: '#39ff14', // Supernatural neon green
            stroke: '#000000',
            strokeThickness: 8,
            align: 'center',
            fontStyle: 'bold'
        }).setOrigin(0.5);

        // Subtitle - Medium-large and readable
        this.subtitle = this.add.text(512, 240, 'HAUNTED HOUSE ADVENTURE', {
            fontFamily: 'Arial, sans-serif',
            fontSize: 32,  // Medium-large and readable
            color: '#c4e0c4', // Pale ghostly green
            stroke: '#000000',
            strokeThickness: 4,
            align: 'center',
            fontStyle: 'bold'
        }).setOrigin(0.5);

        // Add pulsing effect to title
        this.tweens.add({
            targets: this.title,
            scaleX: 1.05,
            scaleY: 1.05,
            duration: 1500,
            ease: 'Sine.easeInOut',
            yoyo: true,
            repeat: -1
        });
    }

    private createPixelArtDecorations()
    {
        // Create spooky house silhouettes on sides
        this.createHousePixelArt(150, 500, 0.8);
        this.createHousePixelArt(874, 500, 0.8, true);
        
        // Create floating ghost sprites
        this.createGhostPixelArt(200, 350);
        this.createGhostPixelArt(824, 380);
        
        // Create spooky trees
        this.createTreePixelArt(80, 600);
        this.createTreePixelArt(944, 600);
    }

    private createHousePixelArt(x: number, y: number, scale: number = 1, flip: boolean = false)
    {
        const graphics = this.add.graphics();
        graphics.fillStyle(0x2d4a2d); // Deep moss green
        
        // House base
        graphics.fillRect(0, 40, 80, 60);
        // Roof
        graphics.fillStyle(0x1a2b1a);
        graphics.fillTriangle(0, 40, 40, 0, 80, 40);
        // Windows
        graphics.fillStyle(0xffc800); // Gold for lit windows
        graphics.fillRect(15, 55, 12, 12);
        graphics.fillRect(53, 55, 12, 12);
        // Door
        graphics.fillStyle(0x355e35);
        graphics.fillRect(35, 70, 10, 30);
        
        graphics.setPosition(x, y);
        graphics.setScale(scale);
        if (flip) graphics.setScale(-scale, scale);
        
        // Add flickering effect to windows
        this.tweens.add({
            targets: graphics,
            alpha: 0.7,
            duration: 2000,
            ease: 'Sine.easeInOut',
            yoyo: true,
            repeat: -1
        });
    }

    private createGhostPixelArt(x: number, y: number)
    {
        const graphics = this.add.graphics();
        graphics.fillStyle(0x9fdf9f, 0.8); // Ethereal ghost green
        
        // Ghost body
        graphics.fillCircle(0, 0, 20);
        graphics.fillRect(-20, 0, 40, 30);
        // Ghost tail (wavy bottom)
        graphics.fillTriangle(-20, 30, -10, 40, 0, 30);
        graphics.fillTriangle(0, 30, 10, 40, 20, 30);
        
        // Eyes
        graphics.fillStyle(0x000000);
        graphics.fillCircle(-8, -5, 3);
        graphics.fillCircle(8, -5, 3);
        
        graphics.setPosition(x, y);
        
        // Add floating animation
        this.tweens.add({
            targets: graphics,
            y: y - 20,
            duration: 3000,
            ease: 'Sine.easeInOut',
            yoyo: true,
            repeat: -1
        });
    }

    private createTreePixelArt(x: number, y: number)
    {
        const graphics = this.add.graphics();
        
        // Tree trunk
        graphics.fillStyle(0x355e35);
        graphics.fillRect(-5, 0, 10, 40);
        
        // Tree foliage
        graphics.fillStyle(0x4a6b4a);
        graphics.fillCircle(0, -10, 25);
        graphics.fillCircle(-15, -5, 20);
        graphics.fillCircle(15, -5, 20);
        
        graphics.setPosition(x, y);
    }

    private createMenuButtons()
    {
        const buttonData = [
            { text: 'NEW GAME', action: () => this.startNewGame() },
            { text: 'CONTINUE', action: () => this.continueGame() },
            { text: 'OPTIONS', action: () => this.showOptions() },
            { text: 'CREDITS', action: () => this.showCredits() }
        ];

        buttonData.forEach((data, index) => {
            const button = this.createMenuButton(512, 350 + (index * 70), data.text, data.action);
            this.menuButtons.push(button);
        });

        this.updateButtonSelection();
    }

    private createMenuButton(x: number, y: number, text: string, action: () => void): GameObjects.Container
    {
        const container = this.add.container(x, y);
        
        // Button background (panel style) - Chunky but proportional
        const bg = this.add.rectangle(0, 0, 320, 60, 0x2d4a2d);
        bg.setStrokeStyle(4, 0x000000);
        
        // Button text - Chunky and readable
        const buttonText = this.add.text(0, 0, text, {
            fontFamily: 'Arial Black, Arial, sans-serif',
            fontSize: 24,  // Chunky but proportional
            color: '#c4e0c4',
            align: 'center',
            fontStyle: 'bold'
        }).setOrigin(0.5);
        
        container.add([bg, buttonText]);
        container.setData('action', action);
        container.setData('bg', bg);
        container.setData('text', buttonText);
        
        // Add hover effect - updated for chunky button size
        container.setInteractive(new Phaser.Geom.Rectangle(-160, -30, 320, 60), Phaser.Geom.Rectangle.Contains);
        container.on('pointerover', () => this.onButtonHover(container));
        container.on('pointerout', () => this.onButtonOut(container));
        container.on('pointerdown', () => action());
        
        return container;
    }

    private setupInput()
    {
        this.cursors = this.input.keyboard!.createCursorKeys();
        
        // Menu navigation
        this.input.keyboard!.on('keydown-UP', () => this.navigateMenu(-1));
        this.input.keyboard!.on('keydown-DOWN', () => this.navigateMenu(1));
        this.input.keyboard!.on('keydown-ENTER', () => this.selectCurrentButton());
        this.input.keyboard!.on('keydown-SPACE', () => this.selectCurrentButton());
    }

    private navigateMenu(direction: number)
    {
        this.selectedButtonIndex = Phaser.Math.Wrap(this.selectedButtonIndex + direction, 0, this.menuButtons.length);
        this.updateButtonSelection();
    }

    private updateButtonSelection()
    {
        this.menuButtons.forEach((button, index) => {
            const bg = button.getData('bg') as GameObjects.Rectangle;
            const text = button.getData('text') as GameObjects.Text;
            
            if (index === this.selectedButtonIndex) {
                bg.setFillStyle(0x39ff14); // Supernatural neon green
                text.setColor('#000000');
                button.setScale(1.05);
            } else {
                bg.setFillStyle(0x2d4a2d); // Deep moss green
                text.setColor('#c4e0c4');
                button.setScale(1);
            }
        });
    }

    private onButtonHover(button: GameObjects.Container)
    {
        const index = this.menuButtons.indexOf(button);
        if (index !== -1) {
            this.selectedButtonIndex = index;
            this.updateButtonSelection();
        }
    }

    private onButtonOut(button: GameObjects.Container)
    {
        // Keep selection state
    }

    private selectCurrentButton()
    {
        const selectedButton = this.menuButtons[this.selectedButtonIndex];
        const action = selectedButton.getData('action') as () => void;
        action();
    }

    private startNewGame()
    {
        this.scene.start('Game');
    }

    private continueGame()
    {
        // TODO: Implement continue game logic
        console.log('Continue game not yet implemented');
    }

    private showOptions()
    {
        // TODO: Implement options menu
        console.log('Options menu not yet implemented');
    }

    private showCredits()
    {
        // TODO: Implement credits screen
        console.log('Credits screen not yet implemented');
    }
}
