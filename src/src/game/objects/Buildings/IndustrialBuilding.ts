import { Building } from './Building';
import { BuildingInfo } from '../BuildingInfo';
import { HUD } from '../../UI/HUD';
export class IndustrialBuilding extends Building {
    constructor(scene: Phaser.Scene, x: number, y: number, data: BuildingInfo, hud: HUD) {
        super(scene, x, y, data, hud);
        
    }
}