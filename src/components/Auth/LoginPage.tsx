import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ThemeToggle } from '../ui/ThemeToggle';

export const LoginPage: React.FC = () => {
    const { login } = useAuth();
    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        if (!email.trim()) { setError('Email is required'); return; }
        if (!password) { setError('Password is required'); return; }

        setIsSubmitting(true);
        try {
            await login({ email: email.trim(), password });
            navigate('/', { replace: true });
        } catch (err: any) {
            setError(err.message || 'Login failed. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-bg-primary p-5 relative">
            <div className="absolute top-5 right-5">
                <ThemeToggle />
            </div>

            <div className="w-full max-w-[400px] animate-fade-in">
                <div className="flex items-center justify-center gap-2.5 mb-10">
                    <div className="w-9 h-9 flex items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 text-white text-base font-extrabold shadow-sm">T</div>
                    <span className="text-xl font-extrabold text-text-primary tracking-tight">TaskFlow</span>
                </div>

                <div className="bg-bg-secondary/80 backdrop-blur-sm border border-border-strong rounded-2xl p-8 shadow-md">
                    <h1 className="text-lg font-bold text-text-primary mb-1 tracking-tight">Welcome back</h1>
                    <p className="text-sm text-text-tertiary mb-8">Sign in to your account to continue</p>

                    <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
                        {error && (
                            <div className="text-xs font-medium text-priority-high bg-priority-high-bg px-3 py-2.5 rounded-lg text-center">
                                {error}
                            </div>
                        )}
                        <div>
                            <label htmlFor="login-email" className="block text-xs font-semibold text-text-secondary mb-1.5">Email</label>
                            <input id="login-email" type="email" className="w-full px-3.5 py-2.5 bg-bg-surface border border-border rounded-lg text-text-primary text-sm font-sans transition-all placeholder:text-text-muted focus:outline-none focus:border-border-active focus:shadow-[var(--shadow-glow)]" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" autoFocus />
                        </div>
                        <div>
                            <label htmlFor="login-password" className="block text-xs font-semibold text-text-secondary mb-1.5">Password</label>
                            <input id="login-password" type="password" className="w-full px-3.5 py-2.5 bg-bg-surface border border-border rounded-lg text-text-primary text-sm font-sans transition-all placeholder:text-text-muted focus:outline-none focus:border-border-active focus:shadow-[var(--shadow-glow)]" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" />
                        </div>
                        <button
                            type="submit"
                            className="w-full py-2.5 bg-gradient-to-r from-violet-500 to-indigo-600 text-white border-none rounded-lg text-sm font-semibold cursor-pointer transition-all shadow-sm hover:shadow-md hover:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed mt-1 relative"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? <span className="invisible">Sign in</span> : 'Sign in'}
                            {isSubmitting && (
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="w-4.5 h-4.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                </div>
                            )}
                        </button>
                    </form>

                    <div className="text-center mt-6 text-sm text-text-tertiary">
                        Don't have an account?{' '}
                        <Link to="/signup" className="text-accent no-underline font-medium hover:underline">Create one</Link>
                    </div>
                </div>
            </div>
        </div>
    );
};
