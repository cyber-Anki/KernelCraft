```typescript
import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

interface CyberButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children: React.ReactNode;
    variant?: 'primary' | 'secondary' | 'danger';
    size?: 'sm' | 'md' | 'lg';
    icon?: React.ReactNode;
}

export function CyberButton({
    children,
    className,
    variant = 'primary',
    size = 'md',
    icon,
    ...props
}: CyberButtonProps) {
    const variants = {
        primary: "bg-gradient-to-r from-accent1 to-accent2 text-white shadow-[0_0_20px_rgba(6,182,212,0.5)] hover:shadow-[0_0_30px_rgba(139,92,246,0.6)] border-none",
        secondary: "bg-surface border border-white/10 text-white hover:bg-white/10",
        danger: "bg-red-500/20 border border-red-500/50 text-red-200 hover:bg-red-500/30"
    };

    const sizes = {
        sm: "px-3 py-1.5 text-sm",
        md: "px-6 py-3 text-base",
        lg: "px-8 py-4 text-lg font-semibold"
    };

    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={cn(
                "relative rounded-xl font-medium transition-all duration-300 flex items-center justify-center gap-2",
                variants[variant],
                sizes[size],
                className
            )}
            {...props}
        >
            {icon && <span className="w-5 h-5">{icon}</span>}
            {children}
        </motion.button>
    );
}
