import { Building } from '../objects/Buildings/Building';
type WorldMap = Record<string, Building>;
export class BuildingSystem{
    public stored_energy: number = 0;
    public max_storage: number = 0;
    public total_production: number = 0;
    public total_usage: number = 0;
    private worldMap: WorldMap = {};
    public money: number = 1000;
    public resCount: number = 0;
    public comCount: number = 0;
    public indCount: number = 0;
    public sustainability: number = 0;
    public happiness: number = 0;
    public population: number = 0;
    //public buildings: Building[];
    
    constructor(){{
            //this.buildings = [];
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
        if(building.stats.type === "industrial") {
            this.indCount++;
        } else if(building.stats.type === "residential") {
            this.resCount++;
            this.population += 500;
        } else if(building.stats.type === "commercial") {
            this.comCount++;
        }
        const [a, b] = key.split(',').map(Number);
        for (let dx = -1; dx <= 1; dx++) {
            for (let dy = -1; dy <= 1; dy++) {
                if (dx === 0 && dy === 0) continue;
                const neighborKey = this.getCoordKey(a + 68*dx, b + 68*dy);
                const neighbor = this.worldMap[neighborKey];
                if(neighbor){
                    if (neighbor.stats.type == "industrial") {
                        neighbor.stats.happiness -= 1; 
                        building.stats.happiness -=0.5;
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
            this.population -= 500; 
        } else if (building.stats.type === "commercial") {
            this.comCount--;
        }
        building.destroy();

        delete this.worldMap[key];

        console.log(`Building at ${x}, ${y} has been removed.`);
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
        var tempSustainability = 0;
        var tempHappiness = 0;
        var tempMoney = 0;
        for (const [location, building] of Object.entries(this.worldMap)){
            console.log(Object.values(building.stats));
            if (building){
                tempHappiness += building.stats.happiness;
                tempSustainability += building.stats.sustainability;
                tempMoney += building.makeMoney();
            }
        }
        this.money+= tempMoney/frameRate;
        this.money+=(this.total_production + this.total_usage)/frameRate;
        this.happiness = tempHappiness/Object.entries(this.worldMap).length;
        this.sustainability = tempSustainability/Object.entries(this.worldMap).length;
        if(this.money < 0){
            this.money -= 1;
        }
    const r = 0.5; 
    if (this.resCount > 0) {
        const growth = r * this.population * (1 - this.population / (this.resCount * 1000)); 
        this.population += growth / frameRate;
    }
    }
    spendMoney(price: number): number{
        this.money -= price;
        return this.money;
    }
}