export type ProcessState = 'READY' | 'RUNNING' | 'COMPLETED' | 'WAITING';

export interface Process {
    id: number;
    burstTime: number;
    arrivalTime: number;
    priority: number;
    remainingTime: number;
    state: ProcessState;
    completionTime?: number;
    waitingTime?: number;
    turnaroundTime?: number;
    color: string;
}

export interface SimulationMetrics {
    cpuUtilization: number;
    throughput: number;
    averageWaitingTime: number;
    averageTurnaroundTime: number;
}

export type AlgorithmType = 'FCFS' | 'SJF' | 'RoundRobin' | 'Priority';

export interface SimulationState {
    processes: Process[];
    currentTime: number;
    isRunning: boolean;
    algorithm: AlgorithmType;
    timeQuantum: number; // For RR
    metrics: SimulationMetrics;
    completedProcesses: Process[];
}
