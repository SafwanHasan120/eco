import Phaser from "phaser";
import { InfoPopup } from "./InfoPopup";

export class PopupManager{
    private scene : Phaser.Scene
    private active?: InfoPopup;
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
    close(){
        if(this.active){
            this.active?.destroy()
            this.active = undefined
        }
    }
}