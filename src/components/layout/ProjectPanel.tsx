import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import clsx from 'clsx';
import { useBoardActions } from '../../hooks/useBoardActions';
import { useSidebar } from './AppLayout';
import { AddBoardModal } from '../Modals/AddBoardModal';

export const ProjectPanel: React.FC = () => {
    const { state, setActiveBoard, deleteBoard } = useBoardActions();
    const { collapsed } = useSidebar();
    const [showAddBoard, setShowAddBoard] = useState(false);
    const [filter, setFilter] = useState<'team' | 'personal'>('team');
    const navigate = useNavigate();

    const filteredBoards = state.boards.filter((b) => b.type === filter);

    return (
        <>
            <motion.aside
                className={clsx(
                    'fixed top-0 bottom-0 flex flex-col z-40',
                    'bg-bg-secondary border-r border-border',
                    'overflow-hidden'
                )}
                style={{ left: 'var(--rail-width)' }}
                animate={{ width: collapsed ? 0 : 260 }}
                transition={{ duration: 0.25, ease: 'easeInOut' }}
            >
                <div className="min-w-[260px] flex flex-col h-full">
                    {/* Header */}
                    <div className="px-6 pt-6 pb-4">
                        <h2 className="text-[0.8rem] font-bold text-text-primary tracking-tight">Projects</h2>
                    </div>

                    {/* Team / Personal Toggle */}
                    <div className="px-5 mb-4">
                        <div className="flex bg-bg-surface rounded-xl p-0.5">
                            {(['team', 'personal'] as const).map((f) => (
                                <button
                                    key={f}
                                    className={clsx(
                                        'flex-1 py-2 text-[0.7rem] font-semibold rounded-[10px] border-0 cursor-pointer transition-all capitalize tracking-wide',
                                        filter === f
                                            ? 'bg-bg-elevated text-text-primary shadow-sm'
                                            : 'bg-transparent text-text-muted hover:text-text-secondary'
                                    )}
                                    onClick={() => setFilter(f)}
                                >
                                    {f === 'team' ? 'Team' : 'Personal'}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Search — opens Command Palette on click */}
                    <div className="px-5 mb-5">
                        <button
                            type="button"
                            className="w-full flex items-center gap-2.5 bg-bg-surface border border-border rounded-xl px-3.5 py-2.5 cursor-pointer hover:border-border-strong hover:bg-bg-elevated transition-all text-left"
                            onClick={() => {
                                window.dispatchEvent(
                                    new KeyboardEvent('keydown', { key: 'k', ctrlKey: true, bubbles: true })
                                );
                            }}
                        >
                            <svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor" className="text-text-muted flex-shrink-0">
                                <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.099zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z" />
                            </svg>
                            <span className="text-text-muted text-[0.72rem] flex-1">Search tasks & projects...</span>
                            <span className="text-[0.6rem] text-text-muted bg-bg-elevated px-1.5 py-0.5 rounded font-mono border border-border">⌘K</span>
                        </button>
                    </div>

                    {/* Section Label */}
                    <div className="px-6 mb-2">
                        <span className="text-[0.6rem] font-bold text-text-muted uppercase tracking-[0.12em]">
                            {filter === 'team' ? 'Team Projects' : 'Personal Projects'}
                        </span>
                    </div>

                    {/* Board List */}
                    <div className="flex-1 overflow-y-auto px-4 flex flex-col gap-1.5">
                        {filteredBoards.length === 0 ? (
                            <div className="py-10 px-4 text-center text-[0.75rem] text-text-muted leading-relaxed">
                                No {filter} projects yet.
                            </div>
                        ) : (
                            filteredBoards.map((board) => {
                                const count = board.columns.reduce((s, c) => s + c.cardIds.length, 0);
                                const isActive = board.id === state.activeBoardId;
                                return (
                                    <div
                                        key={board.id}
                                        className={clsx(
                                            'flex items-center gap-3 py-2.5 px-3.5 rounded-xl cursor-pointer transition-all text-[0.8rem] group',
                                            isActive
                                                ? 'bg-accent-muted text-text-primary'
                                                : 'text-text-tertiary hover:bg-bg-surface hover:text-text-secondary'
                                        )}
                                        onClick={() => {
                                            setActiveBoard(board.id);
                                            navigate(`/board/${board.id}`);
                                        }}
                                    >
                                        <span className="text-text-muted font-bold text-[0.7rem]">#</span>
                                        <span className="flex-1 truncate font-medium">{board.name}</span>
                                        <span className={clsx(
                                            'w-6 h-6 flex items-center justify-center rounded-full text-[0.6rem] font-bold',
                                            isActive
                                                ? 'bg-accent text-white'
                                                : 'bg-accent-green-muted text-accent-green'
                                        )}>
                                            {count}
                                        </span>
                                        <button
                                            className="opacity-0 group-hover:opacity-100 transition-opacity text-text-muted hover:text-priority-high text-xs bg-transparent border-0 cursor-pointer p-1"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                if (confirm(`Delete "${board.name}"?`)) deleteBoard(board.id);
                                            }}
                                        >
                                            ✕
                                        </button>
                                    </div>
                                );
                            })
                        )}
                    </div>

                    {/* Bottom */}
                    <div className="p-4 border-t border-border">
                        <button
                            className="w-full py-2.5 flex items-center justify-center gap-2 rounded-xl bg-bg-surface border border-border text-text-secondary text-[0.75rem] font-medium cursor-pointer transition-all hover:bg-bg-elevated hover:border-border-strong tracking-wide"
                            onClick={() => setShowAddBoard(true)}
                        >
                            + New Project
                        </button>
                    </div>
                </div>
            </motion.aside>

            {showAddBoard && <AddBoardModal onClose={() => setShowAddBoard(false)} />}
        </>
    );
};
