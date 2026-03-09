import Phaser from 'phaser'
import { StatPanel } from './StatPanel'


export class HUD{
    private scene : Phaser.Scene
    stats: StatPanel

    constructor(scene:Phaser.Scene){
        this.scene = scene

        this.stats = new StatPanel(scene)
    }
}