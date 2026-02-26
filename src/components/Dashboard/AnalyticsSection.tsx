import React from 'react';
import { motion } from 'framer-motion';
import { useBoardActions } from '../../hooks/useBoardActions';
import { StatCard } from '../ui/StatCard';

export const AnalyticsSection: React.FC = () => {
    const { state } = useBoardActions();
    const activeBoard = state.boards.find((b) => b.id === state.activeBoardId);

    const allCards = Object.values(state.cards);
    const totalTasks = allCards.length;

    // Count by column status
    let doneTasks = 0;
    let inProgress = 0;
    let todoTasks = 0;

    if (activeBoard) {
        activeBoard.columns.forEach((col) => {
            const t = col.title.toLowerCase();
            if (t.includes('done') || t.includes('complete')) {
                doneTasks += col.cardIds.length;
            } else if (t.includes('progress') || t.includes('doing') || t.includes('review')) {
                inProgress += col.cardIds.length;
            } else {
                todoTasks += col.cardIds.length;
            }
        });
    }

    const boardTasks = activeBoard
        ? activeBoard.columns.reduce((s, c) => s + c.cardIds.length, 0)
        : totalTasks;

    const completionRate = boardTasks > 0 ? Math.round((doneTasks / boardTasks) * 100) : 0;

    const stats = [
        {
            label: 'Total Tasks',
            value: boardTasks,
            icon: '📋',
            accent: 'from-violet-500 to-indigo-500',
            trend: `${state.boards.length} boards`,
            trendUp: true,
        },
        {
            label: 'In Progress',
            value: inProgress,
            icon: '⚡',
            accent: 'from-blue-500 to-cyan-500',
            progress: boardTasks > 0 ? Math.round((inProgress / boardTasks) * 100) : 0,
        },
        {
            label: 'Completed',
            value: doneTasks,
            icon: '✓',
            accent: 'from-emerald-500 to-green-500',
            trend: `${completionRate}% done`,
            trendUp: true,
            progress: completionRate,
        },
        {
            label: 'Completion Rate',
            value: `${completionRate}%`,
            icon: '📈',
            accent: 'from-amber-500 to-orange-500',
            progress: completionRate,
        },
    ];

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 px-8 pt-6 pb-2"
        >
            {stats.map((stat, i) => (
                <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08, duration: 0.3 }}
                >
                    <StatCard {...stat} />
                </motion.div>
            ))}
        </motion.div>
    );
};
