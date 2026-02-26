import React from 'react';
import clsx from 'clsx';

interface BadgeProps {
    variant: 'high' | 'medium' | 'low' | 'default';
    children: React.ReactNode;
    className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ variant, children, className }) => {
    return (
        <span
            className={clsx(
                'inline-flex items-center px-2 py-0.5 rounded-md text-[0.625rem] font-bold uppercase tracking-wide',
                variant === 'high' && 'bg-priority-high-bg text-priority-high',
                variant === 'medium' && 'bg-priority-medium-bg text-priority-medium',
                variant === 'low' && 'bg-priority-low-bg text-priority-low',
                variant === 'default' && 'bg-bg-wash text-text-tertiary',
                className
            )}
        >
            {children}
        </span>
    );
};
