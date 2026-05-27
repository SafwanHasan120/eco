import { BuildingInfo } from "../BuildingInfo";
import { HUD } from "../../UI/HUD";

export class Building extends Phaser.GameObjects.Container{
    public stats: BuildingInfo;
    private image: Phaser.GameObjects.Image;
    private hud: HUD;

    constructor(scene: Phaser.Scene, x: number, y: number, data: BuildingInfo, hud: HUD) {
        super(scene, x, y);
        this.stats = data;
        this.hud = hud;

        const hitArea = scene.add.rectangle(6, 4, 56, 56, 0x000000, 0).setOrigin(0).setInteractive({ cursor: 'pointer' });
        this.image = scene.add.image(6, 4, this.stats.texture).setOrigin(0).setDisplaySize(56, 56);


        this.add([hitArea, this.image]);
        this.setSize(56, 56);
        scene.add.existing(this);

        hitArea.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
            if (pointer.rightButtonDown()) {
                return;
            }
            this.hud.popups.show(this, 'building');
        });
    }
    makeMoney(sustainability: number, happiness: number, population: number, comCount: number, hasEnergy: boolean) : number{
        if(this.stats.type === "industrial") {
            if(hasEnergy) return 200;
            return 0;
        } else if(this.stats.type === "residential") {
            return (this.stats.sustainability + sustainability)/4;
        } 
        else if(this.stats.type === "commercial") {
            if(comCount != 0 && hasEnergy){
                let ratio = population / comCount;
                let saturationPoint = 500; 
                let saturationMultiplier = 1 + Math.min(1, ratio / saturationPoint);
                let baseMoney = (this.stats.happiness + happiness) / 4;
                return baseMoney * saturationMultiplier;
            }
            return 0
        }
        return 1;   
    }
}