import { Scene } from 'phaser';
import { Building } from '../objects/Buildings/Building';
import { BuildingInfo } from '../objects/BuildingInfo';
import { HUD } from '../UI/HUD';
import { BuildingSystem } from '../systems/BuildingSystem';
import { StatPanel } from '../UI/StatPanel';
const building_spacing: number = 68;
export class Game extends Scene
{
    
    buildingtype: string = "residential";
    camera: Phaser.Cameras.Scene2D.Camera;
    background: Phaser.GameObjects.Image;
    msg_text : Phaser.GameObjects.Text;
    all_buildings: BuildingSystem;
    stats!: StatPanel;
    default_building: BuildingInfo = 
            {
                id: "bld_power_01",
                type: "residential",
                name: "Solar Array",
                width: 68,
                height: 68,
                cost: 25,
                electricityGenerator: 55,
                electricityUsage: -50, // Negative usage often indicates production
                description: "A high-efficiency photovoltaic array that converts sunlight into clean energy."
            };
    buildinginfo: BuildingInfo;
    private hud!: HUD;

    constructor ()
    {
        
        super('Game');
        
    }
    init(){
        this.all_buildings = new BuildingSystem();
    }

    create ()
    {
        console.log("Scene Create Started");
        this.input.mouse?.disableContextMenu();
        this.camera = this.cameras.main;
        this.camera.setBackgroundColor(0x00ff00);

        this.background = this.add.image(512, 384, 'background');
        this.background.setAlpha(0.5);

        //const bigBuilding = new Building(this, 200, 200, this.default_building);
        //this.add.existing(bigBuilding);
        //bigBuilding.setDepth(1);
        this.hud = new HUD(this);

        this.stats = new StatPanel(this, [
            "Energy: 0 / 0",
            "Production: 0",
            "Usage: 0",
            "Net: 0", 
            "Net: 0", 
            "Net: 0", 
        ]);
        this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
            if(pointer.leftButtonDown()) {
                return
            }
            const snappedX = Math.floor(pointer.x/building_spacing) * building_spacing;
            const snappedY = Math.floor(pointer.y/building_spacing) * building_spacing;
            this.buildinginfo = this.default_building;
            this.buildinginfo.type = this.buildingtype;
            this.all_buildings.addBuilding(snappedX, snappedY, new Building(this, snappedX, snappedY, this.buildinginfo, this.hud));
            this.add.existing(this.all_buildings.getBuilding(snappedX, snappedY));
            this.all_buildings.spendMoney(this.all_buildings.getBuilding(snappedX, snappedY).stats.cost)
        })
        
        this.input.keyboard?.on('keydown', (event: KeyboardEvent) => {
            if (event.key === '1') {
                this.buildingtype = "residential";
                console.log("Residential Building Selected");
            } else if (event.key === '2') {
                this.buildingtype = "industrial";
                console.log("Industrial Building Selected");
            } else if (event.key === '3') {
                this.buildingtype = "commercial";
                console.log("Commercial Building Selected");
            }
        });

    }

    update() {
        // Prepare the new strings based on the EnergySystem state
        var money = this.all_buildings.incrementMoney(60);
        const stats2 = [
            `Money: ${Math.floor(money)}`,
            `Production: ${this.all_buildings.total_production}`,
            `Usage: ${-1*this.all_buildings.total_usage}`,
            `Net: ${this.all_buildings.total_production + this.all_buildings.total_usage}`, 
            `Sustainability: ${this.all_buildings.sustainability}`, 
            `Happiness: ${this.all_buildings.happiness}`
        ];
    
        // Update the UI panel
        this.stats.updateStats(stats2);
    }

}
