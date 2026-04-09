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
            this.container.setDepth(100); // Ensure it is above other game elements
        });
        
        
    }

    public updateStats(newContent: string[]) {
        /*newContent.forEach((text, index) => {
            //if (this.score_texts[index]) {
            console.log(`Updating stat at index ${index}: ${text}`);
            // Update the text of the existing text object
            if (index < this.score_texts.length) {
                this.score_texts[index].setText(text);
            }
            //}
        });
        */
        for(let i = 0; i < newContent.length; i++){
            this.score_texts[i].setText(newContent[i]);
        }
    }
}