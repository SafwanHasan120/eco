import { BuildingInfo } from "./BuildingInfo";

export class Building extends Phaser.GameObjects.Container{
    public stats: BuildingInfo;
    private shape: Phaser.GameObjects.Graphics;
    constructor(scene: Phaser.Scene, x: number, y: number, data: BuildingInfo) {
        super(scene, x, y);
        this.stats = data;
        this.shape = scene.add.graphics();
        //this.shape.drawBuilding(0x6699ff);

        const color = 0x6699ff;
        this.shape.fillStyle(color, 1);
        this.shape.lineStyle(2, 0xffffff, 1);


        this.shape.fillRect(-25, -25, 50, 50); 
        this.shape.strokeRect(-25, -25, 50, 50);
        this.add(this.shape);
        scene.add.existing(this);

    }
}