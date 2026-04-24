import Phaser from "phaser";
import { events } from "../../events";


export class InfoPopup extends Phaser.GameObjects.Container{

    private isNext:boolean = false;
    private tutorialIndex: number = 0;

    constructor(scene : Phaser.Scene, data : any, type: string, tutorialIndex?: number){
        super(scene, scene.scale.width / 2, scene.scale.height / 2);
        

        //console.log("Tutorial Index in InfoPopup: " + this.tutorialIndex);
        //console.log(tutorialIndex);
        if(type === "disaster"){
            const bg = scene.add.rectangle(330, -360, 320, 150, 0x536878).setOrigin(0.5, 0);
            const disaster = scene.add.text(180, -330, "Disaster: " + (data.disaster || "No data")).setAlign('left');
            const destroyed = scene.add.text(180, -290, "Destroyed Buildings: " + (data.destroyed || "No data")).setAlign('left');
            const loss = scene.add.text(180, -250, "Estimated Loss: $" + (data.loss || "No data")).setAlign('left');
            const close = scene.add.text(470, -344, "X").setOrigin(0.5).setInteractive({ cursor: "pointer" });
            close.setStyle({
                fontFamily: 'Arial Black',
                fontSize: 20,
                color: '#ff0000'
            });

            close.on('pointerdown', () => {
                this.destroy();
            });
            this.add([bg, disaster, destroyed, loss, close]);
            this.setScrollFactor(0);
        }
        else if(type === "tutorial"){
            this.tutorialIndex = tutorialIndex || 0;
            events.on(this.tutorialIndex.toString(), this.handleTutorialNext, this);
            const bg = scene.add.rectangle(250, 0, 400, 200, 0x536878).setOrigin(0.5);
            const text = scene.add.text(70, -80, data).setWordWrapWidth(360).setAlign('left-align').setFontSize(20).setOrigin(0, 0);
            

            this.add([bg, text]);
            this.setScrollFactor(0);
        }
        else{
            //console.log("Data is BuildingInfo");
        const bg = scene.add.rectangle(0, 0, 600, 400, 0x536878).setOrigin(0.5);


        const id = scene.add.text(-280, -160, "ID: " + data.stats.id || "No data").setAlign('left');
        const name = scene.add.text(-280, -120, "Name: " + data.stats.name || "No data").setAlign('left');
        const cost = scene.add.text(-280, -80, "Cost: " + data.stats.cost || "No data").setAlign('left');
        const electricityGenerator = scene.add.text(-280, -40, "Electricity Generator: " + data.stats.electricityGenerator || "No data").setAlign('left');
        const electricityUsage = scene.add.text(-280, 0, "Electricity Usage: " + data.stats.electricityUsage || "No data").setAlign('left');
        const description = scene.add.text(-280, 40, "Description: " + data.stats.description || "No data").setWordWrapWidth(560).setAlign('left');
  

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

        this.add([bg, id, name, cost, electricityGenerator, electricityUsage, description, close, demolishContainer]);
        this.setScrollFactor(0);
        }
        
        scene.add.existing(this);
    
    }
    handleTutorialNext() {
        //console.log("Next button needed");
        if(this.isNext) return;
        this.isNext = true;
        const next = this.scene.add.text(900, 460, "Next").setOrigin(0.5).setInteractive({ cursor: "pointer" });
            next.setStyle({
                fontFamily: 'Arial Black',
                fontSize: 20,
                color: '#00ff00',
                stroke: '#000000',
                strokeThickness: 4,
                align: 'left'
            });
            next.setDepth(1001);
            next.on('pointerdown', () => {
                events.emit('TUTORIAL_NEXT');
                
                
                this.destroy();
                next.destroy();
                //console.log("Next event");
                
                
            });
                
    }
    
}   