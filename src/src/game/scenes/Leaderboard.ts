import { Scene, GameObjects } from 'phaser';
import { loadStats, clearStats, GameStats } from '../utils/statsStorage';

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

        const stats = loadStats();
        this.title = this.add.text(512, 100, 'Leaderboard', {
            fontFamily: 'Arial Black', fontSize: 60, color: '#ffffff',
            stroke: '#000000', strokeThickness: 8,
            align: 'center'
        }).setOrigin(0.5);

        if(stats.length === 0) {
            this.add.text(512, 300, 'No data available', {
                fontFamily: 'Arial', fontSize: 32, color: '#ffff00',
                stroke: '#000000', strokeThickness: 4
            }).setOrigin(0.5);
        }

        stats.sort((a, b) => b.score - a.score);

        let startY = 200;
        stats.forEach((entry, index) => {
            const entryText = `${index + 1}. Score: ${Math.round(entry.score)}, Population: ${Math.round(entry.population)}, Happiness: ${Math.round(entry.happiness)}%, Sustainability: ${Math.round(entry.sustainability)}%`;
            this.add.text(512, startY + index * 40, entryText, {
                fontFamily: 'Arial', fontSize: 24, color: '#ffff00',
                stroke: '#000000', strokeThickness: 4
            }).setOrigin(0.5);
        });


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