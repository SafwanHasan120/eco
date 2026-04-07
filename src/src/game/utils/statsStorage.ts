export type GameStats = {
    score: number;
    population: number;
    happiness: number;
    sustainability: number;
    timestamp: number;
}

const STORAGE_KEY = 'game_stats';

export function saveStats(stats: Omit<GameStats, 'timestamp'>) {
    const existingStats = localStorage.getItem(STORAGE_KEY);

    let history: GameStats[] = existingStats ? JSON.parse(existingStats) : [];

    const newEntry: GameStats = {
        ...stats,
        timestamp: Date.now(),
    };

    history.push(newEntry);

    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
}

export function loadStats(): GameStats[] {
    const existingStats = localStorage.getItem(STORAGE_KEY);
    return existingStats ? JSON.parse(existingStats) : [];
}

export function clearStats() {
    localStorage.removeItem(STORAGE_KEY);
}