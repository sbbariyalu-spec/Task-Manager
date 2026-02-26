import React, { useState, createContext, useContext } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Header } from '../Header/Header';
import { IconRail } from './IconRail';
import { ProjectPanel } from './ProjectPanel';
import { CommandPalette } from '../ui/CommandPalette';

interface SidebarContextType { collapsed: boolean; toggle: () => void }
const SidebarContext = createContext<SidebarContextType>({ collapsed: false, toggle: () => { } });
export const useSidebar = () => useContext(SidebarContext);

export const AppLayout: React.FC = () => {
    const [collapsed, setCollapsed] = useState(false);
    const location = useLocation();

    return (
        <SidebarContext.Provider value={{ collapsed, toggle: () => setCollapsed((c) => !c) }}>
            <div className="flex h-screen overflow-hidden bg-bg-app">
                {/* Command Palette (global, renders on Ctrl+K) */}
                <CommandPalette />

                {/* Icon Rail — always visible */}
                <IconRail />

                {/* Project Panel — collapsible */}
                <ProjectPanel />

                {/* Main */}
                <div
                    className="flex-1 flex flex-col min-w-0 transition-[margin] duration-300"
                    style={{ marginLeft: collapsed ? 'var(--rail-width)' : 'calc(var(--rail-width) + var(--sidebar-width))' }}
                >
                    <Header />
                    <main className="flex-1 overflow-y-auto overflow-x-hidden">
                        <AnimatePresence mode="wait">
                            <Outlet key={location.pathname} />
                        </AnimatePresence>
                    </main>
                </div>
            </div>
        </SidebarContext.Provider>
    );
};
