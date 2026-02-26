import React, { memo, useState } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { motion } from 'framer-motion';
import type { Card as CardType } from '../../types';
import { useBoardActions } from '../../hooks/useBoardActions';
import { TaskDetailModal } from '../Modals/TaskDetailModal';
import clsx from 'clsx';

interface CardProps {
    card: CardType;
    columnId: string;
    boardId: string;
}

const formatDate = (iso: string): string => {
    const d = new Date(iso);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

const priorityConfig: Record<string, { label: string; bg: string; text: string; dot: string }> = {
    high: { label: 'High', bg: 'bg-priority-high-bg', text: 'text-priority-high', dot: 'bg-priority-high' },
    medium: { label: 'Medium', bg: 'bg-priority-medium-bg', text: 'text-priority-medium', dot: 'bg-priority-medium' },
    low: { label: 'Low', bg: 'bg-priority-low-bg', text: 'text-priority-low', dot: 'bg-priority-low' },
};

const CardComponent: React.FC<CardProps> = ({ card, columnId, boardId }) => {
    const { deleteCard } = useBoardActions();
    const [showDetail, setShowDetail] = useState(false);

    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({
        id: card.id,
        data: { type: 'card', card, columnId },
    });

    const style: React.CSSProperties = {
        transform: CSS.Transform.toString(transform),
        transition,
    };

    const priority = priorityConfig[card.priority] ?? priorityConfig.medium;
    const totalSubtasks = card.subtasks?.length ?? 0;
    const doneSubtasks = card.subtasks?.filter((s) => s.done).length ?? 0;
    const progress = totalSubtasks > 0 ? Math.round((doneSubtasks / totalSubtasks) * 100) : 0;

    return (
        <>
            <motion.div
                ref={setNodeRef}
                style={style}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: isDragging ? 0.35 : 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                whileHover={isDragging ? undefined : { y: -2 }}
                transition={{ layout: { duration: 0.18 }, duration: 0.15 }}
                className={clsx(
                    'group relative cursor-grab active:cursor-grabbing select-none',
                    'bg-card-bg rounded-2xl',
                    'border border-[var(--card-border)]',
                    'shadow-[var(--shadow-card)]',
                    'hover:shadow-[var(--shadow-sm)]',
                    'hover:border-border-strong',
                    'transition-[box-shadow,border-color] duration-150',
                    isDragging && 'pointer-events-none'
                )}
                {...attributes}
                {...listeners}
            >
                {/* Inner padding wrapper — generous spacing */}
                <div className="px-5 pt-4 pb-4">

                    {/* Top row: Priority + Date */}
                    <div className="flex items-center justify-between mb-3.5">
                        <span className={clsx(
                            'inline-flex items-center gap-1.5 text-[0.68rem] font-semibold px-2 py-1 rounded-lg tracking-wide',
                            priority.bg, priority.text
                        )}>
                            <span className={clsx('w-1.5 h-1.5 rounded-full', priority.dot)} />
                            {priority.label}
                        </span>
                        <span className="text-[0.65rem] text-text-muted tabular-nums tracking-wide">
                            {formatDate(card.createdAt)}
                        </span>
                    </div>

                    {/* Title */}
                    <h3
                        className="text-[0.9rem] font-bold text-text-primary leading-[1.35] mb-2 cursor-pointer hover:text-accent transition-colors duration-100 tracking-[-0.01em]"
                        onClick={(e) => { e.stopPropagation(); setShowDetail(true); }}
                        onPointerDown={(e) => e.stopPropagation()}
                    >
                        {card.title}
                    </h3>

                    {/* Description */}
                    {card.description && (
                        <p className="text-[0.78rem] text-text-tertiary leading-[1.6] line-clamp-2 mb-4">
                            {card.description}
                        </p>
                    )}

                    {/* Progress bar */}
                    {totalSubtasks > 0 && (
                        <div className="flex items-center gap-3 mb-4">
                            <div className="flex-1 h-[3px] bg-bg-surface rounded-full overflow-hidden">
                                <motion.div
                                    className="h-full rounded-full bg-accent-green"
                                    initial={{ width: 0 }}
                                    animate={{ width: `${progress}%` }}
                                    transition={{ duration: 0.5, ease: 'easeOut', delay: 0.05 }}
                                />
                            </div>
                            <span className="text-[0.65rem] text-text-muted font-medium tabular-nums">
                                {doneSubtasks}/{totalSubtasks}
                            </span>
                        </div>
                    )}

                    {/* Footer */}
                    <div className="flex items-center justify-between pt-1 border-t border-border/50">
                        {/* Avatar */}
                        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 ring-2 ring-[var(--card-bg)] flex items-center justify-center text-[0.5rem] text-white font-bold mt-1">
                            U
                        </div>

                        <div className="flex items-center gap-3 text-[0.65rem] text-text-muted mt-1">
                            {(card.comments?.length ?? 0) > 0 && (
                                <span className="flex items-center gap-1">
                                    <svg width="11" height="11" viewBox="0 0 16 16" fill="currentColor" className="opacity-50">
                                        <path d="M2 2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4l-3 3V2z" />
                                    </svg>
                                    {card.comments.length}
                                </span>
                            )}
                            {totalSubtasks > 0 && (
                                <span className="flex items-center gap-1">
                                    <svg width="11" height="11" viewBox="0 0 16 16" fill="currentColor" className="opacity-50">
                                        <path d="M14 1H2a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1zM6.5 11.5l-3-3 1.06-1.06L6.5 9.38l4.94-4.94L12.5 5.5l-6 6z" />
                                    </svg>
                                    {doneSubtasks}/{totalSubtasks}
                                </span>
                            )}

                            {/* Action buttons */}
                            <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity ml-1">
                                <button
                                    className="w-6 h-6 flex items-center justify-center rounded-lg text-text-muted hover:text-text-secondary hover:bg-bg-hover bg-transparent border-0 cursor-pointer transition-all"
                                    onClick={(e) => { e.stopPropagation(); setShowDetail(true); }}
                                    onPointerDown={(e) => e.stopPropagation()}
                                    title="Edit"
                                >
                                    <svg width="11" height="11" viewBox="0 0 16 16" fill="currentColor">
                                        <path d="M12.854.146a.5.5 0 0 0-.707 0L10.5 1.793 14.207 5.5l1.647-1.646a.5.5 0 0 0 0-.708l-3-3zM9.793 2.5 3.293 9H3.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.207l6.5-6.5zm-7.468 7.468A.5.5 0 0 1 6 13.5V13h-.5a.5.5 0 0 1-.5-.5V12h-.5a.5.5 0 0 1-.5-.5V11h-.5a.5.5 0 0 1-.5-.5V10h-.5a.499.499 0 0 1-.175-.032l-.179.178a.5.5 0 0 0-.11.168l-2 5a.5.5 0 0 0 .65.65l5-2a.5.5 0 0 0 .168-.11l.178-.178z" />
                                    </svg>
                                </button>
                                <button
                                    className="w-6 h-6 flex items-center justify-center rounded-lg text-text-muted hover:text-priority-high hover:bg-priority-high-bg bg-transparent border-0 cursor-pointer transition-all"
                                    onClick={(e) => { e.stopPropagation(); deleteCard(boardId, columnId, card.id); }}
                                    onPointerDown={(e) => e.stopPropagation()}
                                    title="Delete"
                                >
                                    <svg width="11" height="11" viewBox="0 0 16 16" fill="currentColor">
                                        <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0V6z" />
                                        <path fillRule="evenodd" d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1v1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4H4.118zM2.5 3V2h11v1h-11z" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>

            {showDetail && (
                <TaskDetailModal
                    card={card}
                    boardId={boardId}
                    columnId={columnId}
                    onClose={() => setShowDetail(false)}
                />
            )}
        </>
    );
};

export const Card = memo(CardComponent);
