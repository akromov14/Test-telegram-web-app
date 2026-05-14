import { motion } from 'framer-motion'
import { Home, Calendar, LayoutGrid, Settings } from 'lucide-react'

export function BottomNav() {
    const navItems = [
        { icon: Home, label: 'Home', active: true },
        { icon: Calendar, label: 'Schedule' },
        { icon: LayoutGrid, label: 'Apps' },
        { icon: Settings, label: 'Settings' },
    ]

    return (
        <div className="fixed bottom-0 left-0 w-full z-50 p-4">
            <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, type: 'spring' }}
                className="glass-card rounded-3xl p-2 px-6 max-w-md mx-auto flex justify-between items-center"
            >
                {navItems.map((item, idx) => (
                    <button
                        key={idx}
                        className={`flex flex-col items-center p-2 rounded-2xl transition-all duration-300 ${item.active
                            ? 'text-[var(--color-accent-blue)] scale-110'
                            : 'text-[var(--text-secondary)] hover:text-white'
                            }`}
                    >
                        <item.icon size={24} className={item.active ? 'drop-shadow-[var(--shadow-neon)]' : ''} />
                        <span className="text-[10px] uppercase tracking-wider font-semibold mt-1 opacity-80">{item.label}</span>
                    </button>
                ))}
            </motion.div>
        </div>
    )
}
