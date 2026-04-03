import { BuildingInfo } from "../BuildingInfo";
import { HUD } from "../../UI/HUD";

export class Building extends Phaser.GameObjects.Container{
    public stats: BuildingInfo;
    private shape: Phaser.GameObjects.Graphics;
    private startX: number;
    private startY: number;
    private hud!: HUD;

    constructor(scene: Phaser.Scene, x: number, y: number, data: BuildingInfo, hud: HUD) {
        super(scene, x, y);
        this.stats = data;
        this.shape = scene.add.graphics();
        this.hud = hud;

        this.shape.fillStyle(this.stats.texture, 1);

        this.shape.lineStyle(2, 0xffffff, 1);

        this.startX = this.stats.width/2;
        this.startY = this.stats.height/2;

        this.shape.fillRect(0, 0, this.stats.width, this.stats.height); 
        this.shape.strokeRect(0, 0, this.stats.width, this.stats.height);
        this.add(this.shape);
        scene.add.existing(this);
        this.setInteractive(
            new Phaser.Geom.Rectangle(0, 0, this.stats.width, this.stats.height),
            Phaser.Geom.Rectangle.Contains
        );
        this.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
            if(pointer.rightButtonDown()) {
                return;
            }
            hud.popups.show(this.stats);
        });
    }
    makeMoney(sustainability: number, happiness: number) : number{
        if(this.stats.type === "industrial") {
            return 100;
        } else if(this.stats.type === "residential") {
            return (this.stats.sustainability + sustainability)/2;
        } else if(this.stats.type === "commercial") {
            return (this.stats.happiness + happiness)/2;
        }
        return 1;   
    }
}