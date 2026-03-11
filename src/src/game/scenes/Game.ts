import { Scene } from 'phaser';
import { Building } from '../objects/Building';
import { BuildingInfo } from '../objects/BuildingInfo';
import { HUD } from '../UI/HUD';
const building_spacing: number = 68;
export class Game extends Scene
{
    

    camera: Phaser.Cameras.Scene2D.Camera;
    background: Phaser.GameObjects.Image;
    all_buildings: Building[] = [];
    default_building: BuildingInfo = 
            {
                id: "bld_power_01",
                name: "Solar Array",
                //texture: "textures/buildings/solar_panel.png",
                texture: "0x6699ff",
                width: 68,
                height: 68,
                cost: 1500,
                electricityGenerator: 55,
                electricityUsage: -50, // Negative usage often indicates production
                description: "A high-efficiency photovoltaic array that converts sunlight into clean energy."
            };
    private hud!: HUD;

    constructor ()
    {
        
        super('Game');
        
    }

    create ()
    {
        this.input.mouse?.disableContextMenu();
        this.camera = this.cameras.main;
        this.camera.setBackgroundColor(0x00ff00);

        this.background = this.add.image(512, 384, 'background');
        this.background.setAlpha(0.5);

        //const bigBuilding = new Building(this, 200, 200, this.default_building);
        //this.add.existing(bigBuilding);
        //bigBuilding.setDepth(1);
        this.hud = new HUD(this);
        this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
            if(pointer.leftButtonDown()) {
                return
            }
            const snappedX = Math.floor(pointer.x/building_spacing) * building_spacing;
            const snappedY = Math.floor(pointer.y/building_spacing) * building_spacing;
            this.all_buildings.push(new Building(this, snappedX, snappedY, this.default_building, this.hud));
            this.add.existing(this.all_buildings[this.all_buildings.length-1]);
        })
    }
}
