import Phaser from "phaser";

export class InfoPopup extends Phaser.GameObjects.Container{

    constructor(scene : Phaser.Scene, data : any){
        super(scene, scene.scale.width / 2, scene.scale.height / 2);
        const bg = scene.add.rectangle(0, 0, 600, 400, 0x536878).setOrigin(0.5);


        const id = scene.add.text(-280, -160, "ID: " + data.id || "No data").setAlign('left');
        const name = scene.add.text(-280, -120, "Name: " + data.name || "No data").setAlign('left');
        const texture = scene.add.text(-280, -80, "Texture: " + data.texture || "No data").setAlign('left');
        const cost = scene.add.text(-280, -40, "Cost: " + data.cost || "No data").setAlign('left');
        const electricityGenerator = scene.add.text(-280, 0, "Electricity Generator: " + data.electricityGenerator || "No data").setAlign('left');
        const electricityUsage = scene.add.text(-280, 40, "Electricity Usage: " + data.electricityUsage || "No data").setAlign('left');
        const description = scene.add.text(-280, 80, "Description: " + data.description || "No data").setWordWrapWidth(560).setAlign('left');
        const storage = scene.add.text(-280, 120, "Storage: " + (data.storage !== undefined ? data.storage : "No data")).setAlign('left');

        //Close button
        const close = scene.add.text(260, -160, "X").setOrigin(0.5).setInteractive({ cursor: "pointer" });
        close.setStyle({
            fontFamily: 'Arial Black',
            fontSize: 20,
            color: '#ff0000',
            stroke: '#000000',
            strokeThickness: 4,
            align: 'left'
        });

        close.on('pointerdown', () => {
            this.destroy();
        });

        this.add([bg, id, name, texture, cost, electricityGenerator, electricityUsage, description, storage, close]);
        this.setScrollFactor(0);
        scene.add.existing(this);
    
    }
    
}   