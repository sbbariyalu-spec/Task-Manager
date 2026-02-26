import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';

interface InviteMemberModalProps {
    onClose: () => void;
    boardName?: string;
}

const ROLES = ['Admin', 'Editor', 'Viewer'] as const;

export const InviteMemberModal: React.FC<InviteMemberModalProps> = ({ onClose, boardName }) => {
    const [email, setEmail] = useState('');
    const [role, setRole] = useState<typeof ROLES[number]>('Editor');
    const [sent, setSent] = useState(false);
    const [error, setError] = useState('');
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => { inputRef.current?.focus(); }, []);
    useEffect(() => {
        const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
        window.addEventListener('keydown', k);
        return () => window.removeEventListener('keydown', k);
    }, [onClose]);

    const validateEmail = (v: string) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

    const handleSend = (e: React.FormEvent) => {
        e.preventDefault();
        if (!validateEmail(email)) {
            setError('Please enter a valid email address.');
            return;
        }
        setError('');
        setSent(true);
    };

    return (
        <div
            className="fixed inset-0 bg-[var(--bg-overlay)] flex items-center justify-center z-[1000] animate-fade-in p-5"
            onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
        >
            <motion.div
                initial={{ opacity: 0, y: 16, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.97 }}
                transition={{ duration: 0.18 }}
                className="bg-bg-secondary border border-border-strong rounded-2xl w-full max-w-[420px] shadow-[var(--shadow-sm)] overflow-hidden"
            >
                {/* Header */}
                <div className="flex items-center justify-between px-6 pt-5 pb-4 border-b border-border">
                    <div>
                        <h2 className="text-[0.95rem] font-semibold text-text-primary">Invite Member</h2>
                        {boardName && (
                            <p className="text-[0.7rem] text-text-muted mt-0.5">to <span className="text-text-secondary font-medium">{boardName}</span></p>
                        )}
                    </div>
                    <button
                        className="w-7 h-7 flex items-center justify-center rounded-lg text-text-muted hover:text-text-secondary hover:bg-bg-hover bg-transparent border-0 cursor-pointer text-sm transition-all"
                        onClick={onClose}
                    >✕</button>
                </div>

                <AnimatePresence mode="wait">
                    {sent ? (
                        <motion.div
                            key="success"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="px-6 py-10 flex flex-col items-center gap-3 text-center"
                        >
                            <div className="w-12 h-12 rounded-full bg-accent-green-muted flex items-center justify-center text-xl">✓</div>
                            <p className="text-sm font-semibold text-text-primary">Invite sent!</p>
                            <p className="text-xs text-text-muted">
                                An invitation has been sent to <span className="text-text-secondary font-medium">{email}</span> as <span className="text-text-secondary font-medium">{role}</span>.
                            </p>
                            <div className="flex gap-2 mt-2">
                                <button
                                    className="px-4 py-1.5 text-xs font-medium rounded-xl border border-border text-text-secondary hover:bg-bg-surface cursor-pointer bg-transparent transition-all"
                                    onClick={() => { setEmail(''); setSent(false); }}
                                >Invite another</button>
                                <button
                                    className="px-4 py-1.5 text-xs font-medium rounded-xl bg-accent text-white hover:bg-accent-hover cursor-pointer border-0 transition-all"
                                    onClick={onClose}
                                >Done</button>
                            </div>
                        </motion.div>
                    ) : (
                        <motion.form
                            key="form"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            onSubmit={handleSend}
                        >
                            <div className="px-6 py-5 flex flex-col gap-4">
                                {/* Email */}
                                <div>
                                    <label className="block text-xs font-semibold text-text-secondary mb-1.5">
                                        Email address
                                    </label>
                                    <input
                                        ref={inputRef}
                                        type="email"
                                        className={clsx(
                                            'w-full bg-bg-surface border rounded-xl px-3 py-2.5 text-sm text-text-primary outline-none placeholder:text-text-muted transition-colors font-sans',
                                            error ? 'border-priority-high focus:border-priority-high' : 'border-border focus:border-border-active'
                                        )}
                                        placeholder="colleague@company.com"
                                        value={email}
                                        onChange={(e) => { setEmail(e.target.value); setError(''); }}
                                    />
                                    {error && <p className="text-[0.65rem] text-priority-high mt-1">{error}</p>}
                                </div>

                                {/* Role */}
                                <div>
                                    <label className="block text-xs font-semibold text-text-secondary mb-1.5">Role</label>
                                    <div className="flex gap-1.5">
                                        {ROLES.map((r) => (
                                            <button
                                                key={r}
                                                type="button"
                                                className={clsx(
                                                    'flex-1 py-2 text-xs font-medium rounded-xl border cursor-pointer transition-all',
                                                    role === r
                                                        ? 'bg-accent text-white border-transparent'
                                                        : 'bg-bg-surface text-text-secondary border-border hover:border-border-active'
                                                )}
                                                onClick={() => setRole(r)}
                                            >{r}</button>
                                        ))}
                                    </div>
                                    <p className="text-[0.6rem] text-text-muted mt-1.5">
                                        {role === 'Admin' && 'Can manage board settings, members, and all content.'}
                                        {role === 'Editor' && 'Can create, edit, and move tasks within this board.'}
                                        {role === 'Viewer' && 'Can view tasks but cannot make any changes.'}
                                    </p>
                                </div>
                            </div>

                            <div className="flex justify-end gap-2 px-6 py-4 border-t border-border">
                                <button
                                    type="button"
                                    className="px-4 py-2 text-xs font-medium rounded-xl text-text-secondary hover:bg-bg-surface cursor-pointer bg-transparent border border-border transition-all"
                                    onClick={onClose}
                                >Cancel</button>
                                <button
                                    type="submit"
                                    className="px-5 py-2 text-xs font-semibold rounded-xl bg-accent text-white hover:bg-accent-hover cursor-pointer border-0 transition-all"
                                >Send Invite</button>
                            </div>
                        </motion.form>
                    )}
                </AnimatePresence>
            </motion.div>
        </div>
    );
};
