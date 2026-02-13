import { useState, useEffect, useCallback, useRef } from 'react';
import { Process, SimulationState, AlgorithmType } from './types';

const COLORS = ['#06B6D4', '#8B5CF6', '#10B981', '#F59E0B', '#EC4899', '#6366F1'];

export function useSimulation() {
    const [state, setState] = useState<SimulationState>({
        processes: [],
        currentTime: 0,
        isRunning: false,
        algorithm: 'FCFS',
        timeQuantum: 2,
        metrics: { cpuUtilization: 0, throughput: 0, averageWaitingTime: 0, averageTurnaroundTime: 0 },
        completedProcesses: []
    });

    const timerRef = useRef<number | null>(null);

    const addProcess = useCallback((burstTime: number, priority: number = 1) => {
        setState(prev => {
            const newProcess: Process = {
                id: prev.processes.length + prev.completedProcesses.length + 1,
                burstTime,
                arrivalTime: prev.currentTime,
                priority,
                remainingTime: burstTime,
                state: 'READY',
                color: COLORS[(prev.processes.length + prev.completedProcesses.length) % COLORS.length]
            };
            return { ...prev, processes: [...prev.processes, newProcess] };
        });
    }, []);

    const step = useCallback(() => {
        setState(prev => {
            if (prev.processes.length === 0) return { ...prev, currentTime: prev.currentTime + 1 };

            const current = { ...prev };
            let readyProcesses = current.processes.filter(p => p.state === 'READY' || p.state === 'RUNNING');

            // Simple FCFS for now, logic needs expansion for other algos
            let activeProcessIndex = -1;

            if (current.algorithm === 'FCFS') {
                activeProcessIndex = 0; // First in list
            }

            // If no process is ready but list not empty (future arrivals), just tick time
            if (activeProcessIndex === -1 && readyProcesses.length === 0) {
                return { ...current, currentTime: current.currentTime + 1 };
            }

            const activeProcess = { ...current.processes[activeProcessIndex] };
            activeProcess.state = 'RUNNING';
            activeProcess.remainingTime -= 1;

            const newProcesses = [...current.processes];

            if (activeProcess.remainingTime <= 0) {
                activeProcess.state = 'COMPLETED';
                activeProcess.completionTime = current.currentTime + 1;

                // Calculate metrics for this process
                activeProcess.turnaroundTime = activeProcess.completionTime - activeProcess.arrivalTime;
                activeProcess.waitingTime = activeProcess.turnaroundTime - activeProcess.burstTime;

                const completed = [...current.completedProcesses, activeProcess];
                newProcesses.shift(); // Remove from active list

                // Update global metrics
                const totalWait = completed.reduce((sum, p) => sum + (p.waitingTime || 0), 0);
                const totalTurnaround = completed.reduce((sum, p) => sum + (p.turnaroundTime || 0), 0);

                return {
                    ...current,
                    processes: newProcesses,
                    completedProcesses: completed,
                    currentTime: current.currentTime + 1,
                    metrics: {
                        ...current.metrics,
                        averageWaitingTime: totalWait / completed.length,
                        averageTurnaroundTime: totalTurnaround / completed.length
                    }
                };
            } else {
                newProcesses[activeProcessIndex] = activeProcess;
                return {
                    ...current,
                    processes: newProcesses,
                    currentTime: current.currentTime + 1
                };
            }
        });
    }, []);

    useEffect(() => {
        if (state.isRunning) {
            timerRef.current = window.setInterval(step, 1000); // 1 sec tick for visibility
        } else if (timerRef.current) {
            clearInterval(timerRef.current);
        }
        return () => {
            if (timerRef.current) clearInterval(timerRef.current);
        };
    }, [state.isRunning, step]);

    const toggleSimulation = () => setState(prev => ({ ...prev, isRunning: !prev.isRunning }));
    const resetSimulation = () => setState(prev => ({ ...prev, processes: [], completedProcesses: [], currentTime: 0, isRunning: false, metrics: { cpuUtilization: 0, throughput: 0, averageWaitingTime: 0, averageTurnaroundTime: 0 } }));

    return { state, addProcess, toggleSimulation, resetSimulation };
}
