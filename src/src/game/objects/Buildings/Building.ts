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

        if(this.stats.type === "industrial") {
            this.shape.fillStyle(0xff0000, 1);
        } else if(this.stats.type === "residential") {
            this.shape.fillStyle(0x9d00ff, 1);
        } else if(this.stats.type === "commercial") {
            this.shape.fillStyle(0xfff000, 1);
        }
        //const color = parseInt(this.stats.texture, 16);
        //this.shape.fillStyle(color, 1);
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
}