import { Scene, GameObjects } from 'phaser';
import { Game } from './Game.ts';
import { hasGameState, clearGameState } from '../utils/gameStateStorage';

export class MainMenu extends Scene
{
    background: GameObjects.Image;
    logo: GameObjects.Image;
    title: GameObjects.Text;
    startButton: GameObjects.Text;
    scoreButton: GameObjects.Text;
    tutorialButton: GameObjects.Text;
    continueButton?: GameObjects.Text;
    constructor ()
    {
        super('MainMenu');
    }

    create ()
    {
        this.background = this.add.image(512, 384, 'background');

        this.title = this.add.text(512, 100, 'ECO-CITY', {
            fontFamily: 'Arial Black', fontSize: 60, color: '#ffffff',
            stroke: '#000000', strokeThickness: 8,
            align: 'center'
        }).setOrigin(0.5);
        this.startButton = this.add.text(512, 540, 'Start Game', {
            fontFamily: 'Arial', fontSize: 24, color: '#ffffff',
            stroke: '#000000', strokeThickness: 4,
            align: 'center'
        }).setOrigin(0.5).setInteractive({ cursor: "pointer" });
        this.scoreButton = this.add.text(512, 600, 'High Scores', {
            fontFamily: 'Arial', fontSize: 24, color: '#ffffff',
            stroke: '#000000', strokeThickness: 4, 
            align: 'center'
        }).setOrigin(0.5).setInteractive({ cursor: "pointer" });
        this.tutorialButton = this.add.text(512, 660, 'Tutorial', {
            fontFamily: 'Arial', fontSize: 24, color: '#ffffff',
            stroke: '#000000', strokeThickness: 4, 
            align: 'center'
        }).setOrigin(0.5).setInteractive({ cursor: "pointer" });


        if (hasGameState()) {
            this.continueButton = this.add.text(512, 480, 'Continue', {
                fontFamily: 'Arial', fontSize: 24, color: '#ffffff',
                stroke: '#000000', strokeThickness: 4,
                align: 'center'
            }).setOrigin(0.5).setInteractive({ cursor: "pointer" });

            this.continueButton.on('pointerdown', () => {
                this.scene.start('Game');
            });
            this.continueButton.on('pointerover', () => {
                this.continueButton!.setStyle({ fill: '#ff0' });
            });
            this.continueButton.on('pointerout', () => {
                this.continueButton!.setStyle({ fill: '#fff' });
            });
        }

        this.startButton.on('pointerdown', () => {
            clearGameState();
            this.scene.start('Game');
        });

        this.startButton.on('pointerover', () => {
            this.startButton.setStyle({ fill: '#ff0' });
        })

        this.startButton.on('pointerout', () => {
            this.startButton.setStyle({ fill: '#fff' });
        });

        this.tutorialButton.on('pointerdown', () => {
            clearGameState();
            const gameScene = this.scene.get('Game') as Game;
            gameScene.tutorialState = true;
            this.scene.start('Game');
        });

        this.tutorialButton.on('pointerover', () => {
            this.tutorialButton.setStyle({ fill: '#ff0' });
        })
         
        this.tutorialButton.on('pointerout', () => {
            this.tutorialButton.setStyle({ fill: '#fff' });
        });
        this.scoreButton.on('pointerdown', () => {
            this.scene.start('Leaderboard');
        });

        this.scoreButton.on('pointerover', () => {
            this.scoreButton.setStyle({ fill: '#ff0' });
        });
        this.scoreButton.on('pointerout', () => {
            this.scoreButton.setStyle({ fill: '#fff' });
        });


    }
}
