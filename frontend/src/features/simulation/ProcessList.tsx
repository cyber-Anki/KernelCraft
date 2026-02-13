import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Process } from './types';
import { GlassCard } from '../../components/ui/GlassCard';

interface ProcessListProps {
    processes: Process[];
}

export function ProcessList({ processes }: ProcessListProps) {
    return (
        <GlassCard className="h-full min-h-[400px]">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-accent1" /> Process Queue
            </h3>

            <div className="space-y-3">
                <AnimatePresence mode="popLayout">
                    {processes.length === 0 ? (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-gray-500 text-center py-10"
                        >
                            No active processes
                        </motion.div>
                    ) : (
                        processes.map((p) => (
                            <motion.div
                                key={p.id}
                                layout
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                className="relative overflow-hidden rounded-xl bg-white/5 border border-white/5 p-3 flex items-center gap-4"
                            >
                                <div
                                    className="w-1.5 self-stretch rounded-full"
                                    style={{ backgroundColor: p.color }}
                                />

                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center justify-between mb-1">
                                        <span className="font-mono font-bold">P{p.id}</span>
                                        <span className={`text-xs px-2 py-0.5 rounded-full ${p.state === 'RUNNING' ? 'bg-accent1/20 text-accent1 border border-accent1/20 animate-pulse' :
                                                'bg-white/10 text-gray-400'
                                            }`}>
                                            {p.state}
                                        </span>
                                    </div>

                                    <div className="relative h-1.5 bg-white/10 rounded-full overflow-hidden">
                                        <motion.div
                                            className="absolute top-0 left-0 h-full rounded-full"
                                            style={{ backgroundColor: p.color }}
                                            initial={{ width: 0 }}
                                            animate={{ width: `${(p.remainingTime / p.burstTime) * 100}%` }}
                                        />
                                    </div>
                                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                                        <span>Burst: {p.burstTime}ms</span>
                                        <span>Rem: {p.remainingTime}ms</span>
                                    </div>
                                </div>
                            </motion.div>
                        ))
                    )}
                </AnimatePresence>
            </div>
        </GlassCard>
    );
}
