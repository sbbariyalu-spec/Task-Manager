import type { AppState } from '../types';

const STORAGE_KEY = 'trello-lite-state';
const SCHEMA_VERSION = 2;

/** Migrate an old v1 state to v2 (add subtasks/comments/activityLog/board type) */
const migrateV1toV2 = (old: AppState): AppState => {
    return {
        ...old,
        version: 2,
        activityLog: [],
        boards: old.boards.map((b) => ({
            ...b,
            type: (b as { type?: 'team' | 'personal' }).type ?? 'personal',
        })),
        cards: Object.fromEntries(
            Object.entries(old.cards).map(([id, card]) => [
                id,
                {
                    ...card,
                    subtasks: (card as { subtasks?: unknown }).subtasks ?? [],
                    comments: (card as { comments?: unknown }).comments ?? [],
                },
            ])
        ),
    } as AppState;
};

export const loadState = (): AppState | null => {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw) as AppState;

        if (parsed.version === SCHEMA_VERSION) return parsed;

        // Run migrations
        if (parsed.version === 1) {
            console.info('Migrating state v1 → v2');
            const migrated = migrateV1toV2(parsed);
            saveState(migrated);
            return migrated;
        }

        // Unknown version — clear and start fresh
        console.warn(`Unknown schema version ${parsed.version}, resetting to fresh seed`);
        localStorage.removeItem(STORAGE_KEY);
        return null;
    } catch (e) {
        console.error('Failed to load state from localStorage:', e);
        return null;
    }
};

export const saveState = (state: AppState): void => {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
        console.error('Failed to save state to localStorage:', e);;
    }
};

export const clearState = (): void => {
    localStorage.removeItem(STORAGE_KEY);
};
