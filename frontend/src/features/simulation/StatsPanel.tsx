import React from 'react';
import { SimulationMetrics } from './types';
import { GlassCard } from '../../components/ui/GlassCard';
import { BarChart, Zap, Clock, Activity } from 'lucide-react';

interface StatsPanelProps {
    metrics: SimulationMetrics;
}

export function StatsPanel({ metrics }: StatsPanelProps) {
    return (
        <GlassCard className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatItem
                label="CPU Usage"
                value={`${(metrics.cpuUtilization * 100).toFixed(0)}%`}
                icon={<Zap className="w-4 h-4 text-yellow-400" />}
            />
            <StatItem
                label="Throughput"
                value={metrics.throughput > 0 ? metrics.throughput.toFixed(2) : '-'}
                subtext="proc/sec"
                icon={<Activity className="w-4 h-4 text-emerald-400" />}
            />
            <StatItem
                label="Avg Waiting"
                value={metrics.averageWaitingTime > 0 ? `${metrics.averageWaitingTime.toFixed(1)}ms` : '-'}
                icon={<Clock className="w-4 h-4 text-blue-400" />}
            />
            <StatItem
                label="Avg Turnaround"
                value={metrics.averageTurnaroundTime > 0 ? `${metrics.averageTurnaroundTime.toFixed(1)}ms` : '-'}
                icon={<BarChart className="w-4 h-4 text-purple-400" />}
            />
        </GlassCard>
    );
}

function StatItem({ label, value, subtext, icon }: { label: string, value: string, subtext?: string, icon: React.ReactNode }) {
    return (
        <div className="p-2">
            <div className="flex items-center gap-2 mb-1 text-xs text-gray-400 font-medium uppercase tracking-wider">
                {icon} {label}
            </div>
            <div className="flex items-baseline gap-1">
                <div className="text-2xl font-bold text-white">{value}</div>
                {subtext && <div className="text-xs text-gray-500">{subtext}</div>}
            </div>
        </div>
    );
}
