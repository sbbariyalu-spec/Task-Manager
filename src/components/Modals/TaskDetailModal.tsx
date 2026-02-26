import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useBoardActions } from '../../hooks/useBoardActions';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../ui/Button';
import type { Card } from '../../types';
import clsx from 'clsx';

interface TaskDetailModalProps {
    card: Card;
    boardId: string;
    columnId: string;
    onClose: () => void;
}

const priorityConfig: Record<string, { label: string; bg: string; text: string }> = {
    high: { label: 'High', bg: 'bg-priority-high-bg', text: 'text-priority-high' },
    medium: { label: 'Medium', bg: 'bg-priority-medium-bg', text: 'text-priority-medium' },
    low: { label: 'Low', bg: 'bg-priority-low-bg', text: 'text-priority-low' },
};

const formatDate = (iso: string): string => {
    const d = new Date(iso);
    return d.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
};

const formatRelative = (iso: string): string => {
    const diff = Date.now() - new Date(iso).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return 'just now';
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    const days = Math.floor(hrs / 24);
    return `${days}d ago`;
};

export const TaskDetailModal: React.FC<TaskDetailModalProps> = ({ card, boardId, columnId, onClose }) => {
    const { editCard, deleteCard, addSubtask, toggleSubtask, deleteSubtask, addComment, state } = useBoardActions();
    const { user } = useAuth();
    const liveCard = state.cards[card.id] ?? card;

    const [title, setTitle] = useState(liveCard.title);
    const [description, setDescription] = useState(liveCard.description);
    const [priority, setPriority] = useState<Card['priority']>(liveCard.priority);
    const [newSubtask, setNewSubtask] = useState('');
    const [commentText, setCommentText] = useState('');
    const [activeTab, setActiveTab] = useState<'subtasks' | 'comments'>('subtasks');

    const commentInputRef = useRef<HTMLTextAreaElement>(null);

    const handleSave = () => {
        if (!title.trim()) return;
        editCard(card.id, { title: title.trim(), description: description.trim(), priority });
    };

    const handleAddSubtask = () => {
        if (!newSubtask.trim()) return;
        addSubtask(card.id, newSubtask.trim());
        setNewSubtask('');
    };

    const handleAddComment = () => {
        if (!commentText.trim()) return;
        addComment(card.id, commentText.trim(), user?.name ?? 'Unknown');
        setCommentText('');
    };

    useEffect(() => {
        const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
        window.addEventListener('keydown', k);
        return () => window.removeEventListener('keydown', k);
    }, [onClose]);

    const totalSubtasks = liveCard.subtasks?.length ?? 0;
    const doneSubtasks = liveCard.subtasks?.filter((s) => s.done).length ?? 0;
    const progress = totalSubtasks > 0 ? Math.round((doneSubtasks / totalSubtasks) * 100) : 0;
    const pri = priorityConfig[priority] ?? priorityConfig.medium;

    return (
        <div
            className="fixed inset-0 bg-[var(--bg-overlay)] flex items-start justify-center z-[1000] animate-fade-in p-5 pt-[5vh] overflow-y-auto"
            onClick={(e) => { if (e.target === e.currentTarget) { handleSave(); onClose(); } }}
        >
            <motion.div
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.97 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                className="bg-bg-secondary border border-border-strong rounded-2xl w-full max-w-[640px] shadow-lg overflow-hidden"
            >
                {/* Header */}
                <div className="flex items-center justify-between px-6 pt-5 pb-3">
                    <div className="flex items-center gap-2">
                        <span className={clsx('text-[0.65rem] font-semibold px-2 py-0.5 rounded-md', pri.bg, pri.text)}>
                            {pri.label}
                        </span>
                        <span className="text-[0.6rem] text-text-muted">📅 {formatDate(liveCard.createdAt)}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <button
                            className="text-[0.65rem] text-text-muted hover:text-priority-high bg-transparent border-0 cursor-pointer px-2 py-1 rounded-lg hover:bg-priority-high-bg transition-all"
                            onClick={() => { deleteCard(boardId, columnId, card.id); onClose(); }}
                        >Delete</button>
                        <button
                            className="w-7 h-7 flex items-center justify-center rounded-lg text-text-muted hover:text-text-secondary hover:bg-bg-hover bg-transparent border-0 cursor-pointer text-sm transition-all"
                            onClick={() => { handleSave(); onClose(); }}
                        >✕</button>
                    </div>
                </div>

                {/* Title */}
                <div className="px-6 pb-2">
                    <input
                        className="w-full bg-transparent border-0 text-lg font-bold text-text-primary outline-none placeholder:text-text-muted"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        onBlur={handleSave}
                        placeholder="Task title..."
                    />
                </div>

                {/* Description */}
                <div className="px-6 pb-4">
                    <textarea
                        className="w-full bg-bg-surface border border-border rounded-xl text-sm text-text-secondary p-3 outline-none resize-none placeholder:text-text-muted focus:border-border-active transition-colors font-sans"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        onBlur={handleSave}
                        placeholder="Add a description..."
                        rows={3}
                    />
                </div>

                {/* Priority Selector */}
                <div className="px-6 pb-4">
                    <span className="block text-xs font-semibold text-text-secondary mb-1.5">Priority</span>
                    <div className="flex gap-1.5">
                        {(['low', 'medium', 'high'] as Card['priority'][]).map((p) => (
                            <button
                                key={p}
                                className={clsx(
                                    'flex-1 py-1.5 px-2.5 border rounded-xl text-xs font-medium text-center cursor-pointer transition-all',
                                    priority === p
                                        ? p === 'high' ? 'bg-priority-high text-white border-transparent'
                                            : p === 'medium' ? 'bg-priority-medium text-[#1a1a1a] border-transparent'
                                                : 'bg-priority-low text-[#1a1a1a] border-transparent'
                                        : 'bg-bg-surface text-text-tertiary border-border hover:border-border-active hover:text-text-secondary'
                                )}
                                onClick={() => { setPriority(p); setTimeout(handleSave, 0); }}
                            >
                                {p.charAt(0).toUpperCase() + p.slice(1)}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Progress Summary */}
                {totalSubtasks > 0 && (
                    <div className="px-6 pb-4">
                        <div className="flex items-center gap-2 mb-1.5">
                            <span className="text-xs font-semibold text-text-secondary">Progress</span>
                            <span className="text-[0.6rem] text-text-muted font-medium">{doneSubtasks}/{totalSubtasks} ({progress}%)</span>
                        </div>
                        <div className="w-full h-2 bg-bg-surface rounded-full overflow-hidden">
                            <motion.div
                                className="h-full rounded-full bg-accent-green"
                                initial={{ width: 0 }}
                                animate={{ width: `${progress}%` }}
                                transition={{ duration: 0.5 }}
                            />
                        </div>
                    </div>
                )}

                {/* Tabs: Subtasks / Comments */}
                <div className="px-6 border-b border-border">
                    <div className="flex gap-0">
                        {(['subtasks', 'comments'] as const).map((tab) => (
                            <button
                                key={tab}
                                className={clsx(
                                    'px-4 py-2.5 text-xs font-semibold capitalize border-b-2 -mb-[1px] cursor-pointer bg-transparent transition-all',
                                    activeTab === tab
                                        ? 'text-text-primary border-accent'
                                        : 'text-text-muted border-transparent hover:text-text-secondary'
                                )}
                                onClick={() => setActiveTab(tab)}
                            >
                                {tab} {tab === 'subtasks' && totalSubtasks > 0 ? `(${doneSubtasks}/${totalSubtasks})` : tab === 'comments' && (liveCard.comments?.length ?? 0) > 0 ? `(${liveCard.comments.length})` : ''}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Tab Content */}
                <div className="px-6 py-4 max-h-[40vh] overflow-y-auto">
                    <AnimatePresence mode="wait">
                        {activeTab === 'subtasks' ? (
                            <motion.div key="subtasks" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.1 }}>
                                {/* Subtask list */}
                                <div className="flex flex-col gap-1 mb-3">
                                    {(liveCard.subtasks ?? []).map((sub) => (
                                        <div key={sub.id} className="flex items-center gap-2.5 py-1.5 px-2 rounded-lg hover:bg-bg-surface group transition-colors">
                                            <button
                                                className={clsx(
                                                    'w-4.5 h-4.5 rounded-md border-2 flex items-center justify-center cursor-pointer transition-all flex-shrink-0 bg-transparent',
                                                    sub.done ? 'border-accent-green bg-accent-green-muted' : 'border-border-strong hover:border-accent'
                                                )}
                                                onClick={() => toggleSubtask(card.id, sub.id)}
                                            >
                                                {sub.done && <span className="text-accent-green text-[0.55rem]">✓</span>}
                                            </button>
                                            <span className={clsx('text-sm flex-1', sub.done ? 'line-through text-text-muted' : 'text-text-primary')}>{sub.title}</span>
                                            <button
                                                className="opacity-0 group-hover:opacity-100 text-text-muted hover:text-priority-high text-xs bg-transparent border-0 cursor-pointer transition-opacity"
                                                onClick={() => deleteSubtask(card.id, sub.id)}
                                            >✕</button>
                                        </div>
                                    ))}
                                </div>

                                {/* Add subtask */}
                                <div className="flex gap-2">
                                    <input
                                        className="flex-1 bg-bg-surface border border-border rounded-xl px-3 py-2 text-sm text-text-primary outline-none placeholder:text-text-muted focus:border-border-active transition-colors font-sans"
                                        placeholder="Add a subtask..."
                                        value={newSubtask}
                                        onChange={(e) => setNewSubtask(e.target.value)}
                                        onKeyDown={(e) => { if (e.key === 'Enter') handleAddSubtask(); }}
                                    />
                                    <Button variant="primary" size="sm" onClick={handleAddSubtask}>Add</Button>
                                </div>
                            </motion.div>
                        ) : (
                            <motion.div key="comments" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.1 }}>
                                {/* Comment list */}
                                <div className="flex flex-col gap-3 mb-4">
                                    {(liveCard.comments ?? []).length === 0 ? (
                                        <div className="py-6 text-center text-xs text-text-muted">No comments yet. Be the first to comment!</div>
                                    ) : (
                                        (liveCard.comments ?? []).map((comment) => (
                                            <div key={comment.id} className="flex gap-2.5">
                                                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-400 to-indigo-500 flex items-center justify-center text-[0.45rem] text-white font-bold flex-shrink-0 mt-0.5">
                                                    {comment.author.charAt(0).toUpperCase()}
                                                </div>
                                                <div className="flex-1">
                                                    <div className="flex items-baseline gap-2 mb-0.5">
                                                        <span className="text-xs font-semibold text-text-primary">{comment.author}</span>
                                                        <span className="text-[0.6rem] text-text-muted">{formatRelative(comment.createdAt)}</span>
                                                    </div>
                                                    <p className="text-sm text-text-secondary leading-relaxed">{comment.text}</p>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>

                                {/* Add comment */}
                                <div className="flex gap-2">
                                    <textarea
                                        ref={commentInputRef}
                                        className="flex-1 bg-bg-surface border border-border rounded-xl px-3 py-2 text-sm text-text-primary outline-none placeholder:text-text-muted focus:border-border-active transition-colors resize-none font-sans"
                                        placeholder="Write a comment..."
                                        value={commentText}
                                        onChange={(e) => setCommentText(e.target.value)}
                                        onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleAddComment(); } }}
                                        rows={2}
                                    />
                                    <Button variant="primary" size="sm" onClick={handleAddComment} className="self-end">Send</Button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </motion.div>
        </div>
    );
};
