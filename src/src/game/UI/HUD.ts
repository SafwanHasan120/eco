import Phaser from 'phaser'
import { StatPanel } from './StatPanel'
import { PopupManager } from './PopupManager'

export class HUD{
    private scene : Phaser.Scene
    stats: StatPanel
    popups: PopupManager

    constructor(scene:Phaser.Scene){
        this.scene = scene

        this.stats = new StatPanel(scene, [])
        this.popups = new PopupManager(scene)
    }
}