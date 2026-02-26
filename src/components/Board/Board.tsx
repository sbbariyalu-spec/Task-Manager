import React, { useState, useCallback } from 'react';
import {
    DndContext,
    DragOverlay,
    closestCorners,
    PointerSensor,
    useSensor,
    useSensors,
    type DragStartEvent,
    type DragEndEvent,
    type DragOverEvent,
} from '@dnd-kit/core';
import { arrayMove } from '@dnd-kit/sortable';
import { motion, AnimatePresence } from 'framer-motion';
import { useBoardActions } from '../../hooks/useBoardActions';
import { Column } from '../Column/Column';
import type { Card as CardType } from '../../types';
import clsx from 'clsx';

export const Board: React.FC = () => {
    const { state, addColumn, moveCard, reorderCard } = useBoardActions();
    const [activeCard, setActiveCard] = useState<CardType | null>(null);

    const activeBoard = state.boards.find((b) => b.id === state.activeBoardId);

    const sensors = useSensors(
        useSensor(PointerSensor, { activationConstraint: { distance: 8 } })
    );

    const findColumnByCardId = useCallback(
        (cardId: string) => {
            if (!activeBoard) return null;
            return activeBoard.columns.find((col) => col.cardIds.includes(cardId)) ?? null;
        },
        [activeBoard]
    );

    const handleDragStart = useCallback(
        (event: DragStartEvent) => {
            const card = state.cards[event.active.id as string];
            if (card) setActiveCard(card);
        },
        [state.cards]
    );

    const handleDragOver = useCallback(
        (event: DragOverEvent) => {
            if (!activeBoard) return;
            const { active, over } = event;
            if (!over) return;
            const activeId = active.id as string;
            const overId = over.id as string;
            const sourceCol = findColumnByCardId(activeId);
            if (!sourceCol) return;

            // overId might be a card id or a column id (when hovering over empty column)
            let destCol = findColumnByCardId(overId);
            if (!destCol) {
                // overId is a raw column id (useDroppable uses column.id directly)
                destCol = activeBoard.columns.find((c) => c.id === overId) ?? null;
            }
            if (!destCol || sourceCol.id === destCol.id) return;

            const newIndex = destCol.cardIds.indexOf(overId);
            moveCard(activeBoard.id, sourceCol.id, destCol.id, activeId, newIndex >= 0 ? newIndex : destCol.cardIds.length);
        },
        [activeBoard, findColumnByCardId, moveCard]
    );

    const handleDragEnd = useCallback(
        (event: DragEndEvent) => {
            setActiveCard(null);
            if (!activeBoard) return;
            const { active, over } = event;
            if (!over || active.id === over.id) return;
            const activeId = active.id as string;
            const overId = over.id as string;
            const sourceCol = findColumnByCardId(activeId);
            const destCol = findColumnByCardId(overId);
            if (sourceCol && destCol && sourceCol.id === destCol.id) {
                const oldIndex = sourceCol.cardIds.indexOf(activeId);
                const newIndex = sourceCol.cardIds.indexOf(overId);
                if (oldIndex !== newIndex) {
                    const newOrder = arrayMove(sourceCol.cardIds, oldIndex, newIndex);
                    const targetIndex = newOrder.indexOf(activeId);
                    reorderCard(activeBoard.id, sourceCol.id, activeId, targetIndex);
                }
            }
        },
        [activeBoard, findColumnByCardId, reorderCard]
    );

    if (!activeBoard) {
        return (
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="flex-1 flex flex-col items-center justify-center gap-4 h-full"
            >
                <div className="text-5xl opacity-10">📋</div>
                <div className="text-sm text-text-muted text-center max-w-[300px] leading-relaxed">
                    Select a project from the sidebar or create a new one.
                </div>
            </motion.div>
        );
    }

    return (
        <div className="flex flex-col h-full">
            {/* Board Header */}
            <div className="px-10 pt-7 pb-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-text-primary tracking-tight leading-tight">{activeBoard.name}</h1>
                        <p className="text-[0.75rem] text-text-muted mt-1 tracking-wide">Manage your tasks and workflow</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="flex -space-x-2">
                            {[0, 1, 2].map(i => (
                                <div key={i} className={clsx(
                                    'w-8 h-8 rounded-full ring-2 ring-bg-primary flex items-center justify-center text-[0.5rem] font-bold text-white',
                                    i === 0 ? 'bg-violet-500' : i === 1 ? 'bg-emerald-500' : 'bg-amber-500'
                                )} />
                            ))}
                            <div className="w-8 h-8 rounded-full ring-2 ring-bg-primary bg-bg-surface flex items-center justify-center text-[0.6rem] font-semibold text-text-muted">+3</div>
                        </div>
                        <span className="text-[0.7rem] text-text-muted flex items-center gap-1.5">🔒 Private</span>
                    </div>
                </div>
            </div>

            {/* Columns */}
            <DndContext
                sensors={sensors}
                collisionDetection={closestCorners}
                onDragStart={handleDragStart}
                onDragOver={handleDragOver}
                onDragEnd={handleDragEnd}
            >
                <div className="flex gap-7 px-10 pb-8 overflow-x-auto flex-1 items-start">
                    <AnimatePresence mode="popLayout">
                        {activeBoard.columns.map((column, i) => (
                            <motion.div
                                key={column.id}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ delay: i * 0.06, duration: 0.3, ease: 'easeOut' }}
                            >
                                <Column column={column} boardId={activeBoard.id} />
                            </motion.div>
                        ))}
                    </AnimatePresence>

                    <motion.button
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="min-w-[200px] h-14 flex items-center justify-center gap-2 border border-dashed border-border rounded-2xl bg-transparent text-text-muted text-[0.75rem] font-medium cursor-pointer transition-all hover:border-border-strong hover:text-text-secondary hover:bg-bg-surface flex-shrink-0 self-start tracking-wide"
                        onClick={() => {
                            const title = prompt('Column name:');
                            if (title?.trim()) addColumn(activeBoard.id, title.trim());
                        }}
                    >
                        + Add Column
                    </motion.button>
                </div>

                <DragOverlay dropAnimation={{ duration: 180, easing: 'ease' }}>
                    {activeCard ? (
                        <div
                            className="bg-card-bg border border-accent/40 rounded-2xl px-4 py-3.5 w-[300px] cursor-grabbing"
                            style={{
                                boxShadow: '0 20px 60px rgba(0,0,0,0.35), 0 0 0 2px rgba(124,92,252,0.25)',
                                transform: 'rotate(1.5deg) scale(1.02)',
                                opacity: 0.96,
                            }}
                        >
                            <div className="flex items-center gap-2 mb-2">
                                <span className={
                                    activeCard.priority === 'high'
                                        ? 'text-[0.65rem] font-semibold px-1.5 py-0.5 rounded-md bg-priority-high-bg text-priority-high'
                                        : activeCard.priority === 'medium'
                                            ? 'text-[0.65rem] font-semibold px-1.5 py-0.5 rounded-md bg-priority-medium-bg text-priority-medium'
                                            : 'text-[0.65rem] font-semibold px-1.5 py-0.5 rounded-md bg-priority-low-bg text-priority-low'
                                }>
                                    {activeCard.priority.charAt(0).toUpperCase() + activeCard.priority.slice(1)}
                                </span>
                            </div>
                            <div className="text-[0.875rem] font-semibold text-text-primary leading-snug">{activeCard.title}</div>
                        </div>
                    ) : null}
                </DragOverlay>
            </DndContext>
        </div>
    );
};
