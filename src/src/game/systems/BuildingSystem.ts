import { Building } from '../objects/Buildings/Building';
type WorldMap = Record<string, Building>;
export class BuildingSystem{
    public stored_energy: number = 0;
    public max_storage: number = 0;
    public total_production: number = 0;
    public total_usage: number = 0;
    private worldMap: WorldMap = {};
    public money: number = 0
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
        this.money += (this.total_production + this.total_usage)/frameRate;
        return this.money;
    }
    spendMoney(price: number): number{
        this.money -= price;
        return this.money;
    }
}