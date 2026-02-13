import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Activity, GraduationCap } from 'lucide-react';
import { cn } from '../../lib/utils'; // Keep the path relative to where this file will be

interface LayoutProps {
    children: React.ReactNode;
    onNavigate?: (page: 'landing' | 'simulation') => void;
}

export function Layout({ children, onNavigate }: LayoutProps) {
    return (
        <div className="min-h-screen bg-primary text-white font-sans selection:bg-accent1 selection:text-white overflow-x-hidden">
            <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-lg border-b border-white/5 bg-primary/80 h-16 flex items-center justify-between px-6 lg:px-12">
                <div className="flex items-center gap-3 cursor-pointer" onClick={() => onNavigate?.('landing')}>
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-accent1 to-accent2 flex items-center justify-center shadow-lg shadow-accent1/20">
                        <Cpu className="text-white w-6 h-6" />
                    </div>
                    <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                        KernelCraft
                    </span>
                </div>

                <div className="flex gap-8 text-sm font-medium text-gray-400">
                    <button onClick={() => onNavigate?.('simulation')} className="hover:text-accent1 transition-colors flex items-center gap-2">
                        <Activity className="w-4 h-4" /> Simulation
                    </button>
                    <button className="hover:text-accent1 transition-colors flex items-center gap-2">
                        <GraduationCap className="w-4 h-4" /> Mastery
                    </button>
                </div>
            </nav>

            <main className="pt-24 px-6 lg:px-12 max-w-7xl mx-auto pb-20">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    {children}
                </motion.div>
            </main>

            <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden">
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-accent1/10 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-accent2/10 rounded-full blur-[120px]" />
            </div>
        </div>
    );
}
