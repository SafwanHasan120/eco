import Phaser from "phaser";

export class InfoPopup extends Phaser.GameObjects.Container{
    constructor(scene : Phaser.Scene, data : any){
        super(scene, scene.scale.width / 2, scene.scale.height / 2);
        const bg = scene.add.rectangle(0, 0, 300, 200, 0x000000).setOrigin(0.5);
        const text = scene.add.text(0, 0, "popup");
        this.add([bg, text]);
        this.setScrollFactor(0);
        scene.add.existing(this);
    
    }
    
}