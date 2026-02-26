import React, { useState } from 'react';
import { useBoardContext } from '../../context/BoardContext';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../ui/Button';
import { InviteMemberModal } from '../Modals/InviteMemberModal';

export const Header: React.FC = () => {
    const { state } = useBoardContext();
    const { user, logout } = useAuth();
    const [showInvite, setShowInvite] = useState(false);
    const [showProfile, setShowProfile] = useState(false);

    const activeBoard = state.boards.find((b) => b.id === state.activeBoardId);
    const initials = user?.name
        ?.split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2) ?? '?';

    return (
        <>
            <header className="h-14 flex items-center justify-between px-6 border-b border-border bg-bg-primary/80 backdrop-blur-md sticky top-0 z-30">
                {/* Left: Breadcrumb */}
                <div className="flex items-center gap-2 text-sm">
                    <span className="text-text-muted">Projects</span>
                    {activeBoard && (
                        <>
                            <span className="text-text-muted/40">›</span>
                            <span className="text-text-primary font-semibold">{activeBoard.name}</span>
                        </>
                    )}
                </div>

                {/* Right */}
                <div className="flex items-center gap-3">
                    {/* Last update */}
                    <span className="text-[0.65rem] text-text-muted hidden md:block">
                        ● Last update on {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>

                    {/* Invite Member — opens InviteMemberModal */}
                    <Button variant="primary" size="sm" onClick={() => setShowInvite(true)}>
                        + Invite Member
                    </Button>

                    {/* Profile */}
                    <div className="relative">
                        <button
                            className="flex items-center gap-2 py-1 px-1.5 rounded-xl cursor-pointer transition-all hover:bg-bg-hover border-0 bg-transparent"
                            onClick={() => setShowProfile(!showProfile)}
                        >
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-400 to-indigo-500 flex items-center justify-center text-[0.6rem] font-bold text-white ring-2 ring-border">
                                {initials}
                            </div>
                        </button>

                        {showProfile && (
                            <>
                                <div className="fixed inset-0 z-40" onClick={() => setShowProfile(false)} />
                                <div className="absolute right-0 top-full mt-1.5 w-48 bg-bg-secondary border border-border rounded-xl shadow-lg z-50 py-1 animate-fade-in">
                                    <div className="px-3 py-2.5 border-b border-border">
                                        <div className="text-xs font-semibold text-text-primary">{user?.name}</div>
                                        <div className="text-[0.65rem] text-text-muted mt-0.5">{user?.email}</div>
                                    </div>
                                    <button
                                        className="w-full text-left px-3 py-2 text-xs text-priority-high hover:bg-bg-hover transition-colors cursor-pointer border-0 bg-transparent"
                                        onClick={logout}
                                    >
                                        Sign out
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </header>

            {showInvite && (
                <InviteMemberModal
                    boardName={activeBoard?.name}
                    onClose={() => setShowInvite(false)}
                />
            )}
        </>
    );
};
