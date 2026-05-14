import React from 'react'
import { motion, type HTMLMotionProps } from 'framer-motion'
import { cn } from '../../lib/utils'

interface GlassCardProps extends HTMLMotionProps<'div'> {
    children: React.ReactNode;
    className?: string;
    glow?: boolean;
}

export const GlassCard = React.forwardRef<HTMLDivElement, GlassCardProps>(
    ({ children, className, glow = false, ...props }, ref) => {
        return (
            <motion.div
                ref={ref}
                className={cn(
                    "glass-card rounded-2xl p-6 transition-all duration-300 relative overflow-hidden",
                    className
                )}
                {...props}
            >
                {glow && (
                    <div className="absolute -top-20 -right-20 w-40 h-40 bg-fuchsia-500 rounded-full blur-[80px] opacity-20 pointer-events-none" />
                )}
                {glow && (
                    <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-cyan-500 rounded-full blur-[80px] opacity-20 pointer-events-none" />
                )}
                <div className="relative z-10 w-full">
                    {children}
                </div>
            </motion.div>
        )
    }
)

GlassCard.displayName = "GlassCard"
