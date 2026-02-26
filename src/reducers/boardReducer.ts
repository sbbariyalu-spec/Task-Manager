import type { AppState, BoardAction, ActivityEvent } from '../types';
import { generateId } from '../utils/ids';

const logEvent = (action: string, target: string, detail?: string): ActivityEvent => ({
    id: generateId(),
    action,
    target,
    detail,
    timestamp: new Date().toISOString(),
});

export const boardReducer = (state: AppState, action: BoardAction): AppState => {
    switch (action.type) {
        case 'HYDRATE':
            return action.payload.state;

        case 'ADD_BOARD': {
            const newBoard = {
                id: generateId(),
                name: action.payload.name,
                type: action.payload.boardType ?? 'personal' as const,
                columns: [
                    { id: generateId(), title: 'Todo', cardIds: [] as string[] },
                    { id: generateId(), title: 'In Progress', cardIds: [] as string[] },
                    { id: generateId(), title: 'Done', cardIds: [] as string[] },
                ],
            };
            return {
                ...state,
                boards: [...state.boards, newBoard],
                activeBoardId: newBoard.id,
                activityLog: [logEvent('board_created', action.payload.name), ...state.activityLog],
            };
        }

        case 'DELETE_BOARD': {
            const board = state.boards.find((b) => b.id === action.payload.boardId);
            const cardIdsToRemove = new Set(
                board?.columns.flatMap((col) => col.cardIds) ?? []
            );
            const newCards = { ...state.cards };
            cardIdsToRemove.forEach((id) => delete newCards[id]);
            const newBoards = state.boards.filter((b) => b.id !== action.payload.boardId);
            return {
                ...state,
                boards: newBoards,
                cards: newCards,
                activeBoardId:
                    state.activeBoardId === action.payload.boardId
                        ? (newBoards[0]?.id ?? null)
                        : state.activeBoardId,
                activityLog: [logEvent('board_deleted', board?.name ?? 'Unknown'), ...state.activityLog],
            };
        }

        case 'SET_ACTIVE_BOARD':
            return { ...state, activeBoardId: action.payload.boardId };

        case 'ADD_COLUMN': {
            return {
                ...state,
                boards: state.boards.map((b) =>
                    b.id === action.payload.boardId
                        ? {
                            ...b,
                            columns: [
                                ...b.columns,
                                { id: generateId(), title: action.payload.title, cardIds: [] },
                            ],
                        }
                        : b
                ),
                activityLog: [logEvent('column_created', action.payload.title), ...state.activityLog],
            };
        }

        case 'DELETE_COLUMN': {
            const board = state.boards.find((b) => b.id === action.payload.boardId);
            const column = board?.columns.find((c) => c.id === action.payload.columnId);
            const newCards = { ...state.cards };
            column?.cardIds.forEach((id) => delete newCards[id]);
            return {
                ...state,
                cards: newCards,
                boards: state.boards.map((b) =>
                    b.id === action.payload.boardId
                        ? { ...b, columns: b.columns.filter((c) => c.id !== action.payload.columnId) }
                        : b
                ),
                activityLog: [logEvent('column_deleted', column?.title ?? 'Unknown'), ...state.activityLog],
            };
        }

        case 'ADD_CARD': {
            const newCard = {
                id: generateId(),
                title: action.payload.title,
                description: action.payload.description,
                priority: action.payload.priority,
                createdAt: new Date().toISOString(),
                subtasks: [] as { id: string; title: string; done: boolean }[],
                comments: [] as { id: string; text: string; author: string; createdAt: string }[],
            };
            return {
                ...state,
                cards: { ...state.cards, [newCard.id]: newCard },
                boards: state.boards.map((b) =>
                    b.id === action.payload.boardId
                        ? {
                            ...b,
                            columns: b.columns.map((c) =>
                                c.id === action.payload.columnId
                                    ? { ...c, cardIds: [...c.cardIds, newCard.id] }
                                    : c
                            ),
                        }
                        : b
                ),
                activityLog: [logEvent('card_created', action.payload.title), ...state.activityLog],
            };
        }

        case 'EDIT_CARD': {
            const existing = state.cards[action.payload.cardId];
            if (!existing) return state;
            const newTitle = action.payload.title ?? existing.title;
            return {
                ...state,
                cards: {
                    ...state.cards,
                    [action.payload.cardId]: {
                        ...existing,
                        ...(action.payload.title !== undefined && { title: action.payload.title }),
                        ...(action.payload.description !== undefined && { description: action.payload.description }),
                        ...(action.payload.priority !== undefined && { priority: action.payload.priority }),
                    },
                },
                activityLog: [logEvent('card_edited', newTitle), ...state.activityLog],
            };
        }

        case 'DELETE_CARD': {
            const cardTitle = state.cards[action.payload.cardId]?.title ?? 'Unknown';
            const newCards = { ...state.cards };
            delete newCards[action.payload.cardId];
            return {
                ...state,
                cards: newCards,
                boards: state.boards.map((b) =>
                    b.id === action.payload.boardId
                        ? {
                            ...b,
                            columns: b.columns.map((c) =>
                                c.id === action.payload.columnId
                                    ? { ...c, cardIds: c.cardIds.filter((id) => id !== action.payload.cardId) }
                                    : c
                            ),
                        }
                        : b
                ),
                activityLog: [logEvent('card_deleted', cardTitle), ...state.activityLog],
            };
        }

        case 'MOVE_CARD': {
            const { boardId, sourceColId, destColId, cardId, newIndex } = action.payload;
            const board = state.boards.find((b) => b.id === boardId);
            const srcCol = board?.columns.find((c) => c.id === sourceColId);
            const dstCol = board?.columns.find((c) => c.id === destColId);
            const cardTitle = state.cards[cardId]?.title ?? 'Unknown';
            return {
                ...state,
                boards: state.boards.map((b) => {
                    if (b.id !== boardId) return b;
                    return {
                        ...b,
                        columns: b.columns.map((c) => {
                            if (c.id === sourceColId) {
                                return { ...c, cardIds: c.cardIds.filter((id) => id !== cardId) };
                            }
                            if (c.id === destColId) {
                                const newCardIds = [...c.cardIds];
                                newCardIds.splice(newIndex, 0, cardId);
                                return { ...c, cardIds: newCardIds };
                            }
                            return c;
                        }),
                    };
                }),
                activityLog: [
                    logEvent('card_moved', cardTitle, `${srcCol?.title ?? '?'} → ${dstCol?.title ?? '?'}`),
                    ...state.activityLog,
                ],
            };
        }

        case 'REORDER_CARD': {
            const { boardId, columnId, cardId, newIndex } = action.payload;
            return {
                ...state,
                boards: state.boards.map((b) => {
                    if (b.id !== boardId) return b;
                    return {
                        ...b,
                        columns: b.columns.map((c) => {
                            if (c.id !== columnId) return c;
                            const oldIndex = c.cardIds.indexOf(cardId);
                            if (oldIndex === -1) return c;
                            const newCardIds = [...c.cardIds];
                            newCardIds.splice(oldIndex, 1);
                            newCardIds.splice(newIndex, 0, cardId);
                            return { ...c, cardIds: newCardIds };
                        }),
                    };
                }),
            };
        }

        case 'ADD_SUBTASK': {
            const card = state.cards[action.payload.cardId];
            if (!card) return state;
            return {
                ...state,
                cards: {
                    ...state.cards,
                    [action.payload.cardId]: {
                        ...card,
                        subtasks: [
                            ...card.subtasks,
                            { id: generateId(), title: action.payload.title, done: false },
                        ],
                    },
                },
            };
        }

        case 'TOGGLE_SUBTASK': {
            const card = state.cards[action.payload.cardId];
            if (!card) return state;
            return {
                ...state,
                cards: {
                    ...state.cards,
                    [action.payload.cardId]: {
                        ...card,
                        subtasks: card.subtasks.map((s) =>
                            s.id === action.payload.subtaskId ? { ...s, done: !s.done } : s
                        ),
                    },
                },
            };
        }

        case 'DELETE_SUBTASK': {
            const card = state.cards[action.payload.cardId];
            if (!card) return state;
            return {
                ...state,
                cards: {
                    ...state.cards,
                    [action.payload.cardId]: {
                        ...card,
                        subtasks: card.subtasks.filter((s) => s.id !== action.payload.subtaskId),
                    },
                },
            };
        }

        case 'ADD_COMMENT': {
            const card = state.cards[action.payload.cardId];
            if (!card) return state;
            return {
                ...state,
                cards: {
                    ...state.cards,
                    [action.payload.cardId]: {
                        ...card,
                        comments: [
                            ...card.comments,
                            {
                                id: generateId(),
                                text: action.payload.text,
                                author: action.payload.author,
                                createdAt: new Date().toISOString(),
                            },
                        ],
                    },
                },
                activityLog: [logEvent('comment_added', card.title, action.payload.text.slice(0, 50)), ...state.activityLog],
            };
        }

        default:
            return state;
    }
};
