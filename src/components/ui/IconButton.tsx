import React from 'react';
import clsx from 'clsx';

interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    label: string;
    variant?: 'ghost' | 'danger';
}

export const IconButton: React.FC<IconButtonProps> = ({
    label,
    variant = 'ghost',
    className,
    children,
    ...props
}) => {
    return (
        <button
            aria-label={label}
            title={label}
            className={clsx(
                'w-7 h-7 inline-flex items-center justify-center rounded-md text-sm transition-all duration-100 cursor-pointer',
                variant === 'ghost' && 'text-text-tertiary hover:bg-bg-hover hover:text-text-secondary',
                variant === 'danger' && 'text-priority-high hover:bg-priority-high-bg',
                className
            )}
            {...props}
        >
            {children}
        </button>
    );
};
