import React, { forwardRef } from 'react';
import clsx from 'clsx';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    id?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(({ label, id, className, ...props }, ref) => {
    return (
        <div>
            {label && (
                <label htmlFor={id} className="block text-xs font-semibold text-text-secondary mb-1.5 tracking-wide">
                    {label}
                </label>
            )}
            <input
                ref={ref}
                id={id}
                className={clsx(
                    'w-full px-3.5 py-2.5 bg-bg-surface border border-border rounded-lg text-text-primary text-sm font-sans',
                    'transition-all duration-100 placeholder:text-text-muted',
                    'focus:outline-none focus:border-border-active focus:shadow-[var(--shadow-glow)]',
                    className
                )}
                {...props}
            />
        </div>
    );
});

Input.displayName = 'Input';

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
    label?: string;
    id?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(({ label, id, className, ...props }, ref) => {
    return (
        <div>
            {label && (
                <label htmlFor={id} className="block text-xs font-semibold text-text-secondary mb-1.5 tracking-wide">
                    {label}
                </label>
            )}
            <textarea
                ref={ref}
                id={id}
                className={clsx(
                    'w-full px-3.5 py-2.5 bg-bg-surface border border-border rounded-lg text-text-primary text-sm font-sans resize-y min-h-[76px]',
                    'transition-all duration-100 placeholder:text-text-muted',
                    'focus:outline-none focus:border-border-active focus:shadow-[var(--shadow-glow)]',
                    className
                )}
                {...props}
            />
        </div>
    );
});

Textarea.displayName = 'Textarea';
