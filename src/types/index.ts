// ─── Domain Types ────────────────────────────────────────────────

export interface Subtask {
    id: string;
    title: string;
    done: boolean;
}

export interface Comment {
    id: string;
    text: string;
    author: string;
    createdAt: string;
}

export interface Card {
    id: string;
    title: string;
    description: string;
    priority: 'low' | 'medium' | 'high';
    createdAt: string;
    subtasks: Subtask[];
    comments: Comment[];
}

export interface Column {
    id: string;
    title: string;
    cardIds: string[];
}

export interface Board {
    id: string;
    name: string;
    columns: Column[];
    type: 'team' | 'personal';
}

// ─── Activity ───────────────────────────────────────────────────

export interface ActivityEvent {
    id: string;
    action: string;       // e.g. 'card_created', 'card_moved', 'board_created'
    target: string;       // e.g. card title or board name
    detail?: string;      // extra info e.g. "from Todo → In Progress"
    timestamp: string;
}

// ─── Application State ──────────────────────────────────────────

export interface AppState {
    boards: Board[];
    cards: Record<string, Card>;
    activeBoardId: string | null;
    version: number;
    activityLog: ActivityEvent[];
}

// ─── Reducer Actions ────────────────────────────────────────────

export type BoardAction =
    | { type: 'ADD_BOARD'; payload: { name: string; boardType?: Board['type'] } }
    | { type: 'DELETE_BOARD'; payload: { boardId: string } }
    | { type: 'SET_ACTIVE_BOARD'; payload: { boardId: string } }
    | { type: 'ADD_COLUMN'; payload: { boardId: string; title: string } }
    | { type: 'DELETE_COLUMN'; payload: { boardId: string; columnId: string } }
    | {
        type: 'ADD_CARD';
        payload: {
            boardId: string;
            columnId: string;
            title: string;
            description: string;
            priority: Card['priority'];
        };
    }
    | {
        type: 'EDIT_CARD';
        payload: {
            cardId: string;
            title?: string;
            description?: string;
            priority?: Card['priority'];
        };
    }
    | { type: 'DELETE_CARD'; payload: { boardId: string; columnId: string; cardId: string } }
    | {
        type: 'MOVE_CARD';
        payload: {
            boardId: string;
            sourceColId: string;
            destColId: string;
            cardId: string;
            newIndex: number;
        };
    }
    | {
        type: 'REORDER_CARD';
        payload: {
            boardId: string;
            columnId: string;
            cardId: string;
            newIndex: number;
        };
    }
    | { type: 'ADD_SUBTASK'; payload: { cardId: string; title: string } }
    | { type: 'TOGGLE_SUBTASK'; payload: { cardId: string; subtaskId: string } }
    | { type: 'DELETE_SUBTASK'; payload: { cardId: string; subtaskId: string } }
    | { type: 'ADD_COMMENT'; payload: { cardId: string; text: string; author: string } }
    | { type: 'HYDRATE'; payload: { state: AppState } };
