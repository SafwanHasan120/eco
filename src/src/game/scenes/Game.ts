import { Scene } from 'phaser';
import { Building } from '../objects/Building';
import { BuildingInfo } from '../objects/BuildingInfo';
import { HUD } from '../UI/HUD';

export class Game extends Scene
{
    camera: Phaser.Cameras.Scene2D.Camera;
    background: Phaser.GameObjects.Image;
    msg_text : Phaser.GameObjects.Text;
    default_building: BuildingInfo = 
            {
                id: "bld_power_01",
                name: "Solar Array",
                //texture: "textures/buildings/solar_panel.png",
                texture: "0x6699ff",
                width: 200,
                height: 200,
                cost: 1500,
                electricityGenerator: true,
                electricityUsage: -50, // Negative usage often indicates production
                description: "A high-efficiency photovoltaic array that converts sunlight into clean energy."
            };
    private hud!: HUD;

    constructor ()
    {
        
        super('Game');
        
    }

    create ()
    {
        this.camera = this.cameras.main;
        this.camera.setBackgroundColor(0x00ff00);

        this.background = this.add.image(512, 384, 'background');
        this.background.setAlpha(0.5);

        this.msg_text = this.add.text(512, 384, 'Make something fun!\nand share it with us:\nsupport@phaser.io', {
            fontFamily: 'Arial Black', fontSize: 38, color: '#ffffff',
            stroke: '#000000', strokeThickness: 8,
            align: 'center'
        });
        this.msg_text.setOrigin(0.5);
        const bigBuilding = new Building(this, 200, 200, this.default_building);
        this.add.existing(bigBuilding);
        //bigBuilding.setDepth(1);
        this.hud = new HUD(this)
       
        this.msg_text = this.add.text(512, 384, 'Game Scene', )

        this.input.once('pointerdown', () => {

            //this.scene.start('GameOver');

        });
    }
}
