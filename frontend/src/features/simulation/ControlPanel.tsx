import React from 'react';
import { Play, Pause, RotateCcw, Plus } from 'lucide-react';
import { CyberButton } from '../../components/ui/CyberButton';
import { GlassCard } from '../../components/ui/GlassCard';

interface ControlPanelProps {
    isRunning: boolean;
    onToggle: () => void;
    onReset: () => void;
    onAddProcess: () => void;
    currentTime: number;
}

export function ControlPanel({ isRunning, onToggle, onReset, onAddProcess, currentTime }: ControlPanelProps) {
    return (
        <GlassCard className="flex items-center justify-between sticky top-20 z-10 backdrop-blur-xl bg-primary/80">
            <div className="flex items-center gap-4">
                <CyberButton
                    onClick={onToggle}
                    icon={isRunning ? <Pause className="fill-current w-4 h-4" /> : <Play className="fill-current w-4 h-4" />}
                >
                    {isRunning ? 'Pause' : 'Start'}
                </CyberButton>
                <CyberButton variant="secondary" onClick={onReset} icon={<RotateCcw className="w-4 h-4" />}>
                    Reset
                </CyberButton>
                <div className="h-8 w-px bg-white/10 mx-2" />
                <CyberButton variant="secondary" onClick={onAddProcess} icon={<Plus className="w-4 h-4" />}>
                    Add Process
                </CyberButton>
            </div>

            <div className="flex items-center gap-4">
                <div className="text-right">
                    <div className="text-xs text-gray-400 uppercase tracking-widest font-semibold">System Time</div>
                    <div className="text-2xl font-mono text-accent1">{currentTime}ms</div>
                </div>
            </div>
        </GlassCard>
    );
}
