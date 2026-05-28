import Phaser from 'phaser'
import { StatPanel } from './StatPanel'
import { PopupManager } from './PopupManager'
import { BuildingSystem } from '../systems/BuildingSystem'

export class HUD{
    private scene : Phaser.Scene
    stats: StatPanel
    popups: PopupManager
    private mapIcon: Phaser.GameObjects.Container

    constructor(scene:Phaser.Scene){
        this.scene = scene

        this.stats = new StatPanel(scene, [])
        this.popups = new PopupManager(scene)
        this.mapIcon = this.createMapIcon()
    }

    // Builds a small drawn "map" button in the top-right corner of the screen.
    // Click handler is wired later via setMapTarget() once the BuildingSystem exists.
    private createMapIcon(): Phaser.GameObjects.Container {
        const scene = this.scene
        const size = 48
        const x = scene.scale.width - size / 2 - 16
        const y = size / 2 + 16

        const container = scene.add.container(x, y)
        container.setScrollFactor(0)
        container.setDepth(150)

        const btn = scene.add.rectangle(0, 0, size, size, 0x1a1a2e, 0.95)
            .setStrokeStyle(2, 0x00d4ff)
            .setInteractive({ cursor: 'pointer' })

        // Simple "folded map" glyph drawn with graphics.
        const g = scene.add.graphics()
        g.lineStyle(2, 0x00d4ff, 1)
        g.strokeRect(-14, -10, 28, 20)
        g.lineBetween(-14 / 3, -10, -14 / 3, 10)   // left fold
        g.lineBetween(14 / 3, -10, 14 / 3, 10)     // right fold
        g.fillStyle(0x00d4ff, 1)
        g.fillCircle(4, 1, 2)                       // a "marker" dot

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
        // Store the hit rect so the click handler can be attached later.
        container.setData('btn', btn)
        return container
    }

    // Connects the map icon to the city's BuildingSystem so clicking opens the map.
    setMapTarget(buildingSystem: BuildingSystem){
        const btn = this.mapIcon.getData('btn') as Phaser.GameObjects.Rectangle
        btn.on('pointerdown', () => {
            this.popups.showMap(buildingSystem)
        })
    }
}
