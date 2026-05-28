import Phaser from "phaser";
import { InfoPopup } from "./InfoPopup";
import { MapPopup } from "./MapPopup";
import { BuildingSystem } from "../systems/BuildingSystem";

export class PopupManager{
    private scene : Phaser.Scene
    private active?: Phaser.GameObjects.Container;
    constructor(scene: Phaser.Scene){
        this.scene = scene
    }
    show(data: any, type: string, tutorialIndex?: number){
        if(this.active){
            this.active.destroy()
        }
        this.active = new InfoPopup(this.scene, data, type, tutorialIndex);
        this.active.setDepth(1000); // Ensure it is on top of other UI elements
    }
    // Opens the city map popup, replacing any currently open popup.
    showMap(buildingSystem: BuildingSystem){
        if(this.active){
            this.active.destroy()
        }
        this.active = new MapPopup(this.scene, buildingSystem);
        this.active.setDepth(1000);
    }
    close(){
        if(this.active){
            this.active?.destroy()
            this.active = undefined
        }
    }
}