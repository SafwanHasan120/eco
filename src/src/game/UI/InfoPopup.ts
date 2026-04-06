import Phaser from "phaser";

export class InfoPopup extends Phaser.GameObjects.Container{

    constructor(scene : Phaser.Scene, data : any){
        super(scene, scene.scale.width / 2, scene.scale.height / 2);
        const bg = scene.add.rectangle(0, 0, 600, 400, 0x536878).setOrigin(0.5);


        const id = scene.add.text(-280, -160, "ID: " + data.stats.id || "No data").setAlign('left');
        const name = scene.add.text(-280, -120, "Name: " + data.stats.name || "No data").setAlign('left');
        const cost = scene.add.text(-280, -80, "Cost: " + data.stats.cost || "No data").setAlign('left');
        const electricityGenerator = scene.add.text(-280, -40, "Electricity Generator: " + data.electricityGenerator || "No data").setAlign('left');
        const electricityUsage = scene.add.text(-280, 0, "Electricity Usage: " + data.electricityUsage || "No data").setAlign('left');
        const description = scene.add.text(-280, 40, "Description: " + data.description || "No data").setWordWrapWidth(560).setAlign('left');
        const storage = scene.add.text(-280, 80, "Storage: " + (data.storage !== undefined ? data.storage : "No data")).setAlign('left');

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

        const demolishContainer = scene.add.container(0, 150);
        const dBtnBg = scene.add.rectangle(0, 0, 200, 50, 0xaa0000).setInteractive({ cursor: 'pointer' });
        const dBtnText = scene.add.text(0, 0, "DEMOLISH BUILDING", { fontSize: '16px', color: '#fff', fontStyle: 'bold' }).setOrigin(0.5);
        
        demolishContainer.add([dBtnBg, dBtnText]);

        dBtnBg.on('pointerover', () => dBtnBg.setFillStyle(0xff0000));
        dBtnBg.on('pointerout', () => dBtnBg.setFillStyle(0xaa0000));

        dBtnBg.on('pointerdown', () => {
            scene.events.emit('demolishBuilding', data.x, data.y); 
            this.destroy(); 
        });

        this.add([bg, id, name, cost, electricityGenerator, electricityUsage, description, storage, close, demolishContainer]);
        this.setScrollFactor(0);
        scene.add.existing(this);
    
    }
    
}   