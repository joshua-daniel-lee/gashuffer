import { EventBus } from '../EventBus';
import { Scene } from 'phaser';

export class Game extends Scene
{
    private player!: Phaser.Physics.Arcade.Sprite;
    private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
    private wasdKeys!: {
        W: Phaser.Input.Keyboard.Key;
        A: Phaser.Input.Keyboard.Key;
        S: Phaser.Input.Keyboard.Key;
        D: Phaser.Input.Keyboard.Key;
    };

    constructor ()
    {
        super('Game');
    }

    create ()
    {
        // Create player as a ghostly green rectangle (32x32) using graphics
        const graphics = this.add.graphics();
        graphics.fillStyle(0x9fdf9f); // Ethereal ghost green color
        graphics.fillRect(0, 0, 32, 32);
        graphics.generateTexture('player', 32, 32);
        graphics.destroy();
        
        // Create player sprite using the generated texture
        this.player = this.physics.add.sprite(400, 300, 'player');
        
        // Enable physics body for collision detection
        this.player.setCollideWorldBounds(true);
        this.player.body!.setSize(32, 32);
        
        // Set up keyboard input handling
        this.cursors = this.input.keyboard!.createCursorKeys();
        this.wasdKeys = this.input.keyboard!.addKeys('W,S,A,D') as {
            W: Phaser.Input.Keyboard.Key;
            A: Phaser.Input.Keyboard.Key;
            S: Phaser.Input.Keyboard.Key;
            D: Phaser.Input.Keyboard.Key;
        };
        
        // Set world bounds for a basic level
        this.physics.world.setBounds(0, 0, 800, 600);
        
        EventBus.emit('current-scene-ready', this);
    }

    update ()
    {
        // Handle player movement with velocity-based controls
        const speed = 160; // pixels per second
        
        // Reset velocity
        this.player.setVelocity(0);
        
        // Check for horizontal movement (A/D or Left/Right arrows)
        if (this.cursors.left.isDown || this.wasdKeys.A.isDown) {
            this.player.setVelocityX(-speed);
        } else if (this.cursors.right.isDown || this.wasdKeys.D.isDown) {
            this.player.setVelocityX(speed);
        }
        
        // Check for vertical movement (W/S or Up/Down arrows)
        if (this.cursors.up.isDown || this.wasdKeys.W.isDown) {
            this.player.setVelocityY(-speed);
        } else if (this.cursors.down.isDown || this.wasdKeys.S.isDown) {
            this.player.setVelocityY(speed);
        }
    }
}
