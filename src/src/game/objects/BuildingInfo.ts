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
    texture: string;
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
        description: "A high-density living space designed to minimize urban sprawl. Proper residential planning reduces commute times and promotes community well-being, though it increases local demand on the power grid.",
        texture: 'residential',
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
        description: "The backbone of the economy, manufacturing goods and providing jobs. While essential for growth, industrial zones often produce significant noise and air pollution, requiring a trade-off between economic output and environmental health.",
        texture: 'industrial',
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
        description: "A hub for trade and services that drives the local economy. Mixed-use commercial zones improve city 'walkability,' reducing carbon footprints by allowing citizens to shop and work near where they live.",
        texture: 'commercial',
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
        description: "A fossil fuel-based energy source. While it provides a massive, reliable base-load of electricity, it releases high levels of CO2 and particulates, significantly lowering air quality and sustainability scores",
        texture: 'coal',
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
        cost: 1500,
        electricityGenerator: 20,
        electricityUsage: 0,
        description: "A renewable energy source that converts kinetic energy into electricity. Wind power has one of the lowest environmental impacts of any energy source, though it requires strategic placement and yields lower power density than traditional plants.",
        texture: 'wind',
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
            electricityUsage: -100,
            description: "An essential 'Urban Lung' that provides ecosystem services. Parks mitigate the 'Urban Heat Island' effect, absorb CO2, and provide critical mental health benefits and recreational space for citizens.",
            texture: 'park',
            happiness: 125, 
            sustainability: 85,
    };
}
