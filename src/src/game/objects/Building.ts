import { BuildingInfo } from "./BuildingInfo";

export class Building extends Phaser.GameObjects.Container{
    public stats: BuildingInfo;
    private shape: Phaser.GameObjects.Graphics;
    private startX: number;
    private startY: number;
    constructor(scene: Phaser.Scene, x: number, y: number, data: BuildingInfo) {
        super(scene, x, y);
        this.stats = data;
        this.shape = scene.add.graphics();
        //this.shape.drawBuilding(0x6699ff);

        const color = parseInt(this.stats.texture, 16);
        this.shape.fillStyle(color, 1);
        this.shape.lineStyle(2, 0xffffff, 1);

        this.startX = this.stats.width/2;
        this.startY = this.stats.height/2;

        this.shape.fillRect(this.startX * -1, this.startY * -1, this.stats.width, this.stats.height); 
        this.shape.strokeRect(this.startX * -1, this.startY * -1, this.stats.width, this.stats.height);
        this.add(this.shape);
        scene.add.existing(this);
        this.setInteractive(
            new Phaser.Geom.Rectangle(this.startX * -1, this.startY * -1, this.stats.width, this.stats.height),
            Phaser.Geom.Rectangle.Contains
        );
        this.on('pointerdown', () => {
            this.setAlpha(this.alpha * 0.7); 
            this.alpha
        });

    }
}