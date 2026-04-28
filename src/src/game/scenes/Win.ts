import { Scene } from 'phaser';
import { saveStats } from '../utils/statsStorage';
import { clearGameState } from '../utils/gameStateStorage';

export class Win extends Scene
{
    camera: Phaser.Cameras.Scene2D.Camera;
    background: Phaser.GameObjects.Image;
    gameover_text : Phaser.GameObjects.Text;
    sustainability: number;
    happiness: number;
    population: number;

    constructor ()
    {
        super('Win');
    }

    init(data: any){
        this.sustainability = data.sustainability;
        this.happiness = data.happiness;
        this.population = data.population;
    }
    create ()
    {
        this.camera = this.cameras.main
        this.camera.setBackgroundColor(0xff0000);

        this.background = this.add.image(512, 384, 'background');
        this.background.setAlpha(0.5);

        this.gameover_text = this.add.text(512, 384, 'City Built!', {
            fontFamily: 'Arial Black', fontSize: 64, color: '#ffffff',
            stroke: '#000000', strokeThickness: 8,
            align: 'center'
        });
        this.gameover_text.setOrigin(0.5);
        const statsStyle = {
            fontFamily: 'Arial', 
            fontSize: '32px', 
            color: '#ffff00',
            stroke: '#000000',
            strokeThickness: 4
        };
    
        // Displaying the data received from init()
        this.add.text(512, 550, `Sustainability: ${this.sustainability.toFixed(0)}%`, statsStyle).setOrigin(0.5);
        this.add.text(512, 600, `Happiness: ${this.happiness.toFixed(0)}%`, statsStyle).setOrigin(0.5);
        this.add.text(512, 650, `Population: ${this.population.toFixed(0)}`, statsStyle).setOrigin(0.5);
        const finalScore = (this.population * (100 + this.happiness + this.sustainability) / 100);
        this.add.text(512, 700, `Score: ${finalScore.toFixed(0)}`, statsStyle).setOrigin(0.5);
        let evaluation = "";

        if (finalScore >= 15000) {
            evaluation = "A Utopian Masterpiece! Your name will live forever.";
        } else if (finalScore >= 7000) {
            evaluation = "A Thriving Metropolis! You've built a true beacon of hope.";
        } else if (finalScore >= 3000) {
            evaluation = "A Solid Success. Your citizens are stable and content.";
        } else if (finalScore >= 700) {
            evaluation = "A Humble Start. There's room to grow, but the foundation is there.";
        } else {
            evaluation = "A Struggling Settlement. Perhaps a new urban plan is needed?";
        }

        // 3. Display the evaluation text
        this.add.text(512, 750, evaluation, {
            fontFamily: 'Arial',
            fontSize: '28px',
            color: '#00ff00',
            stroke: '#000000',
            strokeThickness: 4,
            align: 'center'
        }).setOrigin(0.5);
                

        //Save stats to local storage
        saveStats({
            score: finalScore,
            sustainability: this.sustainability,
            happiness: this.happiness,
            population: this.population
        });
        clearGameState();

        this.input.once('pointerdown', () => {
            this.scene.start('MainMenu');
        });
    }
    
}
