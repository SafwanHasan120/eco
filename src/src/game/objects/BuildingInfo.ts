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
        description: "High-density housing gives more citizens a place to live while reducing urban sprawl. Building homes near workplaces and services lowers traffic, shortens commutes, and reduces pollution — but growing neighborhoods also increase pressure on the city's power grid and infrastructure.",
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
        description: "Industrial zones create jobs and fuel economic growth, but they come with major environmental costs. Factories increase pollution, consume large amounts of energy, and can lower nearby citizens' quality of life if not carefully planned.",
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
        description: "Commercial districts provide shopping, jobs, and local services that keep the economy active. Well-planned commercial areas improve walkability and reduce car dependency, helping create a more efficient and sustainable city.",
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
        description: "Coal plants generate huge amounts of reliable electricity, making rapid city growth possible. However, they release heavy pollution and greenhouse gases that damage public health, reduce happiness, and hurt long-term sustainability.",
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
        cost: 2500,
        electricityGenerator: 20,
        electricityUsage: 0,
        description: "Wind turbines produce clean renewable energy without air pollution or carbon emissions. They generate less power than fossil fuel plants, but investing in renewable infrastructure helps build a healthier and more sustainable future.",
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
            description: "Parks improve citizen happiness while helping the environment. Green spaces reduce heat, absorb pollution, improve air quality, and provide important recreational areas that make dense cities healthier and more livable.",
            texture: 'park',
            happiness: 500, 
            sustainability: 150,
    };
}
