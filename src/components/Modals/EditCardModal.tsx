import React, { useState, useEffect, useRef } from 'react';
import { useBoardActions } from '../../hooks/useBoardActions';
import { Button } from '../ui/Button';
import { Input, Textarea } from '../ui/Input';
import { IconButton } from '../ui/IconButton';
import type { Card } from '../../types';
import clsx from 'clsx';

interface EditCardModalProps {
    card: Card;
    onClose: () => void;
}

export const EditCardModal: React.FC<EditCardModalProps> = ({ card, onClose }) => {
    const { editCard } = useBoardActions();
    const [title, setTitle] = useState(card.title);
    const [description, setDescription] = useState(card.description);
    const [priority, setPriority] = useState<Card['priority']>(card.priority);
    const titleRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        titleRef.current?.focus();
        titleRef.current?.select();
    }, []);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim()) return;
        editCard(card.id, { title: title.trim(), description: description.trim(), priority });
        onClose();
    };

    const handleBackdropClick = (e: React.MouseEvent) => {
        if (e.target === e.currentTarget) onClose();
    };

    useEffect(() => {
        const handleKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
        window.addEventListener('keydown', handleKey);
        return () => window.removeEventListener('keydown', handleKey);
    }, [onClose]);

    return (
        <div
            className="fixed inset-0 bg-[var(--bg-overlay)] flex items-center justify-center z-[1000] animate-fade-in p-5"
            onClick={handleBackdropClick}
        >
            <div className="bg-bg-secondary border border-border-strong rounded-2xl w-full max-w-[440px] shadow-lg animate-slide-up overflow-hidden">
                <div className="flex items-center justify-between px-6 pt-6 pb-4">
                    <span className="text-[0.95rem] font-semibold text-text-primary tracking-tight">Edit Card</span>
                    <IconButton label="Close" variant="ghost" onClick={onClose}>✕</IconButton>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="px-6 pb-6 flex flex-col gap-4">
                        <Input ref={titleRef} id="edit-card-title" label="Title" placeholder="Enter card title..." value={title} onChange={(e) => setTitle(e.target.value)} required />
                        <Textarea id="edit-card-desc" label="Description" placeholder="Add a description..." value={description} onChange={(e) => setDescription(e.target.value)} rows={3} />
                        <div>
                            <span className="block text-xs font-semibold text-text-secondary mb-1.5">Priority</span>
                            <div className="flex gap-1.5">
                                {(['low', 'medium', 'high'] as Card['priority'][]).map((p) => (
                                    <button
                                        key={p}
                                        type="button"
                                        className={clsx(
                                            'flex-1 py-1.5 px-2.5 border rounded-md text-xs font-medium text-center cursor-pointer transition-all',
                                            priority === p
                                                ? p === 'high' ? 'bg-priority-high text-white border-transparent'
                                                    : p === 'medium' ? 'bg-priority-medium text-[#1a1a1a] border-transparent'
                                                        : 'bg-priority-low text-[#1a1a1a] border-transparent'
                                                : 'bg-bg-surface text-text-tertiary border-border hover:border-border-active hover:text-text-secondary'
                                        )}
                                        onClick={() => setPriority(p)}
                                    >
                                        {p.charAt(0).toUpperCase() + p.slice(1)}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                    <div className="flex justify-end gap-2 px-6 py-4 border-t border-border">
                        <Button type="button" variant="ghost" onClick={onClose}>Cancel</Button>
                        <Button type="submit" variant="primary">Save Changes</Button>
                    </div>
                </form>
            </div>
        </div>
    );
};
