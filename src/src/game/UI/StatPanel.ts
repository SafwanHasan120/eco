import Phaser from 'phaser';

const STAT_DESCRIPTIONS: Record<number, { label: string; description: string }> = {
    0: {
        label: 'Money',
        description: 'Your current treasury balance.\nEarn money by having\nenergy surplus and\ncommercial buildings.\nGoing bankrupt = Game Over!'
    },
    1: {
        label: 'Production',
        description: 'Total energy being generated\nby your power sources\n(Coal Plants, Wind Turbines).\nHigher production lets you\nsupport more buildings.'
    },
    2: {
        label: 'Population',
        description: 'Number of citizens living\nin your city. Grows with\nresidential buildings.\nMore people = more\ntax income & demand.'
    },
    3: {
        label: 'Net Income',
        description: 'Money earned or lost\nper second. Positive means\nyour city is profitable.\nNegative means you are\nburning through savings!'
    },
    4: {
        label: 'Sustainability',
        description: 'How eco-friendly your city is.\nRaised by wind turbines & parks.\nLowered by coal plants.\nMust stay positive to\nwin the game!'
    },
    5: {
        label: 'Happiness',
        description: 'Citizens\' satisfaction level.\nBoosted by parks & low pollution.\nReduced by industrial buildings.\nLow happiness slows\npopulation growth.'
    },
    6: {
        label: 'Type Selected',
        description: 'The building type currently\nselected for placement.'
    },
    7: {
        label: 'FPS',
        description: 'Frames per second — how\nsmoothly the game is running.\n60 FPS is ideal.\nLow FPS may indicate\nyour city is very large.'
    },
};

export class StatPanel {
    private container: Phaser.GameObjects.Container;
    private score_texts: Phaser.GameObjects.Text[] = [];

    private hoverTimers: (Phaser.Time.TimerEvent | null)[] = [];
    private tooltipContainers: (Phaser.GameObjects.Container | null)[] = [];
    private infoIcons: (Phaser.GameObjects.Text | null)[] = [];
    private scene: Phaser.Scene;

    constructor(scene: Phaser.Scene, content: string[]) {
        this.scene = scene;
        this.container = scene.add.container(10, 10);
        this.container.setScrollFactor(0);
        this.container.setDepth(100);

        content.forEach((element, index) => {
            const textObj = scene.add.text(10, index * 30, element, {
                fontFamily: 'Arial Black',
                fontSize: 24,
                color: '#ffffff',
                stroke: '#000000',
                strokeThickness: 4,
                align: 'left'
            });
            this.score_texts.push(textObj);
            this.container.add(textObj);

            this.hoverTimers.push(null);
            this.tooltipContainers.push(null);
            this.infoIcons.push(null);

            this.setupStatHover(scene, index, textObj);
        });
    }

    private setupStatHover(scene: Phaser.Scene, index: number, textObj: Phaser.GameObjects.Text) {
        const hitZone = scene.add.rectangle(
            10,
            index * 30 + 12,
            420,
            28,
            0xffffff,
            0
        ).setOrigin(0, 0.5).setScrollFactor(0).setDepth(101).setInteractive({ cursor: 'default' });

        this.container.add(hitZone);

        hitZone.on('pointerover', () => {
            this.startHoverTimer(scene, index, textObj);
            this.showInfoIcon(scene, index, textObj);
        });

        hitZone.on('pointerout', () => {
            this.cancelHoverTimer(index);
            this.hideInfoIcon(index);
            this.hideTooltip(index);
        });
    }

    private showInfoIcon(scene: Phaser.Scene, index: number, textObj: Phaser.GameObjects.Text) {
        if (this.infoIcons[index]) return;

        const iconX = textObj.x + textObj.width + 6;
        const icon = scene.add.text(
            iconX,
            textObj.y + 2,
            'i',
            {
                fontSize: '18px',
                color: '#00d4ff',
                stroke: '#000000',
                strokeThickness: 3,
                fontFamily: 'Arial'
            }
        ).setScrollFactor(0).setDepth(102).setAlpha(0);

        this.container.add(icon);
        this.infoIcons[index] = icon;

        scene.tweens.add({
            targets: icon,
            alpha: 1,
            duration: 200,
            ease: 'Power2'
        });
    }

    private hideInfoIcon(index: number) {
        const icon = this.infoIcons[index];
        if (!icon) return;

        this.scene.tweens.add({
            targets: icon,
            alpha: 0,
            duration: 150,
            ease: 'Power2',
            onComplete: () => {
                icon.destroy();
            }
        });
        this.infoIcons[index] = null;
    }

    private startHoverTimer(scene: Phaser.Scene, index: number, textObj: Phaser.GameObjects.Text) {
        this.cancelHoverTimer(index);

        const timer = scene.time.addEvent({
            delay: 2000,
            callback: () => {
                this.showTooltip(scene, index);
            },
            callbackScope: this
        });

        this.hoverTimers[index] = timer;
    }

    private cancelHoverTimer(index: number) {
        const timer = this.hoverTimers[index];
        if (timer) {
            timer.remove(false);
            this.hoverTimers[index] = null;
        }
    }

    private showTooltip(scene: Phaser.Scene, index: number) {
        if (this.tooltipContainers[index]) return;

        const info = STAT_DESCRIPTIONS[index];
        if (!info) return;

        const tooltipW = 260;
        const tooltipH = 130;

        const tooltipX = scene.scale.width / 2 - tooltipW / 2;
        const tooltipY = scene.scale.height / 2 - tooltipH / 2;

        const bg = scene.add.rectangle(0, 0, tooltipW, tooltipH, 0x1a1a2e, 0.95)
            .setOrigin(0, 0);

        const label = scene.add.text(12, 10, info.label, {
            fontFamily: 'Arial Black',
            fontSize: '14px',
            color: '#ffffff',
            stroke: '#000000',
            strokeThickness: 2
        }).setOrigin(0, 0);

        const desc = scene.add.text(12, 34, info.description, {
            fontFamily: 'Arial',
            fontSize: '12px',
            color: '#e0e0ff',
            lineSpacing: 3
        }).setOrigin(0, 0);

        const tooltipContainer = scene.add.container(tooltipX, tooltipY, [bg, label, desc]);
        tooltipContainer.setScrollFactor(0);
        tooltipContainer.setDepth(200);
        tooltipContainer.setAlpha(0);

        scene.tweens.add({
            targets: tooltipContainer,
            alpha: 1,
            duration: 250,
            ease: 'Power2'
        });

        this.tooltipContainers[index] = tooltipContainer;
    }

    private hideTooltip(index: number) {
        const tooltip = this.tooltipContainers[index];
        if (!tooltip) return;

        this.scene.tweens.add({
            targets: tooltip,
            alpha: 0,
            duration: 150,
            ease: 'Power2',
            onComplete: () => {
                tooltip.destroy();
            }
        });
        this.tooltipContainers[index] = null;
    }

    public updateStats(newContent: string[]) {
        for (let i = 0; i < newContent.length; i++) {
            this.score_texts[i].setText(newContent[i]);
        }
    }
}