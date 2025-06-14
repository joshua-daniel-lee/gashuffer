import { Scene } from 'phaser';

export class Preloader extends Scene
{
    constructor ()
    {
        super('Preloader');
    }

    init ()
    {
        //  We loaded this image in our Boot Scene, so we can display it here
        this.add.image(512, 384, 'background');

        //  A simple progress bar. This is the outline of the bar.
        this.add.rectangle(512, 384, 468, 32).setStrokeStyle(1, 0xffffff);

        //  This is the progress bar itself. It will increase in size from the left based on the % of progress.
        const bar = this.add.rectangle(512-230, 384, 4, 28, 0xffffff);

        //  Use the 'progress' event emitted by the LoaderPlugin to update the loading bar
        this.load.on('progress', (progress: number) => {

            //  Update the progress bar (our bar is 464px wide, so 100% = 464px)
            bar.width = 4 + (460 * progress);

        });
    }

    preload ()
    {
        //  Load the assets for Gas Huffer game
        this.load.setPath('assets');

        // Preload Google Fonts for proper Phaser text rendering
        this.load.script('webfont', 'https://ajax.googleapis.com/ajax/libs/webfont/1.6.26/webfont.js');

        // Assets will be loaded here as they are added to the game
    }

    create ()
    {
        // Load the Google Fonts before starting the main menu
        (window as any).WebFont?.load({
            google: {
                families: ['Press Start 2P', 'VT323']
            },
            active: () => {
                // Fonts are loaded, now start the main menu
                this.scene.start('MainMenu');
            },
            inactive: () => {
                // Fallback if fonts fail to load
                console.warn('Google Fonts failed to load, using fallback fonts');
                this.scene.start('MainMenu');
            }
        });

        // Fallback timeout in case WebFont doesn't load
        this.time.delayedCall(3000, () => {
            if (!this.scene.isActive('MainMenu')) {
                this.scene.start('MainMenu');
            }
        });
    }
}
