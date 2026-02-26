import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Board } from '../components/Board/Board';
import { useBoardActions } from '../hooks/useBoardActions';
import { PageTransition } from '../components/ui/PageTransition';

export const BoardPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const { state, setActiveBoard } = useBoardActions();

    // Sync URL board ID with state
    useEffect(() => {
        if (id && id !== state.activeBoardId) {
            const boardExists = state.boards.some((b) => b.id === id);
            if (boardExists) {
                setActiveBoard(id);
            }
        }
    }, [id, state.activeBoardId, state.boards, setActiveBoard]);

    return (
        <PageTransition className="h-[calc(100vh-54px)]">
            <Board />
        </PageTransition>
    );
};
