import { Scene } from 'phaser';
import { Building } from '../objects/Buildings/Building';
import { BuildingInfo } from '../objects/BuildingInfo';
import { HUD } from '../UI/HUD';
import { BuildingSystem } from '../systems/BuildingSystem';
import { StatPanel } from '../UI/StatPanel';
import { createResidentialBuilding } from '../objects/BuildingInfo';
import { createIndustrialBuilding } from '../objects/BuildingInfo';
import { createCommercialBuilding } from '../objects/BuildingInfo';
import { createCoalPlant } from '../objects/BuildingInfo';
import { createWindTurbine } from '../objects/BuildingInfo';
import { createPark } from '../objects/BuildingInfo';
import { events } from '../../events';
import { saveGameState, loadGameState, ActiveGameSave } from '../utils/gameStateStorage';

const BUILDING_FACTORIES: Record<string, (iden: string) => BuildingInfo> = {
    residential: createResidentialBuilding,
    industrial: createIndustrialBuilding,
    commercial: createCommercialBuilding,
    coalPlant: createCoalPlant,
    windTurbine: createWindTurbine,
    park: createPark,
};

const building_spacing: number = 68;
export class Game extends Scene
{
    camera: Phaser.Cameras.Scene2D.Camera;
    background: Phaser.GameObjects.Image;
    msg_text : Phaser.GameObjects.Text;
    all_buildings: BuildingSystem;
    stats!: StatPanel;
    buildinginfo: BuildingInfo;
    gameTimer: number = 0;
    money: number = 0;
    private next_disaster_time: number = 0; 
    private hud!: HUD;
    public tutorialState: boolean = false;

    private tutorialText: string[] = ["Welcome to our click through tutorial! Hit next to continue", "You can select different types of buildings to place!", 
        "Hit 2 on your keyboard to select an industrial building, which produces energy but makes your citizens unhappy.",
        "Now, right click anywhere on the screen to place the building!", 
        "Now place a coal plant by hitting 4 and placing it. Coal plants produce a lot of energy but are very bad for the environment and happiness.",
        "Notice how your money is now going up. This is because you now have energy production",
        "Lets get some people into this city. Place a residential building (Hit 1 on your keyboard).",
        "Congrats! You now have people living in your city, but your sustainability low is pretty low. Try placing some wind turbines (5 on your keyboard) until you have a positive value.",
        "Now that you have some energy production and people, try placing some commercial buildings (3 on your keyboard) to make more money and increase happiness!",
        "Now, you have to survive for 10 minutes without going bankrupt. Make sure to keep your people happy and your city sustainable!"
    ]
    private tutorialIndex: number = 0;
    private pendingLoad: ActiveGameSave | null = null;
    private lastSaveAt: number = 0;

    constructor ()
    {
        super('Game');
    }
    init(){
        this.hud = new HUD(this);
        this.all_buildings = new BuildingSystem(this, this.hud);
        this.gameTimer = 0;
        this.lastSaveAt = 0;
        this.pendingLoad = loadGameState();
        if (this.pendingLoad) {
            this.gameTimer = this.pendingLoad.gameTimer;
            this.tutorialState = this.pendingLoad.tutorialState;
            this.tutorialIndex = this.pendingLoad.tutorialIndex;
            this.lastSaveAt = this.pendingLoad.gameTimer;
        }
    }

    preload(){
        this.load.image('bg', 'assets/background.png');
        this.load.image('residential', 'assets/residential.png');
        this.load.image('industrial', 'assets/industrial.png');
        this.load.image('commercial', 'assets/commercial.png');
        this.load.image('coal', 'assets/coal.png');
        this.load.image('wind', 'assets/wind.png');
        this.load.image('park', 'assets/park.png');
        this.load.audio('bgm', 'assets/audio/background_music.mp3');
        this.load.audio('build', 'assets/audio/building_build.mp3');
        this.load.audio('destroy', 'assets/audio/building_destroy.mp3');
        this.load.audio('switch', 'assets/audio/switch.mp3');
        this.load.audio('hurricane', 'assets/audio/hurricane.mp3');
        this.load.audio('earthquake', 'assets/audio/earthquake.mp3');
        this.load.audio('flood', 'assets/audio/flood.mp3');
    }

    private saveNow(): void {
        saveGameState({
            version: 1,
            gameTimer: this.gameTimer,
            money: this.all_buildings.money,
            pollution: this.all_buildings.pollution,
            debtTimer: this.all_buildings.debtTimer,
            tutorialState: this.tutorialState,
            tutorialIndex: this.tutorialIndex,
            buildings: this.all_buildings.getSaveData(),
        });
    }

    private restorePendingLoad(): void {
        if (!this.pendingLoad) return;
        const save = this.pendingLoad;
        for (const entry of save.buildings) {
            const factory = BUILDING_FACTORIES[entry.type];
            if (!factory) {
                console.warn(`Unknown building type in save: ${entry.type}`);
                continue;
            }
            const info = factory(entry.type);
            const building = new Building(this, entry.x, entry.y, info, this.hud);
            this.all_buildings.addBuilding(entry.x, entry.y, building);
            this.add.existing(building);
        }
        this.all_buildings.money = save.money;
        this.all_buildings.pollution = save.pollution;
        this.all_buildings.debtTimer = save.debtTimer;
        this.money = save.money;
        this.pendingLoad = null;
    }

    create (){ 
        this.sound.play('bgm', {
            loop: true,
            volume: 0.1
        });
        this.add.image(0, 0, 'bg').setOrigin(0, 0);
        this.events.on('demolishBuilding', (x: number, y: number) => {
            this.handleBuildingDemolish(x, y);
        }, this);
    
        const originalEmit = events.emit;
        events.emit = function (event: string, ...args: any[]) {
            //console.log('[EMIT]', event, args);
            return originalEmit.call(this, event, ...args);
        };
        this.events.on('DEBT_LIMIT_REACHED', this.handleGameOver, this);
        if(this.tutorialState){
            //console.log("Tutorial Started");
        }
        //console.log("Scene Create Started");
        this.input.mouse?.disableContextMenu();
        this.camera = this.cameras.main;
        this.camera.setBackgroundColor(0x00ff00);

        //this.background = this.add.image(512, 384, 'background');
        //this.background.setAlpha(0.5);

        //const bigBuilding = new Building(this, 200, 200, this.default_building);
        //this.add.existing(bigBuilding);
        //bigBuilding.setDepth(1);
        

        this.stats = new StatPanel(this, [
            "Energy: 0 / 0",
            "Production: 0",
            "Usage: 0",
            "Net: 0", 
            "Net: 0", 
            "Net: 0", 
            "Type Selected: None",
            "fps : 0"
        ]);

        this.restorePendingLoad();

        // Wire the HUD map icon to this scene's building system.
        this.hud.setMapTarget(this.all_buildings);

        if(this.tutorialState){
            this.hud.popups.show(this.tutorialText[this.tutorialIndex], "tutorial");

           }

        events.on('TUTORIAL_NEXT', this.handleTutorialNext, this);







        this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
            if(pointer.leftButtonDown()) {
                return
            }
            const snappedX = Math.floor(pointer.x/building_spacing) * building_spacing;
            const snappedY = Math.floor(pointer.y/building_spacing) * building_spacing;
            if (this.all_buildings.getBuilding(snappedX, snappedY) != undefined){
                //console.log("Building already exists at this location");
                return;
            }
            
            this.all_buildings.addBuilding(snappedX, snappedY, new Building(this, snappedX, snappedY, this.buildinginfo, this.hud));
            this.add.existing(this.all_buildings.getBuilding(snappedX, snappedY));
            this.sound.play('build', { volume: 0.4});
            this.all_buildings.spendMoney(this.all_buildings.getBuilding(snappedX, snappedY).stats.cost)
            this.saveNow();
        })
        
        this.input.keyboard?.on('keydown', (event: KeyboardEvent) => {
            if (event.repeat) return;
            if (event.key === '1') {
                this.sound.play('switch', { volume: 2 });
                this.buildinginfo = createResidentialBuilding("residential");
                
            } else if (event.key === '2') {
                this.sound.play('switch', { volume: 2 });
                this.buildinginfo = createIndustrialBuilding("industrial");

            } else if (event.key === '3') {
                this.sound.play('switch', { volume: 2 });
                this.buildinginfo = createCommercialBuilding("commercial");
            }
            else if (event.key === '4') {
                this.sound.play('switch', { volume: 2 });
                this.buildinginfo = createCoalPlant("coal");
            }
            else if (event.key === '5') {
                this.sound.play('switch', { volume: 2 });
                this.buildinginfo = createWindTurbine("wind");
            }
            else if (event.key === '6') {
                this.sound.play('switch', { volume: 2 });
                this.buildinginfo = createPark("Park");
            }
        });
    }

    handleTutorialNext() {
        if (!this.tutorialState) return;
        if(this.tutorialIndex >= this.tutorialText.length - 1) {
            this.tutorialState = false;
            return;
        }
        this.tutorialIndex++;
        this.hud.popups.show(this.tutorialText[this.tutorialIndex], "tutorial", this.tutorialIndex);
    }
    update() {
        // Prepare the new strings based on the EnergySystem state
       if (this.tutorialState){
        this.next_disaster_time = this.gameTimer + 30;
       }
        this.tutorialMove();
        this.gameTimer += 1/this.game.loop.actualFps;
        this.all_buildings.update(this.game.loop.actualFps);
        var lastMoney = this.money;
        this.money = this.all_buildings.money;
        const stats2 = [
            `Money: ${(Math.floor(this.money))}`,
            `Production: ${this.all_buildings.total_production + this.all_buildings.total_usage}`,
            `Population: ${this.all_buildings.population.toFixed(0)}`,
            `Net: ${Math.floor(this.game.loop.actualFps*(this.money - lastMoney))}`, 
            `sustainability: ${Number.isNaN(this.all_buildings.sustainability) ? 0 : Math.floor(this.all_buildings.sustainability ?? 0)}`,   
            `Happiness: ${Number.isNaN(this.all_buildings.happiness) ? 0 : Math.floor(this.all_buildings.happiness ?? 0)}`,   
            `Type Selected: ${this.buildinginfo ? this.buildinginfo.type : "None"}`,
            `FPS: ${Math.floor(this.game.loop.actualFps)}`,
        ];
    
        // Update the UI panel
        this.stats.updateStats(stats2);
        
        if(this.gameTimer > this.next_disaster_time){
            this.next_disaster_time += Math.random() * 10 + 30;
            events.once('DISASTER_EVENT', this.all_buildings.handleDisaster, this.all_buildings);
            events.emit('DISASTER_EVENT');
        }
        /*
       this.input.keyboard?.on('keydown', (event: KeyboardEvent) => {
            if (event.key === 'd' && this.next_disaster_time < this.gameTimer) {
                this.next_disaster_time = this.gameTimer + 2;
                events.once('DISASTER_EVENT', this.all_buildings.handleDisaster, this.all_buildings);
                events.emit('DISASTER_EVENT');
            }
       });
         */
        if(this.gameTimer > 200){
            this.sound.stopAll();
            this.scene.start('Win', {sustainability: this.all_buildings.sustainability, happiness: this.all_buildings.happiness, population: this.all_buildings.population});
        }
        if (this.gameTimer - this.lastSaveAt >= 2) {
            this.saveNow();
            this.lastSaveAt = this.gameTimer;
        }
    }
    handleGameOver(){
        this.scene.start('GameOver');
        this.sound.stopAll();
    }

    handleBuildingDemolish (x: number, y: number){
        this.all_buildings.demolishBuilding(x, y);
        this.sound.play('destroy', { volume: 0.4});
        this.saveNow();
    }
    tutorialMove(){
        if(this.tutorialIndex == 0) {
            //console.log("Tutorial Move 0");  
            events.emit(this.tutorialIndex.toString());
            
        }
        if(this.tutorialIndex == 1) {
            events.emit(this.tutorialIndex.toString());
            //console.log(this.tutorialIndex.toString());  
            
        }
        if(this.tutorialIndex == 2) {
            if(this.buildinginfo && this.buildinginfo.type == "industrial") {
                events.emit(this.tutorialIndex.toString());
                //console.log(this.tutorialIndex.toString());  
            }
            
            
        }
        if(this.tutorialIndex == 3) {
            if(this.all_buildings.indCount > 0) {
                events.emit(this.tutorialIndex.toString());
                
            }            
        }
        if(this.tutorialIndex == 4) {
            if(this.buildinginfo && this.all_buildings.coalCount > 0) {
                events.emit(this.tutorialIndex.toString());
                
            }
            
        }
        if(this.tutorialIndex == 5) {
            if(this.all_buildings.money > 0) {
                events.emit(this.tutorialIndex.toString());
                
            }
            
        }
        if(this.tutorialIndex == 6) {
            if(this.all_buildings.resCount > 0) {
                events.emit(this.tutorialIndex.toString());
                
            }
            
        }
        if(this.tutorialIndex == 7) {
            if(this.all_buildings.sustainability > 0) {
                events.emit(this.tutorialIndex.toString());
                
            }
            
        }
        if(this.tutorialIndex == 8 && this.all_buildings.comCount > 0) {
            events.emit(this.tutorialIndex.toString());
            
        }
        if(this.tutorialIndex == 9) {
            events.emit(this.tutorialIndex.toString());

        }
        
    }

}

