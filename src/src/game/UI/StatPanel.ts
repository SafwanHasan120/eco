import Phaser from 'phaser';

export class StatPanel{
    private container : Phaser.GameObjects.Container;
    private score_text : Phaser.GameObjects.Text;


    constructor(scene: Phaser.Scene){
        this.container = scene.add.container(10, 10);
        this.container.setScrollFactor(0);


        this.score_text = scene.add.text(10, 10, 'Score: 0', {
            fontFamily: 'Arial Black', fontSize: 24, color: '#ffffff',
            stroke: '#000000', strokeThickness: 4,
            align: 'left'
        }).setScrollFactor(0);

        this.container.add(this.score_text);
    }
}