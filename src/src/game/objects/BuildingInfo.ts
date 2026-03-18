export interface BuildingInfo {
    id: string;
    type: string; // e.g., "residential", "industrial", "commercial"
    name: string;
    width: number;
    height: number;
    cost: number;
    electricityGenerator: number;
    electricityUsage: number;
    //materials: materialOptions;
    description: string;   
    storage?: number;
    texture: number; 
}
export function createResidentialBuilding(iden: string,
    overrides: Partial<BuildingInfo> = {}
): BuildingInfo {
    return {
        id : iden,
        type: "residential",
        name: "Residential Building",
        width: 68,
        height: 68,
        cost: 25,
        electricityGenerator: 0,
        electricityUsage: -20, 
        description: "A residential building where people live and be happy.",
        texture: 0x9d00ff 
    };
}

export function createIndustrialBuilding(iden: string,
    overrides: Partial<BuildingInfo> = {}
): BuildingInfo {
    return {
        id : iden,
        type: "industrial",
        name: "Industrial Building",
        width: 68,
        height: 68,
        cost: 50,
        electricityGenerator: 0,
        electricityUsage: -50,
        description: "An industrial building where goods are produced and processed.",
        texture: 0xff0000
    };
}

export function createCommercialBuilding(iden: string,
    overrides: Partial<BuildingInfo> = {}
): BuildingInfo { 
    return {
        id : iden,
        type: "commercial",
        name: "Commercial Building",
        width: 68,
        height: 68,
        cost: 30,
        electricityGenerator: 0,
        electricityUsage: -30,
        description: "A commercial building where businesses operate and provide services.",
        texture: 0xfff000 
    };
}