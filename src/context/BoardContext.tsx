import React, { createContext, useContext, useReducer, useEffect } from 'react';
import type { AppState, BoardAction } from '../types';
import { boardReducer } from '../reducers/boardReducer';
import { loadState, saveState } from '../hooks/useLocalStorage';
import { createSeedState } from '../utils/seed';

// ─── Initial State ────────────────────────────────────────────

const getInitialState = (): AppState => {
    const persisted = loadState();
    if (persisted) return persisted;
    return createSeedState();
};

// ─── Context ──────────────────────────────────────────────────

interface BoardContextValue {
    state: AppState;
    dispatch: React.Dispatch<BoardAction>;
}

const BoardContext = createContext<BoardContextValue | null>(null);

// ─── Provider ─────────────────────────────────────────────────

export const BoardProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(boardReducer, undefined, getInitialState);

    // Auto-save to localStorage on every state change
    useEffect(() => {
        saveState(state);
    }, [state]);

    return (
        <BoardContext.Provider value={{ state, dispatch }}>
            {children}
        </BoardContext.Provider>
    );
};

// ─── Hook ─────────────────────────────────────────────────────

export const useBoardContext = (): BoardContextValue => {
    const ctx = useContext(BoardContext);
    if (!ctx) {
        throw new Error('useBoardContext must be used within a BoardProvider');
    }
    return ctx;
};
