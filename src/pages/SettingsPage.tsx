import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { PageTransition } from '../components/ui/PageTransition';
import { Button } from '../components/ui/Button';

export const SettingsPage: React.FC = () => {
    const { user, logout } = useAuth();
    const { theme, toggleTheme } = useTheme();

    const handleToggleTheme = () => {
        document.documentElement.classList.add('theme-transitioning');
        toggleTheme();
        setTimeout(() => document.documentElement.classList.remove('theme-transitioning'), 400);
    };

    return (
        <PageTransition className="p-10 max-w-2xl">
            <h1 className="text-lg font-semibold text-text-primary mb-6">Settings</h1>

            <div className="space-y-6">
                {/* Profile */}
                <div className="bg-bg-secondary border border-border rounded-xl p-6">
                    <h2 className="text-sm font-semibold text-text-primary mb-4">Profile</h2>
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-accent-muted border border-border-active flex items-center justify-center text-accent font-bold text-sm">
                            {user?.name?.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)}
                        </div>
                        <div>
                            <div className="text-sm font-medium text-text-primary">{user?.name}</div>
                            <div className="text-xs text-text-tertiary">{user?.email}</div>
                        </div>
                    </div>
                </div>

                {/* Appearance */}
                <div className="bg-bg-secondary border border-border rounded-xl p-6">
                    <h2 className="text-sm font-semibold text-text-primary mb-4">Appearance</h2>
                    <div className="flex items-center justify-between">
                        <div>
                            <div className="text-sm text-text-primary">Theme</div>
                            <div className="text-xs text-text-tertiary">
                                Currently using {theme === 'dark' ? 'Dark' : 'Light'} mode
                            </div>
                        </div>
                        <Button variant="secondary" size="sm" onClick={handleToggleTheme}>
                            {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
                        </Button>
                    </div>
                </div>

                {/* Account */}
                <div className="bg-bg-secondary border border-border rounded-xl p-6">
                    <h2 className="text-sm font-semibold text-text-primary mb-4">Account</h2>
                    <Button variant="danger" size="sm" onClick={logout}>
                        Sign out
                    </Button>
                </div>
            </div>
        </PageTransition>
    );
};
