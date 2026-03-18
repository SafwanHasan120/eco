import { Building } from '../objects/Buildings/Building';
type WorldMap = Record<string, Building>;
export class BuildingSystem{
    public stored_energy: number = 0;
    public max_storage: number = 0;
    public total_production: number = 0;
    public total_usage: number = 0;
    private worldMap: WorldMap = {};
    public money: number = 0;
    public resCount: number = 0;
    public comCount: number = 0;
    public indCount: number = 0;
    public sustainability: number = 0;
    public happiness: number = 0;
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
        } else if(building.stats.type === "commercial") {
            this.comCount++;
        }
    }

    getBuilding(x: number, y: number): Building {
        if (this.worldMap[this.getCoordKey(x, y)] != undefined){
            return this.worldMap[this.getCoordKey(x, y)];
        }
        else{
            return this.worldMap[this.getCoordKey(x, y)];
        }
    }
    incrementMoney(frameRate: number): number{
        var moneyIncrement = (this.total_production + this.total_usage);
        this.happiness = this.resCount + this.comCount/2 - this.indCount;
        this.sustainability = this.resCount - this.comCount/2 - this.indCount;
        moneyIncrement += this.resCount * this.sustainability;
        moneyIncrement += this.comCount * this.happiness;
        moneyIncrement += this.indCount * 5;
        this.money += moneyIncrement/frameRate;
        return this.money;
    }
    spendMoney(price: number): number{
        this.money -= price;
        return this.money;
    }
}