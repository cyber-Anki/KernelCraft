import React from 'react';
import { Layout } from '../components/layout/Layout';
import { CyberButton } from '../components/ui/CyberButton';
import { GlassCard } from '../components/ui/GlassCard';
import { Play, TrendingUp, Network } from 'lucide-react';

interface LandingPageProps {
    onNavigate?: (page: 'landing' | 'simulation') => void;
}

function LandingPage({ onNavigate }: LandingPageProps) {
    return (
        <Layout onNavigate={onNavigate}>
            <div className="flex flex-col items-center justify-center text-center mt-20 mb-32">
                <span className="inline-block px-4 py-1.5 rounded-full bg-accent1/10 text-accent1 text-sm font-medium mb-6 border border-accent1/20">
                    v1.0.0 Now Available
                </span>
                <h1 className="text-6xl md:text-7xl font-bold tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60">
                    Master the kernel. <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent1 to-accent2">
                        Control the machine.
                    </span>
                </h1>
                <p className="text-xl text-gray-400 max-w-2xl mb-10 leading-relaxed">
                    The interactive OS simulation engine designed for deep understanding.
                    Visualize schedulers, optimize throughput, and unlock advanced algorithms.
                </p>

                <div className="flex items-center gap-4">
                    <CyberButton size="lg" icon={<Play className="fill-current w-4 h-4 ml-1" />} onClick={() => onNavigate?.('simulation')}>
                        Start Simulation
                    </CyberButton>
                    <CyberButton variant="secondary" size="lg">
                        View Concepts
                    </CyberButton>
                </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
                <GlassCard hoverEffect>
                    <div className="w-12 h-12 rounded-lg bg-accent1/20 flex items-center justify-center mb-4 text-accent1">
                        <Play className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">Interactive Runtime</h3>
                    <p className="text-gray-400">
                        Real-time visualization of process queues, context switching overheads, and CPU bursts.
                    </p>
                </GlassCard>

                <GlassCard hoverEffect>
                    <div className="w-12 h-12 rounded-lg bg-accent2/20 flex items-center justify-center mb-4 text-accent2">
                        <TrendingUp className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">Adaptive Mastery</h3>
                    <p className="text-gray-400">
                        The system learns from you. Difficulty scales dynamically as you prove your optimization skills.
                    </p>
                </GlassCard>

                <GlassCard hoverEffect>
                    <div className="w-12 h-12 rounded-lg bg-emerald-500/20 flex items-center justify-center mb-4 text-emerald-400">
                        <Network className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">Concept Graph</h3>
                    <p className="text-gray-400">
                        Unlock new scheduling algorithms (Round Robin, SJF, MLQ) by mastering fundamental concepts.
                    </p>
                </GlassCard>
            </div>
        </Layout>
    );
}

export default LandingPage;
