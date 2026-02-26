import React from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

interface StatCardProps {
    label: string;
    value: string | number;
    icon: string;
    accent: string;         // Tailwind gradient class e.g. "from-violet-500 to-indigo-500"
    trend?: string;         // e.g. "+12%" or "−3%"
    trendUp?: boolean;
    progress?: number;      // 0-100 for mini progress bar
}

export const StatCard: React.FC<StatCardProps> = ({
    label,
    value,
    icon,
    accent,
    trend,
    trendUp,
    progress,
}) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className={clsx(
                'relative overflow-hidden rounded-2xl p-5',
                'bg-bg-secondary/80 backdrop-blur-sm',
                'border border-border',
                'shadow-[var(--shadow-card)]',
                'hover:shadow-[var(--shadow-sm)] hover:border-border-strong',
                'transition-all duration-200 group'
            )}
        >
            {/* Gradient accent stripe */}
            <div className={clsx('absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r', accent)} />

            <div className="flex items-start justify-between mb-3">
                <div className="text-xs font-medium text-text-tertiary uppercase tracking-wider">{label}</div>
                <div className="text-lg opacity-50 group-hover:opacity-80 transition-opacity">{icon}</div>
            </div>

            <div className="text-2xl font-bold text-text-primary tracking-tight mb-1">{value}</div>

            {trend && (
                <div className={clsx(
                    'text-xs font-medium',
                    trendUp ? 'text-priority-low' : 'text-priority-high'
                )}>
                    {trend} <span className="text-text-muted">vs last week</span>
                </div>
            )}

            {progress !== undefined && (
                <div className="mt-3 h-1 bg-bg-elevated rounded-full overflow-hidden">
                    <motion.div
                        className={clsx('h-full rounded-full bg-gradient-to-r', accent)}
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
                    />
                </div>
            )}
        </motion.div>
    );
};
