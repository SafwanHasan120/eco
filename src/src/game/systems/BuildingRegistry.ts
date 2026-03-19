import { BuildingSystem } from '../systems/BuildingSystem';
import { BuildingInfo } from "../objects/BuildingInfo";
export class BuildingRegistry {
    public static readonly URBAN_APARTMENTS: BuildingInfo = {
        id: "res_urban_01",
        type: "residential",
        name: "Urban Apartments",
        width: 64,
        height: 64,
        cost: 150,
        profitPerSecond: 2, // Low passive income (taxes)
        electricityGenerator: 0,
        electricityUsage: 10,
        description: "High-density housing for your workforce. Essential for city growth.",
    };


    public static readonly SHOPPING_CENTRE: BuildingInfo = {
        id: "com_retail_01",
        type: "commercial",
        name: "Shopping Centre",
        width: 128,
        height: 128,
        cost: 500,
        profitPerSecond: 25, // High profit
        electricityGenerator: 0,
        electricityUsage: 45,
        description: "A retail hub that boosts the local economy and generates steady revenue.",
        storage: 50
    };

    // --- INDUSTRIAL ---
    public static readonly LOGISTICS_WAREHOUSE: BuildingInfo = {
        id: "ind_logistics_01",
        type: "industrial",
        name: "Logistics Warehouse",
        width: 150,
        height: 150,
        cost: 1200,
        profitPerSecond: 60, // Very high profit
        electricityGenerator: 0,
        electricityUsage: 150, // Massive power draw
        description: "A large-scale industrial facility for goods distribution and resource storage.",
        storage: 1000
    };

}