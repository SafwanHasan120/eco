export interface BuildingInfo {
    id: string;
    type: string; // e.g., "residential", "industrial", "commercial"
    name: string;
    width: number;
    height: number;
    cost: number;
    profitPerSecond?: number;
    electricityGenerator: number;
    electricityUsage: number;
    //materials: materialOptions;
    description: string;   
    storage?: number;
}