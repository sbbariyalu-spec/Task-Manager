import React, { useState, useEffect, useRef } from 'react';
import { useBoardActions } from '../../hooks/useBoardActions';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { IconButton } from '../ui/IconButton';
import type { Board } from '../../types';
import clsx from 'clsx';

interface AddBoardModalProps {
    onClose: () => void;
}

export const AddBoardModal: React.FC<AddBoardModalProps> = ({ onClose }) => {
    const { addBoard } = useBoardActions();
    const [name, setName] = useState('');
    const [boardType, setBoardType] = useState<Board['type']>('team');
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => { inputRef.current?.focus(); }, []);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim()) return;
        addBoard(name.trim(), boardType);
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
                    <span className="text-[0.95rem] font-semibold text-text-primary tracking-tight">Create Project</span>
                    <IconButton label="Close" variant="ghost" onClick={onClose}>✕</IconButton>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="px-6 pb-6 flex flex-col gap-4">
                        <Input ref={inputRef} id="board-name" label="Project Name" placeholder="e.g. Monicca - SaaS Product..." value={name} onChange={(e) => setName(e.target.value)} required />

                        {/* Board Type */}
                        <div>
                            <span className="block text-xs font-semibold text-text-secondary mb-1.5">Type</span>
                            <div className="flex gap-1.5">
                                {(['team', 'personal'] as Board['type'][]).map((t) => (
                                    <button
                                        key={t}
                                        type="button"
                                        className={clsx(
                                            'flex-1 py-1.5 px-2.5 border rounded-xl text-xs font-medium text-center cursor-pointer transition-all capitalize',
                                            boardType === t
                                                ? 'bg-accent text-white border-transparent'
                                                : 'bg-bg-surface text-text-tertiary border-border hover:border-border-active hover:text-text-secondary'
                                        )}
                                        onClick={() => setBoardType(t)}
                                    >
                                        {t}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                    <div className="flex justify-end gap-2 px-6 py-4 border-t border-border">
                        <Button type="button" variant="ghost" onClick={onClose}>Cancel</Button>
                        <Button type="submit" variant="primary">Create Project</Button>
                    </div>
                </form>
            </div>
        </div>
    );
};
