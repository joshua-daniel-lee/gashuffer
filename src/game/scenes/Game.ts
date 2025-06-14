import { EventBus } from '../EventBus';
import { Scene } from 'phaser';

export class Game extends Scene
{
    constructor ()
    {
        super('Game');
    }

    create ()
    {
        // This will be the first haunted house level
        // Ready for Gas Huffer implementation
        
        EventBus.emit('current-scene-ready', this);
    }

    update ()
    {
        // Game loop - ready for player movement and game logic
    }
}
