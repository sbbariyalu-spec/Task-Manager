import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useBoardActions } from '../../hooks/useBoardActions';
import clsx from 'clsx';

export const CommandPalette: React.FC = () => {
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState('');
    const inputRef = useRef<HTMLInputElement>(null);
    const { state, setActiveBoard } = useBoardActions();
    const navigate = useNavigate();

    // Global keyboard shortcut: Ctrl+K or Cmd+K
    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 's')) {
                e.preventDefault();
                setOpen((o) => !o);
            }
            if (e.key === 'Escape') setOpen(false);
        };
        window.addEventListener('keydown', handler);
        return () => window.removeEventListener('keydown', handler);
    }, []);

    useEffect(() => {
        if (open) {
            setQuery('');
            setTimeout(() => inputRef.current?.focus(), 50);
        }
    }, [open]);

    // Build search results
    const results = useMemo(() => {
        const q = query.toLowerCase().trim();
        const items: { type: 'board' | 'card'; label: string; detail?: string; action: () => void }[] = [];

        // Boards
        state.boards.forEach((board) => {
            if (!q || board.name.toLowerCase().includes(q)) {
                items.push({
                    type: 'board',
                    label: board.name,
                    detail: `${board.columns.reduce((s, c) => s + c.cardIds.length, 0)} tasks`,
                    action: () => {
                        setActiveBoard(board.id);
                        navigate(`/board/${board.id}`);
                        setOpen(false);
                    },
                });
            }
        });

        // Cards
        Object.values(state.cards).forEach((card) => {
            if (!q || card.title.toLowerCase().includes(q) || card.description.toLowerCase().includes(q)) {
                // Find which board
                const board = state.boards.find((b) =>
                    b.columns.some((c) => c.cardIds.includes(card.id))
                );
                items.push({
                    type: 'card',
                    label: card.title,
                    detail: board?.name,
                    action: () => {
                        if (board) {
                            setActiveBoard(board.id);
                            navigate(`/board/${board.id}`);
                        }
                        setOpen(false);
                    },
                });
            }
        });

        return items.slice(0, 12);
    }, [query, state, navigate, setActiveBoard]);

    if (!open) return null;

    return (
        <div
            className="fixed inset-0 bg-[var(--bg-overlay)] z-[2000] flex items-start justify-center pt-[15vh] animate-fade-in"
            onClick={(e) => { if (e.target === e.currentTarget) setOpen(false); }}
        >
            <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.98 }}
                transition={{ duration: 0.15 }}
                className="w-full max-w-[520px] bg-bg-secondary border border-border-strong rounded-2xl shadow-lg overflow-hidden"
            >
                {/* Search Input */}
                <div className="flex items-center gap-3 px-5 py-3.5 border-b border-border">
                    <span className="text-text-muted text-sm">🔍</span>
                    <input
                        ref={inputRef}
                        className="flex-1 bg-transparent border-0 outline-none text-sm text-text-primary placeholder:text-text-muted font-sans"
                        placeholder="Search tasks, projects..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                    />
                    <span className="text-[0.55rem] text-text-muted bg-bg-surface px-1.5 py-0.5 rounded font-mono border border-border">ESC</span>
                </div>

                {/* Results */}
                <div className="max-h-[45vh] overflow-y-auto py-2">
                    {results.length === 0 ? (
                        <div className="py-8 text-center text-xs text-text-muted">
                            {query ? 'No results found' : 'Type to search...'}
                        </div>
                    ) : (
                        results.map((item, i) => (
                            <button
                                key={`${item.type}-${item.label}-${i}`}
                                className="w-full flex items-center gap-3 px-5 py-2.5 text-left hover:bg-bg-hover transition-colors cursor-pointer bg-transparent border-0"
                                onClick={item.action}
                            >
                                <span className={clsx(
                                    'w-6 h-6 flex items-center justify-center rounded-lg text-xs flex-shrink-0',
                                    item.type === 'board' ? 'bg-accent-muted text-accent' : 'bg-accent-green-muted text-accent-green'
                                )}>
                                    {item.type === 'board' ? '📋' : '☑'}
                                </span>
                                <div className="flex-1 min-w-0">
                                    <div className="text-sm text-text-primary truncate">{item.label}</div>
                                    {item.detail && <div className="text-[0.6rem] text-text-muted">{item.detail}</div>}
                                </div>
                                <span className="text-[0.55rem] text-text-muted capitalize bg-bg-surface px-1.5 py-0.5 rounded border border-border">
                                    {item.type}
                                </span>
                            </button>
                        ))
                    )}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between px-5 py-2.5 border-t border-border text-[0.55rem] text-text-muted">
                    <span>⌘K to toggle</span>
                    <span>{results.length} results</span>
                </div>
            </motion.div>
        </div>
    );
};
