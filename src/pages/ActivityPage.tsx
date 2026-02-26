import React from 'react';
import { motion } from 'framer-motion';
import { PageTransition } from '../components/ui/PageTransition';
import { useBoardContext } from '../context/BoardContext';
import clsx from 'clsx';

const actionIcons: Record<string, { icon: string; color: string; bg: string }> = {
    board_created: { icon: '📋', color: 'text-accent', bg: 'bg-accent-muted' },
    board_deleted: { icon: '🗑', color: 'text-priority-high', bg: 'bg-priority-high-bg' },
    card_created: { icon: '✚', color: 'text-accent-green', bg: 'bg-accent-green-muted' },
    card_edited: { icon: '✎', color: 'text-priority-medium', bg: 'bg-priority-medium-bg' },
    card_deleted: { icon: '✕', color: 'text-priority-high', bg: 'bg-priority-high-bg' },
    card_moved: { icon: '↔', color: 'text-status-progress', bg: 'bg-accent-muted' },
    column_created: { icon: '▐', color: 'text-accent', bg: 'bg-accent-muted' },
    column_deleted: { icon: '▐', color: 'text-priority-high', bg: 'bg-priority-high-bg' },
    comment_added: { icon: '💬', color: 'text-accent', bg: 'bg-accent-muted' },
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

const formatAction = (action: string): string => {
    return action.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
};

export const ActivityPage: React.FC = () => {
    const { state } = useBoardContext();
    const events = state.activityLog ?? [];

    return (
        <PageTransition className="flex flex-col h-full">
            <div className="px-8 pt-6 pb-4">
                <h1 className="text-xl font-bold text-text-primary tracking-tight">Activity</h1>
                <p className="text-xs text-text-muted mt-1">
                    Recent actions across all your projects ({events.length} events)
                </p>
            </div>

            <div className="flex-1 overflow-y-auto px-8 pb-8">
                {events.length === 0 ? (
                    <div className="flex flex-col items-center justify-center gap-4 py-20">
                        <div className="text-4xl opacity-10">◎</div>
                        <div className="text-sm text-text-muted text-center max-w-[300px] leading-relaxed">
                            No activity yet. Create a board or add tasks to start tracking your work.
                        </div>
                    </div>
                ) : (
                    <div className="relative">
                        {/* Timeline line */}
                        <div className="absolute left-[15px] top-4 bottom-4 w-[1px] bg-border" />

                        <div className="flex flex-col gap-0">
                            {events.map((event, i) => {
                                const cfg = actionIcons[event.action] ?? actionIcons.card_created;
                                return (
                                    <motion.div
                                        key={event.id}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: Math.min(i * 0.03, 0.5), duration: 0.2 }}
                                        className="flex items-start gap-3 py-3 relative"
                                    >
                                        {/* Icon dot */}
                                        <div className={clsx(
                                            'w-[30px] h-[30px] rounded-xl flex items-center justify-center text-xs z-10 flex-shrink-0',
                                            cfg.bg, cfg.color
                                        )}>
                                            {cfg.icon}
                                        </div>

                                        {/* Content */}
                                        <div className="flex-1 min-w-0 pt-1">
                                            <div className="flex items-baseline gap-2">
                                                <span className="text-sm font-medium text-text-primary">{formatAction(event.action)}</span>
                                                <span className="text-[0.6rem] text-text-muted flex-shrink-0">{formatRelative(event.timestamp)}</span>
                                            </div>
                                            <div className="text-xs text-text-secondary mt-0.5 truncate">{event.target}</div>
                                            {event.detail && (
                                                <div className="text-[0.65rem] text-text-muted mt-0.5 italic">{event.detail}</div>
                                            )}
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>
                )}
            </div>
        </PageTransition>
    );
};
