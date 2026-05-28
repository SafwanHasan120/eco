import { Building } from '../objects/Buildings/Building';
import { HUD } from "../UI/HUD";
import {DisasterInfo} from '../objects/DisasterInfo';

type WorldMap = Record<string, Building>;
type BuildingOrderEntry = { x: number; y: number; type: string };
export type MapBuildingData = {
    x: number;
    y: number;
    type: string;
    sustainability: number;
    electricityUsage: number;
    electricityGenerator: number;
    makeMoney: number;
};
export class BuildingSystem{
    public stored_energy: number = 0;
    public max_storage: number = 0;
    public total_production: number = 0;
    public total_usage: number = 0;
    private worldMap: WorldMap = {};
    private buildingOrder: BuildingOrderEntry[] = [];
    public money: number = 1000;
    public resCount: number = 0;
    public comCount: number = 0;
    public indCount: number = 0;
    public coalCount: number = 0;
    public windCount: number = 0;
    public parkCount: number = 0;
    public sustainability: number = 0;
    public happiness: number = 0;
    public population: number = 0;
    public debtTimer: number = 0;
    public gameTimer: number = 0;
    public scene: Phaser.Scene;
    public pollution: number = 0;
    private hud!: HUD;

    //public buildings: Building[];
    
    constructor(scene: Phaser.Scene, hud: HUD){{
            this.scene = scene;
            this.hud = hud;
        };
    }


    private getCoordKey(x: number, y: number): string {
        return `${x},${y}`;
    }

    addBuilding(x: number, y: number, building: Building): void {
        const key = this.getCoordKey(x, y);
        if (this.worldMap[key]) {
            console.error("Slot already taken!");
            return;
        }
        this.total_usage += building.stats.electricityUsage;
        this.total_production += building.stats.electricityGenerator;
        this.worldMap[key] = building;
        this.buildingOrder.push({ x, y, type: building.stats.type });
        if(building.stats.type === "industrial") {
            this.indCount++;
            this.pollution +=5;
        } else if(building.stats.type === "residential") {
            this.resCount++;
            this.population += 500;
        } else if(building.stats.type === "commercial") {
            this.comCount++;
        }
        else if(building.stats.type === "coalPlant"){
            this.coalCount++;
            this.pollution +=15;
        }
        else if(building.stats.type === "windTurbine"){
            this.windCount++;
        }
        else if(building.stats.type === "park"){
            this.parkCount++;
        }
            
        const [a, b] = key.split(',').map(Number);
        for (let dx = -1; dx <= 1; dx++) {
            for (let dy = -1; dy <= 1; dy++) {
                if (dx === 0 && dy === 0) continue;
                const neighborKey = this.getCoordKey(a + 68*dx, b + 68*dy);
                const neighbor = this.worldMap[neighborKey];
                if(neighbor){
                    if (building.stats.type!= "industrial" && (neighbor.stats.type == "industrial") || neighbor.stats.type == "coalPlant") {
                        console.log("case one");
                        neighbor.stats.happiness -= 5; 
                        building.stats.happiness -= 5;
                    }
                    if (neighbor.stats.type!= "industrial" && (building.stats.type == "industrial") || building.stats.type == "coalPlant") {
                        console.log("case two");

                        neighbor.stats.happiness -= 5; 
                        building.stats.happiness -= 5;
                    }
                    if (neighbor.stats.type == "park" && ((building.stats.type == "residential") || building.stats.type == "commercial")) {
                        console.log("case three");

                        neighbor.stats.happiness += 5; 
                        building.stats.happiness += 5;
                    }
                    if (building.stats.type== "park" && ((neighbor.stats.type == "residential") || neighbor.stats.type == "commercial")) {
                        console.log("case four");

                        neighbor.stats.happiness += 5; 
                        building.stats.happiness += 5;
                    }
                }
            }
        }

    }

    demolishBuilding(x: number, y: number): void {
        const key = this.getCoordKey(x, y);
        const building = this.worldMap[key];
        if (!building) {
            console.warn(`No building found at ${x}, ${y} to demolish.`);
            return;
        }
        this.total_usage -= building.stats.electricityUsage;
        this.total_production -= building.stats.electricityGenerator;
        if (building.stats.type === "industrial") {
            this.indCount--;
        } else if (building.stats.type === "residential") {
            this.resCount--;
            if (this.resCount == 0) this.population = 0;
        } else if (building.stats.type === "commercial") {
            this.comCount--;
        }

        building.disableInteractive();
        building.setDepth(1000);

        delete this.worldMap[key];
        const orderIdx = this.buildingOrder.findIndex(b => b.x === x && b.y === y);
        if (orderIdx !== -1) this.buildingOrder.splice(orderIdx, 1);

        this.scene.tweens.add({
            targets: building,
            alpha: 0,
            scale: 0.2,
            angle: 20,
            duration: 500,
            ease: 'Power2',
            onComplete: () => {
                building.destroy();
            }
        });
    }

    getSaveData(): BuildingOrderEntry[] {
        return this.buildingOrder.map(b => ({ ...b }));
    }

    // Public, read-only snapshot of every placed building for the map popup.
    // Pulls live per-building stats (which can drift from base values at runtime).
    getMapData(): MapBuildingData[] {
        const data: MapBuildingData[] = [];
        for (const [key, building] of Object.entries(this.worldMap)) {
            if (!building) continue;
            const [x, y] = key.split(',').map(Number);
            data.push({
                x,
                y,
                type: building.stats.type,
                sustainability: building.stats.sustainability,
                electricityUsage: building.stats.electricityUsage,
                electricityGenerator: building.stats.electricityGenerator,
                makeMoney: building.makeMoney(
                    this.sustainability,
                    this.happiness,
                    this.population,
                    this.comCount,
                    this.total_production >= -1 * this.total_usage
                ),
            });
        }
        return data;
    }

    getBuilding(x: number, y: number): Building {
        if (this.worldMap[this.getCoordKey(x, y)] != undefined){
            return this.worldMap[this.getCoordKey(x, y)];
        }
        else{
            return this.worldMap[this.getCoordKey(x, y)];
        }
    }
    update(frameRate: number){
        if (Object.keys(this.worldMap).length === 0) return;
        var tempSustainability = 0;
        var tempHappiness = 0;
        var tempMoney = 0;
        for (const [location, building] of Object.entries(this.worldMap)){
            if (building){
                tempHappiness += building.stats.happiness;
                tempSustainability += building.stats.sustainability;
                tempMoney += building.makeMoney(this.sustainability, this.happiness, this.population, this.comCount, this.total_production >= -1 * this.total_usage);
            }
        }
        this.money+= tempMoney/frameRate;
        this.money += this.population/(100*frameRate);
        if (this.total_production > -1 * this.total_usage){
            this.money+=((this.total_production + this.total_usage))/frameRate;
        }
        else{
            this.money+=((this.total_production + this.total_usage)*4)/frameRate;
        }
        
        this.happiness = tempHappiness/Object.entries(this.worldMap).length;
        this.sustainability = tempSustainability/Object.entries(this.worldMap).length;
        this.sustainability -= this.pollution;
        if(this.money < 0){
            this.money -= 0.2;
            this.debtTimer += 1/frameRate;
            if(this.debtTimer > 10){
                this.scene.events.emit('DEBT_LIMIT_REACHED');
            }
        }
        else{
            this.debtTimer = 0;
        }
    //sets growth rate based on sustainability and happiness, limits excessive negative growth rates    
    var r = (this.happiness * 2)/200; 
    //console.log(r);
    if (r < 0){
        r *= 0.2;
    }
    if (this.resCount > 0) {
        const k = 2; 
        const saturation = this.population / (this.resCount * 1000);
        const growth = r * 200 * (1 - Math.pow(saturation, k));        
        this.population += growth / frameRate;
        if(this.population < 0){
            this.population = 0;
        }
        }
    }
    handleDisaster(){
        console.log("Disaster event triggered!");
        
        const keys = Object.keys(this.worldMap);
        if (keys.length === 0) return;
        const factor = ((-1 * (this.sustainability - 30)) * 1.33333 + 10)/100;

        const minFactor = Math.max(factor - .1, .05);
        const maxFactor = Math.min(factor + .1, .6);
        console.log(`Disaster factor: ${factor.toFixed(2)}, Min factor: ${minFactor.toFixed(2)}, Max factor: ${maxFactor.toFixed(2)}`);
        const min = Math.min(Math.ceil(keys.length * minFactor), .6 * keys.length);
        const max = Math.max(Math.ceil(keys.length * maxFactor), .05 * keys.length);
        let count = Phaser.Math.Between(min, max);
        if(count < 1 && keys.length > 0){
            count = 1;
        }
        let disaster: string = "'";
        if(count / keys.length > 0.5){
            disaster = "hurricane";
            this.scene.sound.play('hurricane', { volume: 0.4});
            this.playHurricaneAnimation();
        } else if(count / keys.length > 0.3){
            disaster = "earthquake";
            this.scene.sound.play('earthquake', { volume: 0.4});
            this.playEarthquakeAnimation();
        } else{
            disaster = "flood";
            this.scene.sound.play('flood', { volume: 0.4});
            this.playFloodAnimation();
        }


        const availableKeys = [...keys];

        if(count > keys.length){
            count = keys.length;
        }
        for (let i = 0; i < count; i++) {
            if (availableKeys.length === 0) break;

            const index = Phaser.Math.Between(0, availableKeys.length - 1);
            const key = availableKeys[index];

            availableKeys.splice(index, 1);

            const [x, y] = key.split(',').map(Number);

            this.demolishBuilding(x, y);
        }
        

        let data: DisasterInfo = {
            disaster: disaster,
            destroyed: count,
            loss: 10000,
        };
        this.hud.popups.show(data, "disaster");

    }

    private playHurricaneAnimation() {
        // Create swirling graphics for hurricane effect
        const graphics = this.scene.add.graphics();
        graphics.fillStyle(0x87CEEB, 0.6);

        // Create multiple swirling circles
        for (let i = 0; i < 10; i++) {
            const x = Phaser.Math.Between(100, 924);
            const y = Phaser.Math.Between(100, 668);
            const radius = Phaser.Math.Between(5, 15);

            graphics.fillCircle(x, y, radius);

            // Animate the circles
            this.scene.tweens.add({
                targets: graphics,
                alpha: 0,
                duration: 3000,
                ease: 'Power2',
                onComplete: () => graphics.destroy()
            });
        }

        // Screen shake effect
        this.scene.cameras.main.shake(3000, 0.01);
    }

    private playEarthquakeAnimation() {
        // Screen shake effect
        this.scene.cameras.main.shake(2000, 0.02);

        // Create dust graphics falling
        for (let i = 0; i < 20; i++) {
            const graphics = this.scene.add.graphics();
            graphics.fillStyle(0x8B4513, 0.5);
            const x = Phaser.Math.Between(0, 1024);
            const size = Phaser.Math.Between(2, 8);
            graphics.fillRect(x, 0, size, size);

            // Animate falling
            this.scene.tweens.add({
                targets: graphics,
                y: 768,
                alpha: 0,
                duration: 2000,
                ease: 'Linear',
                onComplete: () => graphics.destroy()
            });
        }
    }

    private playFloodAnimation() {
        // Create water graphics rising from bottom
        for (let i = 0; i < 15; i++) {
            const graphics = this.scene.add.graphics();
            graphics.fillStyle(0x00CED1, 0.7);
            const x = Phaser.Math.Between(0, 1024);
            const size = Phaser.Math.Between(3, 10);
            graphics.fillCircle(x, 768, size);

            // Animate rising
            this.scene.tweens.add({
                targets: graphics,
                y: 0,
                alpha: 0,
                duration: 2500,
                ease: 'Power2',
                onComplete: () => graphics.destroy()
            });
        }

        // Gentle camera shake
        this.scene.cameras.main.shake(2500, 0.005);
    }
    spendMoney(price: number): number{
        this.money -= price;
        return this.money;
    }
}