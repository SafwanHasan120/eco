import { Scene, GameObjects } from 'phaser';

export class Leaderboard extends Scene
{
    background: GameObjects.Image;
    title: GameObjects.Text;
    backButton: GameObjects.Text;

    constructor ()
    {
        super('Leaderboard');
    }

    create ()
    {
        this.title = this.add.text(512, 100, 'Leaderboard', {
            fontFamily: 'Arial Black', fontSize: 60, color: '#ffffff',
            stroke: '#000000', strokeThickness: 8,
            align: 'center'
        }).setOrigin(0.5);
        this.backButton = this.add.text(512, 660, 'Back', {
            fontFamily: 'Arial', fontSize: 24, color: '#ffffff',
            stroke: '#000000', strokeThickness: 4, 
            align: 'center'
        }).setOrigin(0.5).setInteractive({ cursor: "pointer" });

        this.backButton.on('pointerdown', () => {
            this.scene.start('MainMenu');
        });
        this.backButton.on('pointerover', () => {
            this.backButton.setStyle({ fill: '#ff0' });
        });
        this.backButton.on('pointerout', () => {
            this.backButton.setStyle({ fill: '#fff' });
        });
    }
}