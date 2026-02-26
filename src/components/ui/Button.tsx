import React from 'react';
import clsx from 'clsx';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
    size?: 'sm' | 'md' | 'icon';
}

export const Button: React.FC<ButtonProps> = ({
    variant = 'primary',
    size = 'md',
    className,
    children,
    ...props
}) => {
    return (
        <button
            className={clsx(
                'inline-flex items-center justify-center gap-1.5 rounded-lg font-medium transition-all duration-150 cursor-pointer whitespace-nowrap',
                'disabled:opacity-35 disabled:cursor-not-allowed',
                size === 'sm' && 'px-3 py-1.5 text-xs',
                size === 'md' && 'px-4 py-2 text-sm',
                size === 'icon' && 'w-8 h-8 p-0 text-sm rounded-md',
                variant === 'primary' && 'bg-accent text-white shadow-sm hover:bg-accent-hover hover:shadow-md',
                variant === 'secondary' && 'bg-bg-surface text-text-secondary border border-border hover:bg-bg-elevated hover:text-text-primary hover:border-border-strong',
                variant === 'ghost' && 'bg-transparent text-text-tertiary hover:bg-bg-hover hover:text-text-secondary px-2 py-1',
                variant === 'danger' && 'bg-transparent text-priority-high hover:bg-priority-high-bg px-2 py-1',
                className
            )}
            {...props}
        >
            {children}
        </button>
    );
};
