export type SavedBuilding = {
    x: number;
    y: number;
    type: string;
};

export type ActiveGameSave = {
    version: 1;
    gameTimer: number;
    money: number;
    pollution: number;
    debtTimer: number;
    tutorialState: boolean;
    tutorialIndex: number;
    buildings: SavedBuilding[];
};

const STORAGE_KEY = 'game_active_save';
const CURRENT_VERSION = 1;

export function saveGameState(state: ActiveGameSave): void {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
        console.warn('Failed to save game state:', e);
    }
}

export function loadGameState(): ActiveGameSave | null {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw) as ActiveGameSave;
        if (parsed.version !== CURRENT_VERSION) {
            clearGameState();
            return null;
        }
        return parsed;
    } catch (e) {
        console.warn('Failed to load game state, clearing:', e);
        clearGameState();
        return null;
    }
}

export function clearGameState(): void {
    try {
        localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
        console.warn('Failed to clear game state:', e);
    }
}

export function hasGameState(): boolean {
    try {
        return localStorage.getItem(STORAGE_KEY) !== null;
    } catch {
        return false;
    }
}
