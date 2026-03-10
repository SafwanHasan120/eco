import { Building } from '../objects/Building';
export class EnergySystem{
    public stored_energy: number = 0;
    public max_storage: number = 0;
    public total_production: number = 0;
    public total_usage: number = 0;
    constructor(Buildings: Building[]){
        Buildings.forEach((Building) => {
            this.total_usage += Building.stats.electricityUsage;
            this.total_production += Building.stats.electricityGenerator;
            if(Building.stats.storage != undefined)
                this.max_storage += Building.stats.storage;
        });
    }
}