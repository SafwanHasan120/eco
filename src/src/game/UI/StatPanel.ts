import Phaser from 'phaser';

export class StatPanel{
    private container : Phaser.GameObjects.Container;
    private score_texts : Phaser.GameObjects.Text[] = [];


    constructor(scene: Phaser.Scene, content: string[]){
        this.container = scene.add.container(10, 10);
        this.container.setScrollFactor(0);
        content.forEach((element, index) => {
            const textObj = scene.add.text(10, index * 30, element, {
                fontFamily: 'Arial Black', 
                fontSize: 24, 
                color: '#ffffff',
                stroke: '#000000', 
                strokeThickness: 4,
                align: 'left'
            });

            this.score_texts.push(textObj);
            this.container.add(textObj);
        });
        
    }

    public updateStats(newContent: string[]) {
        newContent.forEach((text, index) => {
            if (this.score_texts[index]) {
                this.score_texts[index].setText(text    );
            }
        });
    }
}