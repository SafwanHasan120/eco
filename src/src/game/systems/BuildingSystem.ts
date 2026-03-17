import { Building } from '../objects/Buildings/Building';
export class BuildingSystem{
    public stored_energy: number = 0;
    public max_storage: number = 0;
    public total_production: number = 0;
    public total_usage: number = 0;
    public buildings: Building[];
    constructor(){{
            this.buildings = [];
        };
    }
    public addBuilding(building: Building) {
        this.buildings.push(building);
        this.total_usage += building.stats.electricityUsage;
        this.total_production += building.stats.electricityGenerator;
        
        if (building.stats.storage !== undefined) {
            this.max_storage += building.stats.storage;
        }
    }
}