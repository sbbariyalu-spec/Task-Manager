import React, { memo, useState } from 'react';
import {
    SortableContext,
    verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { useDroppable } from '@dnd-kit/core';
import { AnimatePresence } from 'framer-motion';
import type { Column as ColumnType } from '../../types';
import { useBoardActions } from '../../hooks/useBoardActions';
import { Card } from '../Card/Card';
import { AddCardModal } from '../Modals/AddCardModal';
import clsx from 'clsx';

interface ColumnProps {
    column: ColumnType;
    boardId: string;
}

const ColumnComponent: React.FC<ColumnProps> = ({ column, boardId }) => {
    const { state } = useBoardActions();
    const [showAddCard, setShowAddCard] = useState(false);

    const { setNodeRef, isOver } = useDroppable({
        id: column.id,
        data: { type: 'column', columnId: column.id },
    });

    const cards = column.cardIds
        .map((id) => state.cards[id])
        .filter(Boolean);

    return (
        <div className="w-[340px] min-w-[340px] flex flex-col max-h-full">
            {/* Header */}
            <div className="flex items-center gap-2.5 px-2 mb-4">
                <span className="text-[0.7rem] font-bold text-text-secondary uppercase tracking-[0.1em]">{column.title}</span>
                <span className="text-[0.65rem] text-text-muted bg-bg-surface px-2 py-0.5 rounded-full font-semibold border border-border">
                    {cards.length}
                </span>
                <div className="ml-auto flex items-center gap-1">
                    <button
                        className="w-7 h-7 flex items-center justify-center rounded-lg text-text-muted hover:text-text-secondary hover:bg-bg-hover text-base transition-all cursor-pointer bg-transparent border-0 font-light"
                        onClick={() => setShowAddCard(true)}
                        title="Add task"
                    >+</button>
                    <button
                        className="w-7 h-7 flex items-center justify-center rounded-lg text-text-muted hover:text-text-secondary hover:bg-bg-hover text-sm transition-all cursor-pointer bg-transparent border-0"
                        title="Options"
                    >⋯</button>
                </div>
            </div>

            {/* Drop Zone Body */}
            <SortableContext items={column.cardIds} strategy={verticalListSortingStrategy}>
                <div
                    ref={setNodeRef}
                    className={clsx(
                        'flex-1 overflow-y-auto flex flex-col gap-3 min-h-[56px] rounded-2xl p-1.5 transition-all duration-150',
                        isOver
                            ? 'bg-accent-green-muted outline outline-2 outline-dashed outline-accent-green/30'
                            : ''
                    )}
                >
                    <AnimatePresence mode="popLayout">
                        {cards.length === 0 ? (
                            <div className={clsx(
                                'flex items-center justify-center min-h-[64px] border border-dashed rounded-2xl text-[0.75rem] transition-all',
                                isOver
                                    ? 'border-accent-green/40 text-accent-green'
                                    : 'border-border text-text-muted'
                            )}>
                                {isOver ? '↓ Drop here' : 'No tasks yet'}
                            </div>
                        ) : (
                            cards.map((card) => (
                                <Card key={card.id} card={card} columnId={column.id} boardId={boardId} />
                            ))
                        )}
                    </AnimatePresence>
                </div>
            </SortableContext>

            {/* Add New Task */}
            <button
                className="w-full mt-3 py-3 flex items-center justify-center gap-2 rounded-2xl bg-transparent border border-dashed border-border text-text-muted text-[0.75rem] font-medium cursor-pointer transition-all hover:bg-bg-surface hover:border-border-strong hover:text-text-secondary tracking-wide"
                onClick={() => setShowAddCard(true)}
            >
                + Add New Task
            </button>

            {showAddCard && (
                <AddCardModal boardId={boardId} columnId={column.id} onClose={() => setShowAddCard(false)} />
            )}
        </div>
    );
};

export const Column = memo(ColumnComponent);
