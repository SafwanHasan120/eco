export interface BuildingInfo {
    id: string;
    name: string;
    texture: string;
    width: number;
    height: number;
    cost: number;
    electricityGenerator: number;
    electricityUsage: number;
    //materials: materialOptions;
    description: string;   
    storage?: number;
     
}