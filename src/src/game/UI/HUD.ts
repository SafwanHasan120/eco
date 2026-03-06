import Phaser from 'phaser'
export class HUD{
    private scene : Phaser.Scene
    private scoreText!: Phaser.GameObjects.Text
    constructor(scene:Phaser.Scene){
        this.scene = scene
        this.create()
    }
    private create(){
        this.scoreText = this.scene.add.text(10, 10, 'Game Over', {
            fontFamily: 'Arial Black', fontSize: 64, color: '#ffffff',
            stroke: '#000000', strokeThickness: 8,
            align: 'center'
            
    })
    .setScrollFactor(0)
    }
    update(){

    }
}