import Phaser from "phaser";
import { BuildingSystem, MapBuildingData } from "../systems/BuildingSystem";

type MapMode = "sustainability" | "income" | "energy";

const WORLD_W = 1024;
const WORLD_H = 768;
const CELL = 68; // building grid spacing, matches Game.building_spacing

const PANEL_W = 700;
const PANEL_H = 560;

// Map area (where the minimap squares are drawn), relative to panel top-left.
const MAP_X = 30;
const MAP_Y = 80;
const MAP_W = PANEL_W - 60;       // 640
const MAP_H = MAP_W * (WORLD_H / WORLD_W); // keep world aspect ratio (~480)

const MODES: { key: MapMode; label: string }[] = [
    { key: "sustainability", label: "Sustainability" },
    { key: "income", label: "Income" },
    { key: "energy", label: "Energy" },
];

export class MapPopup extends Phaser.GameObjects.Container {
    private buildingSystem: BuildingSystem;
    private mode: MapMode = "sustainability";

    private mapGraphics: Phaser.GameObjects.Graphics;
    private legendContainer: Phaser.GameObjects.Container;
    private modeButtons: { key: MapMode; bg: Phaser.GameObjects.Rectangle; text: Phaser.GameObjects.Text }[] = [];

    constructor(scene: Phaser.Scene, buildingSystem: BuildingSystem) {
        super(scene, scene.scale.width / 2, scene.scale.height / 2);
        this.buildingSystem = buildingSystem;

        // Panel background (origin centered like InfoPopup)
        const bg = scene.add.rectangle(0, 0, PANEL_W, PANEL_H, 0x1a1a2e, 0.97)
            .setStrokeStyle(2, 0x00d4ff)
            .setOrigin(0.5);

        // Everything else is positioned relative to the panel's top-left corner.
        const left = -PANEL_W / 2;
        const top = -PANEL_H / 2;

        const title = scene.add.text(left + 20, top + 18, "City Map", {
            fontFamily: "Arial Black",
            fontSize: "26px",
            color: "#ffffff",
            stroke: "#000000",
            strokeThickness: 4,
        }).setOrigin(0, 0);

        // Close button
        const close = scene.add.text(left + PANEL_W - 30, top + 20, "X", {
            fontFamily: "Arial Black",
            fontSize: "22px",
            color: "#ff5555",
            stroke: "#000000",
            strokeThickness: 4,
        }).setOrigin(0.5, 0).setInteractive({ cursor: "pointer" });
        close.on("pointerdown", () => this.destroy());

        // Map backdrop (the "ground")
        const mapBg = scene.add.rectangle(
            left + MAP_X,
            top + MAP_Y,
            MAP_W,
            MAP_H,
            0x0d1b0d,
            1
        ).setOrigin(0, 0).setStrokeStyle(1, 0x335533);

        // Graphics layer for the building squares
        this.mapGraphics = scene.add.graphics();
        this.mapGraphics.setPosition(left + MAP_X, top + MAP_Y);

        // Mode toggle buttons (row under the map)
        const btnY = top + MAP_Y + MAP_H + 18;
        const btnW = 170;
        const btnH = 38;
        const gap = 20;
        const totalW = MODES.length * btnW + (MODES.length - 1) * gap;
        let bx = -totalW / 2 + btnW / 2;

        const modeObjs: Phaser.GameObjects.GameObject[] = [];
        for (const m of MODES) {
            const rect = scene.add.rectangle(bx, btnY + btnH / 2, btnW, btnH, 0x2a2a4e)
                .setOrigin(0.5)
                .setStrokeStyle(1, 0x4444aa)
                .setInteractive({ cursor: "pointer" });
            const txt = scene.add.text(bx, btnY + btnH / 2, m.label, {
                fontFamily: "Arial",
                fontSize: "16px",
                color: "#ffffff",
            }).setOrigin(0.5);

            rect.on("pointerover", () => {
                if (this.mode !== m.key) rect.setFillStyle(0x3a3a6e);
            });
            rect.on("pointerout", () => {
                if (this.mode !== m.key) rect.setFillStyle(0x2a2a4e);
            });
            rect.on("pointerdown", () => this.setMode(m.key));

            this.modeButtons.push({ key: m.key, bg: rect, text: txt });
            modeObjs.push(rect, txt);
            bx += btnW + gap;
        }

        // Legend container (filled per-mode)
        this.legendContainer = scene.add.container(left + 20, btnY + btnH + 22);

        this.add([bg, title, close, mapBg, this.mapGraphics, ...modeObjs, this.legendContainer]);
        this.setScrollFactor(0);
        this.setDepth(1000);
        scene.add.existing(this);

        this.setMode("sustainability");
    }

    private setMode(mode: MapMode) {
        this.mode = mode;
        for (const b of this.modeButtons) {
            b.bg.setFillStyle(b.key === mode ? 0x00d4ff : 0x2a2a4e);
            b.text.setColor(b.key === mode ? "#001018" : "#ffffff");
        }
        this.drawMap();
        this.drawLegend();
    }

    // Map a world coordinate to a position inside the minimap area.
    private worldToMap(x: number, y: number): { mx: number; my: number; size: number } {
        const scaleX = MAP_W / WORLD_W;
        const scaleY = MAP_H / WORLD_H;
        return {
            mx: x * scaleX,
            my: y * scaleY,
            // CELL scaled, minus a 1px gap so squares read as distinct tiles
            size: Math.max(3, CELL * scaleX - 1),
        };
    }

    private drawMap() {
        const g = this.mapGraphics;
        g.clear();

        const buildings = this.buildingSystem.getMapData();
        for (const b of buildings) {
            const { mx, my, size } = this.worldToMap(b.x, b.y);
            const color = this.colorFor(b);
            g.fillStyle(color, 1);
            g.fillRect(mx, my, size, size);
            g.lineStyle(1, 0x000000, 0.4);
            g.strokeRect(mx, my, size, size);
        }
    }

    private colorFor(b: MapBuildingData): number {
        switch (this.mode) {
            case "sustainability":
                // -100..+100 -> red..green
                return this.gradient(b.sustainability, -100, 100);
            case "income":
                // makeMoney per tick: negative drain (red) .. positive earner (green)
                return this.gradient(b.makeMoney, -100, 200);
            case "energy": {
                // net = generator + usage (usage stored negative).
                // producers (net > 0) -> blue, consumers (net < 0) -> orange
                const net = b.electricityGenerator + b.electricityUsage;
                if (net > 0) return 0x2e7dff;        // produces energy
                if (net < 0) return 0xff8c2e;        // consumes energy
                return 0x888888;                     // neutral
            }
        }
    }

    // Linear red(low) -> yellow(mid) -> green(high) gradient, clamped.
    private gradient(value: number, min: number, max: number): number {
        const t = Phaser.Math.Clamp((value - min) / (max - min), 0, 1);
        let r: number, gc: number;
        if (t < 0.5) {
            // red -> yellow
            r = 255;
            gc = Math.round(255 * (t / 0.5));
        } else {
            // yellow -> green
            r = Math.round(255 * (1 - (t - 0.5) / 0.5));
            gc = 255;
        }
        return (r << 16) | (gc << 8) | 0x00;
    }

    private drawLegend() {
        this.legendContainer.removeAll(true);

        const swatch = (x: number, color: number, label: string) => {
            const rect = this.scene.add.rectangle(x, 0, 16, 16, color).setOrigin(0, 0.5);
            const txt = this.scene.add.text(x + 22, 0, label, {
                fontFamily: "Arial",
                fontSize: "13px",
                color: "#e0e0ff",
            }).setOrigin(0, 0.5);
            this.legendContainer.add([rect, txt]);
            return x + 22 + txt.width + 26;
        };

        let x = 0;
        if (this.mode === "energy") {
            x = swatch(x, 0x2e7dff, "Produces energy");
            x = swatch(x, 0xff8c2e, "Consumes energy");
            swatch(x, 0x888888, "Neutral");
        } else if (this.mode === "income") {
            x = swatch(x, this.gradient(-100, -100, 200), "Losing money");
            x = swatch(x, this.gradient(50, -100, 200), "Break-even");
            swatch(x, this.gradient(200, -100, 200), "Earning money");
        } else {
            x = swatch(x, this.gradient(-100, -100, 100), "Low sustainability");
            x = swatch(x, this.gradient(0, -100, 100), "Neutral");
            swatch(x, this.gradient(100, -100, 100), "High sustainability");
        }
    }
}
