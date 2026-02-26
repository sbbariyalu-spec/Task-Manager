import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useSidebar } from './AppLayout';
import { useTheme } from '../../context/ThemeContext';
import clsx from 'clsx';

const railItems = [
    { to: '/dashboard', icon: '⊞', label: 'Dashboard' },
    { to: '/activity', icon: '◎', label: 'Activity' },
    { to: '/settings', icon: '⚙', label: 'Settings' },
];

export const IconRail: React.FC = () => {
    const { toggle } = useSidebar();
    const { theme, toggleTheme } = useTheme();
    const location = useLocation();

    const handleTheme = () => {
        document.documentElement.classList.add('theme-transitioning');
        toggleTheme();
        setTimeout(() => document.documentElement.classList.remove('theme-transitioning'), 400);
    };

    return (
        <div className="fixed top-0 left-0 bottom-0 w-[56px] bg-bg-rail border-r border-border flex flex-col items-center z-50">
            {/* Logo */}
            <div className="w-9 h-9 mt-4 mb-6 flex items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 text-white text-sm font-extrabold shadow-sm cursor-pointer"
                onClick={toggle}
                title="Toggle sidebar"
            >
                T
            </div>

            {/* Nav */}
            <nav className="flex flex-col items-center gap-1 flex-1">
                {railItems.map((item) => {
                    const isActive = location.pathname.startsWith(item.to);
                    return (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            className={clsx(
                                'w-10 h-10 flex items-center justify-center rounded-xl text-base transition-all no-underline',
                                isActive
                                    ? 'bg-accent text-white shadow-sm'
                                    : 'text-text-muted hover:text-text-secondary hover:bg-bg-hover'
                            )}
                            title={item.label}
                        >
                            {item.icon}
                        </NavLink>
                    );
                })}
            </nav>

            {/* Bottom */}
            <div className="flex flex-col items-center gap-2 mb-4">
                <button
                    className="w-10 h-10 flex items-center justify-center rounded-xl text-sm text-text-muted hover:text-text-secondary hover:bg-bg-hover transition-all cursor-pointer border-0 bg-transparent"
                    onClick={handleTheme}
                    title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                >
                    {theme === 'dark' ? '☀️' : '🌙'}
                </button>
            </div>
        </div>
    );
};
