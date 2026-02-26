import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

export const ThemeToggle: React.FC<{ className?: string }> = ({ className }) => {
    const { theme, toggleTheme } = useTheme();
    const isDark = theme === 'dark';

    const handleToggle = () => {
        document.documentElement.classList.add('theme-transitioning');
        toggleTheme();
        setTimeout(() => document.documentElement.classList.remove('theme-transitioning'), 400);
    };

    return (
        <button
            onClick={handleToggle}
            className={`relative w-14 h-7 rounded-full cursor-pointer transition-colors duration-300 border-0 p-0 focus:outline-none ${isDark
                    ? 'bg-[#1e1e2a] shadow-[inset_0_1px_3px_rgba(0,0,0,0.4)]'
                    : 'bg-[#e0e7ff] shadow-[inset_0_1px_3px_rgba(0,0,0,0.08)]'
                } ${className || ''}`}
            aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
            title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
        >
            {/* Stars in dark mode */}
            <motion.div
                className="absolute top-1.5 left-2 flex gap-0.5"
                animate={{ opacity: isDark ? 1 : 0 }}
                transition={{ duration: 0.2 }}
            >
                <div className="w-0.5 h-0.5 bg-yellow-200/60 rounded-full" />
                <div className="w-[3px] h-[3px] bg-yellow-200/40 rounded-full mt-1" />
                <div className="w-0.5 h-0.5 bg-yellow-200/50 rounded-full mt-2" />
            </motion.div>

            {/* Knob */}
            <motion.div
                className={`absolute top-[3px] w-[22px] h-[22px] rounded-full shadow-md flex items-center justify-center ${isDark
                        ? 'bg-[#2a2a3e]'
                        : 'bg-white'
                    }`}
                animate={{ x: isDark ? 28 : 3 }}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            >
                {/* Sun / Moon Icon */}
                <motion.div
                    className="relative w-3.5 h-3.5"
                    animate={{ rotate: isDark ? 0 : 180 }}
                    transition={{ duration: 0.4, ease: 'easeInOut' }}
                >
                    {/* Moon */}
                    <motion.svg
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        className="absolute inset-0 w-full h-full text-indigo-300"
                        animate={{ opacity: isDark ? 1 : 0, scale: isDark ? 1 : 0.5 }}
                        transition={{ duration: 0.2 }}
                    >
                        <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                    </motion.svg>

                    {/* Sun */}
                    <motion.svg
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        className="absolute inset-0 w-full h-full text-amber-500"
                        animate={{ opacity: isDark ? 0 : 1, scale: isDark ? 0.5 : 1 }}
                        transition={{ duration: 0.2 }}
                    >
                        <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
                    </motion.svg>
                </motion.div>
            </motion.div>

            {/* Cloud in light mode */}
            <motion.div
                className="absolute top-2 right-2.5 flex gap-0.5"
                animate={{ opacity: isDark ? 0 : 1 }}
                transition={{ duration: 0.2 }}
            >
                <div className="w-1 h-1 bg-blue-300/40 rounded-full" />
                <div className="w-1.5 h-1.5 bg-blue-300/30 rounded-full -mt-0.5" />
            </motion.div>
        </button>
    );
};
