import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Process } from './types';
import { GlassCard } from '../../components/ui/GlassCard';
import { Cpu } from 'lucide-react';

interface CPUVisualizerProps {
    activeProcess?: Process;
}

export function CPUVisualizer({ activeProcess }: CPUVisualizerProps) {
    return (
        <GlassCard className="relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10">
                <Cpu className="w-32 h-32" />
            </div>

            <h3 className="text-lg font-semibold mb-6 flex items-center gap-2 relative z-10">
                <Cpu className="w-5 h-5 text-accent2" /> CPU Core 0
            </h3>

            <div className="flex items-center justify-center py-8 relative z-10">
                <AnimatePresence mode="wait">
                    {activeProcess ? (
                        <motion.div
                            key={activeProcess.id}
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.8, opacity: 0, y: 20 }}
                            className="w-48 h-48 rounded-full flex flex-col items-center justify-center relative"
                        >
                            <div
                                className="absolute inset-0 rounded-full opacity-20 blur-xl animate-pulse"
                                style={{ backgroundColor: activeProcess.color }}
                            />
                            <div
                                className="absolute inset-0 rounded-full border-4 border-dashed animate-[spin_10s_linear_infinite]"
                                style={{ borderColor: activeProcess.color }}
                            />

                            <span className="text-4xl font-bold font-mono mb-2">P{activeProcess.id}</span>
                            <span className="text-sm text-gray-400 uppercase tracking-widest">Processing</span>
                        </motion.div>
                    ) : (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="w-48 h-48 rounded-full border-4 border-white/5 flex items-center justify-center"
                        >
                            <span className="text-gray-600 font-mono animate-pulse">IDLE</span>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </GlassCard>
    );
}
