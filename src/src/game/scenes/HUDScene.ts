import { Scene } from 'phaser';
import { HUD } from '../UI/HUD';

export class HUDScene extends Scene
{
    private hud!: HUD
    constructor ()
    {
        super('HUDScene');
    }

    create ()
    {
        this.hud = new HUD(this);
    }

}
