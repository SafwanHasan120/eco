import Phaser from "phaser";
import { InfoPopup } from "./InfoPopup";
export class PopupManager{
    private scene : Phaser.Scene
    private active?: InfoPopup;
    constructor(scene: Phaser.Scene){
        this.scene = scene
    }
    show(data: any){
        if(this.active){
            this.active.destroy()
        }
    }
    close(){
        if(this.active){
            this.active?.destroy()
            this.active = undefined
        }
    }
}