import { Scene } from 'phaser';
import { Building } from '../objects/Building';
import { BuildingInfo } from '../objects/BuildingInfo';
import { HUD } from '../UI/HUD';
import { EnergySystem } from '../systems/EnergySystem';
import { StatPanel } from '../UI/StatPanel';
const building_spacing: number = 68;
export class Game extends Scene
{
    

    camera: Phaser.Cameras.Scene2D.Camera;
    background: Phaser.GameObjects.Image;
    msg_text : Phaser.GameObjects.Text;
    all_buildings: EnergySystem;
    stats!: StatPanel;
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
    init(){
        this.all_buildings = new EnergySystem();
    }

    create ()
    {
        console.log("Scene Create Started");
        this.camera = this.cameras.main;
        this.camera.setBackgroundColor(0x00ff00);

        this.background = this.add.image(512, 384, 'background');
        this.background.setAlpha(0.5);

        //const bigBuilding = new Building(this, 200, 200, this.default_building);
        //this.add.existing(bigBuilding);
        //bigBuilding.setDepth(1);
        this.hud = new HUD(this);
        this.msg_text = this.add.text(512, 384, 'Game Scene', )

        this.stats = new StatPanel(this, [
            "Energy: 0 / 0",
            "Production: 0",
            "Usage: 0",
            "Net: 0"
        ]);

        this.msg_text.setInteractive({ cursor: "pointer"})

        this.msg_text.on('pointerdown', () => {

            this.hud.popups.show("Test HUD Popup");
        })


        this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
            const snappedX = Math.floor(pointer.x/building_spacing) * building_spacing;
            const snappedY = Math.floor(pointer.y/building_spacing) * building_spacing;
            this.all_buildings.addBuilding(new Building(this, snappedX, snappedY, this.default_building));
            this.add.existing(this.all_buildings.buildings[this.all_buildings.buildings.length-1]);
        })

    }

    update() {
        // Prepare the new strings based on the EnergySystem state
        const stats2 = [
            `Energy: ${this.all_buildings.stored_energy} / ${this.all_buildings.max_storage}`,
            `Production: ${this.all_buildings.total_production}`,
            `Usage: ${this.all_buildings.total_usage}`,
            `Net: ${this.all_buildings.total_production - this.all_buildings.total_usage}`
        ];
    
        // Update the UI panel
        this.stats.updateStats(stats2);
    }

}
