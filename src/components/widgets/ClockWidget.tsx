import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { format } from 'date-fns'
import { GlassCard } from '../ui/GlassCard'
import { Clock } from 'lucide-react'

export function ClockWidget() {
    const [time, setTime] = useState(new Date())

    useEffect(() => {
        const timer = setInterval(() => setTime(new Date()), 1000)
        return () => clearInterval(timer)
    }, [])

    const hours = format(time, 'HH')
    const minutes = format(time, 'mm')
    const seconds = format(time, 'ss')
    const dateStr = format(time, 'EEEE, d MMMM yyyy')
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone

    return (
        <GlassCard glow className="relative border-t border-[var(--color-accent-blue)]/30">
            <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2 text-[var(--color-accent-blue)]">
                    <Clock size={18} />
                    <span className="text-sm font-medium tracking-wide">Current Time</span>
                </div>
                <span className="text-xs text-[var(--text-secondary)] glass px-2 py-1 rounded-md">
                    {timezone}
                </span>
            </div>

            <div className="flex flex-col items-center">
                <div className="text-5xl font-black tracking-tighter flex items-center justify-center gap-2 mb-2 font-mono">
                    <span className="w-16 text-right text-transparent bg-clip-text bg-gradient-to-br from-white to-white/70">
                        {hours}
                    </span>
                    <span className="text-[var(--color-accent-blue)] animate-pulse">:</span>
                    <span className="w-16 text-center text-transparent bg-clip-text bg-gradient-to-br from-white to-white/70">
                        {minutes}
                    </span>
                    <span className="text-[var(--color-accent-purple)] animate-[pulse_1s_ease-in-out_infinite_0.5s]">:</span>
                    <div className="w-16 relative flex justify-center overflow-hidden h-12">
                        <AnimatePresence mode="popLayout">
                            <motion.span
                                key={seconds}
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                exit={{ y: -20, opacity: 0 }}
                                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                className="absolute text-transparent bg-clip-text bg-gradient-to-br from-[var(--color-accent-blue)] to-[var(--color-accent-purple)]"
                            >
                                {seconds}
                            </motion.span>
                        </AnimatePresence>
                    </div>
                </div>

                <p className="text-[var(--text-secondary)] text-sm tracking-widest uppercase mt-2">
                    {dateStr}
                </p>
            </div>
        </GlassCard>
    )
}
