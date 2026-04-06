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
    happiness: number;
    sustainability: number; 
 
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
        cost: 350,
        electricityGenerator: 0,
        electricityUsage: -20, 
        description: "A residential building where people live and be happy.",
        texture: 0x9d00ff , 
        happiness: 25, 
        sustainability: 15,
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
        cost: 150,
        electricityGenerator: 0,
        electricityUsage: -50,
        description: "An industrial building where goods are produced and processed.",
        texture: 0xff0000, 
        happiness: -40, 
        sustainability: -65,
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
        cost: 530,
        electricityGenerator: 0,
        electricityUsage: -30,
        description: "A commercial building where businesses operate and provide services.",
        texture: 0xfff000, 
        happiness: 70, 
        sustainability: 15,
    };
}
export function createCoalPlant(iden: string,
    overrides: Partial<BuildingInfo> = {}
): BuildingInfo {
    return {
        id : iden,
        type: "coalPlant",
        name: "Coal Power Plant",
        width: 68,
        height: 68,
        cost: 2000,
        electricityGenerator: 150,
        electricityUsage: 0,
        description: "A coal power plant that generates electricity by burning coal.",
        texture: 0x333333,
        happiness: -95, 
        sustainability: -70,
    };
}
export function createWindTurbine(iden: string,
    overrides: Partial<BuildingInfo> = {}
): BuildingInfo {
    return {
        id : iden,
        type: "windTurbine",
        name: "Wind Turbine",
        width: 68,
        height: 68,
        cost: 850,
        electricityGenerator: 5,
        electricityUsage: 0,
        description: "A wind turbine that generates electricity using wind energy.",
        texture: 0x00ff00,
        happiness: 15, 
        sustainability: 95,
    };
}

export function createPark(iden: string,
    overrides: Partial<BuildingInfo> = {}
): BuildingInfo {
        return {
            id : iden,
            type: "park",
            name: "Local Park",
            width: 68,
            height: 68,
            cost: 2000,
            electricityGenerator: 0,
            electricityUsage: -150,
            description: "A park where people can play a variety of sports and excercise",
            texture: 0x00ff00,
            happiness: 125, 
            sustainability: 85,
    };
}
