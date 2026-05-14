import { motion } from 'framer-motion'
import { Bell } from 'lucide-react'

interface HeaderProps {
    firstName: string;
}

export function Header({ firstName }: HeaderProps) {
    return (
        <header className="flex justify-between items-center py-6 px-4">
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
            >
                <p className="text-[var(--text-secondary)] text-sm font-medium mb-1 tracking-wide">
                    Good Morning,
                </p>
                <h1 className="text-2xl font-bold text-white tracking-tight">
                    {firstName} <span className="inline-block origin-bottom-right hover:animate-wave">👋</span>
                </h1>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.1 }}
            >
                <button className="glass w-12 h-12 rounded-full flex items-center justify-center relative overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-tr from-[var(--color-accent-blue)]/20 to-[var(--color-accent-purple)]/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <Bell className="text-white relative z-10 w-5 h-5 group-hover:scale-110 transition-transform" />
                    <span className="absolute top-3 right-3 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-[var(--bg-color)] z-20"></span>
                </button>
            </motion.div>
        </header>
    )
}
