import Phaser from 'phaser'
import { StatPanel } from './StatPanel'
import { PopupManager } from './PopupManager'
import { BuildingSystem } from '../systems/BuildingSystem'

export class HUD{
    private scene : Phaser.Scene
    stats: StatPanel
    popups: PopupManager
    private mapIcon: Phaser.GameObjects.Container
    private buildingSystem?: BuildingSystem

    constructor(scene:Phaser.Scene){
        this.scene = scene

        this.stats = new StatPanel(scene, [])
        this.popups = new PopupManager(scene)
        this.mapIcon = this.createMapIcon()

        scene.input.keyboard?.on('keydown-M', () => this.openMap())
    }

    private openMap(){
        if (this.buildingSystem) {
            this.popups.showMap(this.buildingSystem)
        }
    }

    private createMapIcon(): Phaser.GameObjects.Container {
        const scene = this.scene
        const size = 48
        const x = scene.scale.width - size / 2 - 16
        const y = size / 2 + 16

        const container = scene.add.container(x, y)
        container.setScrollFactor(0)
        container.setDepth(150)

        const btn = scene.add.rectangle(0, 0, size, size, 0x1a1a2e, 0.95)
            .setInteractive({ cursor: 'pointer' })

        const g = scene.add.graphics()
        g.lineStyle(2, 0x00d4ff, 1)
        g.strokeRect(-14, -10, 28, 20)
        g.lineBetween(-14 / 3, -10, -14 / 3, 10)  
        g.lineBetween(14 / 3, -10, 14 / 3, 10)     
        g.fillStyle(0x00d4ff, 1)
        g.fillCircle(4, 1, 2)                       

        const label = scene.add.text(0, size / 2 + 2, 'Map', {
            fontFamily: 'Arial',
            fontSize: '12px',
            color: '#ffffff',
            stroke: '#000000',
            strokeThickness: 3,
        }).setOrigin(0.5, 0)

        btn.on('pointerover', () => btn.setFillStyle(0x2a2a4e, 0.95))
        btn.on('pointerout', () => btn.setFillStyle(0x1a1a2e, 0.95))

        container.add([btn, g, label])
        container.setData('btn', btn)
        return container
    }

    setMapTarget(buildingSystem: BuildingSystem){
        this.buildingSystem = buildingSystem
        const btn = this.mapIcon.getData('btn') as Phaser.GameObjects.Rectangle
        btn.on('pointerdown', () => this.openMap())
    }
}
