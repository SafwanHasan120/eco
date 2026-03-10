import Phaser from "phaser";

export class InfoPopup extends Phaser.GameObjects.Container{
    constructor(scene : Phaser.Scene, data : any){
        super(scene, scene.scale.width / 2, scene.scale.height / 2);
        const bg = scene.add.rectangle(0, 0, 600, 400, 0x536878).setOrigin(0.5);
        const text = scene.add.text(0, 0, data || "No message provided").setOrigin(0.5);
        const close = scene.add.text(260, -160, "X").setOrigin(0.5).setInteractive({ cursor: "pointer" });
        close.setStyle({
            fontFamily: 'Arial Black',
            fontSize: 20,
            color: '#ff0000',
            stroke: '#000000',
            strokeThickness: 4,
            align: 'center'
        });

        close.on('pointerdown', () => {
            this.destroy();
        });

        this.add([bg, text, close]);
        this.setScrollFactor(0);
        scene.add.existing(this);
    
    }
    
}   