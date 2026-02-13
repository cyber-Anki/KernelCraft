import React, { useEffect } from 'react';
import { Layout } from '../components/layout/Layout';
import { useSimulation } from '../features/simulation/useSimulation';
import { ControlPanel } from '../features/simulation/ControlPanel';
import { ProcessList } from '../features/simulation/ProcessList';
import { CPUVisualizer } from '../features/simulation/CPUVisualizer';
import { StatsPanel } from '../features/simulation/StatsPanel';

interface SimulationPageProps {
    onNavigate: (page: 'landing' | 'simulation') => void;
}

function SimulationPage({ onNavigate }: SimulationPageProps) {
    const { state, addProcess, toggleSimulation, resetSimulation } = useSimulation();

    // Auto-start for immediate feedback
    useEffect(() => {
        // toggleSimulation(); 
        // addProcess(5);
    }, []);

    const activeProcess = state.processes.find(p => p.state === 'RUNNING');

    return (
        <Layout onNavigate={onNavigate}>
            <div className="space-y-6">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                            Simulation Engine
                        </h1>
                        <p className="text-gray-400">Algorithm: <span className="text-accent1 font-mono">First-Come, First-Served (FCFS)</span></p>
                    </div>
                </div>

                <ControlPanel
                    isRunning={state.isRunning}
                    onToggle={toggleSimulation}
                    onReset={resetSimulation}
                    onAddProcess={() => addProcess(Math.floor(Math.random() * 8) + 2)}
                    currentTime={state.currentTime}
                />

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 space-y-6">
                        <StatsPanel metrics={state.metrics} />
                        <CPUVisualizer activeProcess={activeProcess} />
                    </div>

                    <div className="lg:col-span-1">
                        <ProcessList processes={state.processes} />
                    </div>
                </div>
            </div>
        </Layout>
    );
}

export default SimulationPage;
