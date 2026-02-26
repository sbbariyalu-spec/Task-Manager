import { useCallback } from 'react';
import { useBoardContext } from '../context/BoardContext';
import type { Card, Board } from '../types';

export const useBoardActions = () => {
    const { state, dispatch } = useBoardContext();

    const addBoard = useCallback(
        (name: string, boardType?: Board['type']) =>
            dispatch({ type: 'ADD_BOARD', payload: { name, boardType } }),
        [dispatch]
    );

    const deleteBoard = useCallback(
        (boardId: string) => dispatch({ type: 'DELETE_BOARD', payload: { boardId } }),
        [dispatch]
    );

    const setActiveBoard = useCallback(
        (boardId: string) => dispatch({ type: 'SET_ACTIVE_BOARD', payload: { boardId } }),
        [dispatch]
    );

    const addColumn = useCallback(
        (boardId: string, title: string) =>
            dispatch({ type: 'ADD_COLUMN', payload: { boardId, title } }),
        [dispatch]
    );

    const deleteColumn = useCallback(
        (boardId: string, columnId: string) =>
            dispatch({ type: 'DELETE_COLUMN', payload: { boardId, columnId } }),
        [dispatch]
    );

    const addCard = useCallback(
        (
            boardId: string,
            columnId: string,
            title: string,
            description: string,
            priority: Card['priority']
        ) =>
            dispatch({
                type: 'ADD_CARD',
                payload: { boardId, columnId, title, description, priority },
            }),
        [dispatch]
    );

    const editCard = useCallback(
        (
            cardId: string,
            updates: { title?: string; description?: string; priority?: Card['priority'] }
        ) => dispatch({ type: 'EDIT_CARD', payload: { cardId, ...updates } }),
        [dispatch]
    );

    const deleteCard = useCallback(
        (boardId: string, columnId: string, cardId: string) =>
            dispatch({ type: 'DELETE_CARD', payload: { boardId, columnId, cardId } }),
        [dispatch]
    );

    const moveCard = useCallback(
        (
            boardId: string,
            sourceColId: string,
            destColId: string,
            cardId: string,
            newIndex: number
        ) =>
            dispatch({
                type: 'MOVE_CARD',
                payload: { boardId, sourceColId, destColId, cardId, newIndex },
            }),
        [dispatch]
    );

    const reorderCard = useCallback(
        (boardId: string, columnId: string, cardId: string, newIndex: number) =>
            dispatch({
                type: 'REORDER_CARD',
                payload: { boardId, columnId, cardId, newIndex },
            }),
        [dispatch]
    );

    // ─── New: Subtask Actions ─────────────────────────────────
    const addSubtask = useCallback(
        (cardId: string, title: string) =>
            dispatch({ type: 'ADD_SUBTASK', payload: { cardId, title } }),
        [dispatch]
    );

    const toggleSubtask = useCallback(
        (cardId: string, subtaskId: string) =>
            dispatch({ type: 'TOGGLE_SUBTASK', payload: { cardId, subtaskId } }),
        [dispatch]
    );

    const deleteSubtask = useCallback(
        (cardId: string, subtaskId: string) =>
            dispatch({ type: 'DELETE_SUBTASK', payload: { cardId, subtaskId } }),
        [dispatch]
    );

    // ─── New: Comment Action ──────────────────────────────────
    const addComment = useCallback(
        (cardId: string, text: string, author: string) =>
            dispatch({ type: 'ADD_COMMENT', payload: { cardId, text, author } }),
        [dispatch]
    );

    return {
        state,
        dispatch,
        addBoard,
        deleteBoard,
        setActiveBoard,
        addColumn,
        deleteColumn,
        addCard,
        editCard,
        deleteCard,
        moveCard,
        reorderCard,
        addSubtask,
        toggleSubtask,
        deleteSubtask,
        addComment,
    };
};
