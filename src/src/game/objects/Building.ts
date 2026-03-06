import { BuildingInfo } from "./BuildingInfo";

export class Building extends Phaser.GameObjects.Container{
    public stats: BuildingInfo;
    private shape: Phaser.GameObjects.Graphics;
    constructor(scene: Phaser.Scene, x: number, y: number, data: BuildingInfo) {
        super(scene, x, y);
        this.stats = data;
        this.shape = scene.add.graphics();
        //this.shape.drawBuilding(0x6699ff);

    }
}