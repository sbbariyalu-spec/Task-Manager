import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import clsx from 'clsx';
import { motion } from 'framer-motion';
import { useBoardActions } from '../../hooks/useBoardActions';
import { useSidebar } from './AppLayout';
import { IconButton } from '../ui/IconButton';
import { Button } from '../ui/Button';
import { AddBoardModal } from '../Modals/AddBoardModal';

const navItems = [
    { to: '/dashboard', icon: '⊞', label: 'My Tasks' },
    { to: '/activity', icon: '◎', label: 'Activity' },
    { to: '/settings', icon: '⚙', label: 'Settings' },
];

export const Sidebar: React.FC = () => {
    const { state, setActiveBoard, deleteBoard } = useBoardActions();
    const { collapsed, toggle } = useSidebar();
    const [showAddBoard, setShowAddBoard] = useState(false);
    const navigate = useNavigate();
    const totalCards = Object.keys(state.cards).length;

    return (
        <>
            <motion.aside
                className={clsx(
                    'fixed top-[54px] left-0 bottom-0 flex flex-col z-40',
                    'bg-bg-secondary border-r border-border',
                    'backdrop-blur-xl bg-opacity-95',
                    'transition-[width] duration-300 ease-in-out overflow-hidden'
                )}
                style={{ width: collapsed ? 'var(--sidebar-collapsed)' : 'var(--sidebar-width)' }}
            >
                {/* Collapse Toggle */}
                <button
                    onClick={toggle}
                    className="absolute top-3 right-2 w-6 h-6 flex items-center justify-center rounded-md text-text-muted hover:text-text-secondary hover:bg-bg-hover transition-all text-xs cursor-pointer"
                    title={collapsed ? 'Expand' : 'Collapse'}
                >
                    {collapsed ? '»' : '«'}
                </button>

                {/* ─── Nav ─────────────────────────────────────────── */}
                <nav className="p-3 pt-10 flex flex-col gap-1.5">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            className={({ isActive }) =>
                                clsx(
                                    'flex items-center gap-2.5 py-2 rounded-xl transition-all duration-150 text-sm font-medium no-underline border',
                                    collapsed ? 'px-0 justify-center' : 'px-3.5',
                                    isActive
                                        ? 'bg-accent-muted border-border-active text-text-primary shadow-[var(--shadow-glow)]'
                                        : 'bg-bg-surface/50 border-border text-text-tertiary hover:bg-bg-surface hover:border-border-strong hover:text-text-secondary'
                                )
                            }
                        >
                            <span className="text-sm w-5 text-center flex-shrink-0">{item.icon}</span>
                            {!collapsed && <span className="flex-1">{item.label}</span>}
                            {!collapsed && item.to === '/dashboard' && (
                                <span className="text-[0.6rem] text-text-muted bg-bg-elevated px-1.5 py-0.5 rounded-md font-semibold tabular-nums border border-border">
                                    {totalCards}
                                </span>
                            )}
                        </NavLink>
                    ))}
                </nav>

                {/* ─── Boards Section ─────────────────────────────── */}
                {!collapsed && (
                    <>
                        <div className="text-[0.625rem] font-bold text-text-muted uppercase tracking-widest px-5 pt-5 pb-1">
                            Boards
                        </div>

                        <div className="px-3 flex-1 flex flex-col gap-1.5 overflow-y-auto">
                            {state.boards.length === 0 ? (
                                <div className="py-8 px-4 text-center text-xs text-text-muted leading-relaxed">
                                    No boards yet.<br />Create one to get started.
                                </div>
                            ) : (
                                state.boards.map((board) => {
                                    const count = board.columns.reduce((s, c) => s + c.cardIds.length, 0);
                                    const isActive = board.id === state.activeBoardId;
                                    return (
                                        <div
                                            key={board.id}
                                            className={clsx(
                                                'flex items-center gap-2.5 py-2 px-3.5 rounded-xl cursor-pointer transition-all duration-150 text-sm font-medium group border',
                                                isActive
                                                    ? 'bg-accent-muted border-border-active text-text-primary shadow-[var(--shadow-glow)]'
                                                    : 'bg-bg-surface/50 border-border text-text-tertiary hover:bg-bg-surface hover:border-border-strong hover:text-text-secondary'
                                            )}
                                            onClick={() => {
                                                setActiveBoard(board.id);
                                                navigate(`/board/${board.id}`);
                                            }}
                                        >
                                            <span className="text-text-muted font-bold text-[0.7rem] w-5 text-center flex-shrink-0">#</span>
                                            <span className="flex-1 truncate">{board.name}</span>
                                            <span className="text-[0.6rem] text-text-muted bg-bg-elevated px-1.5 py-0.5 rounded-md font-semibold tabular-nums border border-border">
                                                {count}
                                            </span>
                                            <div className="opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
                                                <IconButton
                                                    label="Delete"
                                                    variant="danger"
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        if (confirm(`Delete "${board.name}"?`)) deleteBoard(board.id);
                                                    }}
                                                >
                                                    ✕
                                                </IconButton>
                                            </div>
                                        </div>
                                    );
                                })
                            )}
                        </div>
                    </>
                )}

                {/* ─── Bottom ─────────────────────────────────────── */}
                <div className="p-2 border-t border-border mt-auto">
                    {collapsed ? (
                        <button
                            onClick={() => setShowAddBoard(true)}
                            className="w-full h-9 flex items-center justify-center rounded-lg text-text-muted hover:bg-bg-surface hover:text-text-secondary transition-all cursor-pointer text-sm"
                            title="New Board"
                        >
                            +
                        </button>
                    ) : (
                        <Button variant="secondary" size="sm" className="w-full justify-center" onClick={() => setShowAddBoard(true)}>
                            + New Board
                        </Button>
                    )}
                </div>
            </motion.aside>

            {showAddBoard && <AddBoardModal onClose={() => setShowAddBoard(false)} />}
        </>
    );
};
