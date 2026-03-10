import { Scene } from 'phaser';
import { HUD } from '../UI/HUD';

export class Game extends Scene
{
    camera: Phaser.Cameras.Scene2D.Camera;
    background: Phaser.GameObjects.Image;
    msg_text : Phaser.GameObjects.Text;
    private hud!: HUD;

    constructor ()
    {
        super('Game');
    }

    create ()
    {
        this.camera = this.cameras.main;
        this.camera.setBackgroundColor(0x00ff00);
        this.hud = new HUD(this)
       
        this.msg_text = this.add.text(512, 384, 'Game Scene', )
        this.msg_text.setInteractive({ cursor: "pointer"})

        this.msg_text.on('pointerdown', () => {

            this.hud.popups.show("Benjamin Netyanhu please save me!");
        })
        /*this.input.once('pointerdown', () => {

            this.scene.start('GameOver');

        });
        */
        
    }
}
