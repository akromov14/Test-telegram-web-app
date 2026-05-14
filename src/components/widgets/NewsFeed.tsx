import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { GlassCard } from '../ui/GlassCard'
import { Flame, ArrowRight, Rss } from 'lucide-react'

// Mock data for the news feed
const mockNews = [
    {
        id: 1,
        title: 'Telegram Mini Apps SDK 2.0 Released',
        category: 'Ecosystem',
        image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400&q=80',
        time: '2h ago'
    },
    {
        id: 2,
        title: 'Building Premium UI with Glassmorphism',
        category: 'Design',
        image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&q=80',
        time: '5h ago'
    },
    {
        id: 3,
        title: 'React 19 RC Features Deep Dive',
        category: 'Tech',
        image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&q=80',
        time: '1d ago'
    }
]

export function NewsFeed() {
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const timer = setTimeout(() => {
            setLoading(false)
        }, 1500)
        return () => clearTimeout(timer)
    }, [])

    return (
        <GlassCard className="flex flex-col gap-4">
            <div className="flex justify-between items-center mb-1">
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                    <Rss className="text-[var(--color-accent-purple)]" size={20} />
                    Latest News
                </h2>
                <button className="text-[var(--color-accent-blue)] text-xs font-semibold uppercase tracking-wider flex items-center gap-1 hover:text-white transition-colors">
                    View All <ArrowRight size={14} />
                </button>
            </div>

            <div className="flex overflow-x-auto gap-4 pb-4 no-scrollbar -mx-2 px-2 snap-x snap-mandatory">
                <AnimatePresence mode="wait">
                    {loading ? (
                        // Skeleton Loading State
                        <>
                            {[1, 2, 3].map((item) => (
                                <motion.div
                                    key={`skeleton-${item}`}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="flex-none w-[240px] snap-center rounded-2xl bg-white/5 border border-white/5 overflow-hidden animate-pulse"
                                >
                                    <div className="h-[120px] bg-white/10" />
                                    <div className="p-4 space-y-3">
                                        <div className="w-16 h-4 bg-[var(--color-accent-purple)]/30 rounded-md" />
                                        <div className="w-full h-4 bg-white/10 rounded-md" />
                                        <div className="w-2/3 h-4 bg-white/10 rounded-md" />
                                    </div>
                                </motion.div>
                            ))}
                        </>
                    ) : (
                        // Actual Content
                        <>
                            {mockNews.map((news, idx) => (
                                <motion.div
                                    key={news.id}
                                    initial={{ opacity: 0, scale: 0.9, x: 20 }}
                                    animate={{ opacity: 1, scale: 1, x: 0 }}
                                    transition={{ delay: idx * 0.1, type: "spring" }}
                                    className="flex-none w-[240px] snap-center rounded-2xl bg-white/5 border border-white/10 overflow-hidden group cursor-pointer hover:bg-white/10 hover:border-[var(--color-accent-blue)]/50 transition-all duration-300"
                                >
                                    <div className="h-[120px] relative overflow-hidden">
                                        <img
                                            src={news.image}
                                            alt=""
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1020] to-transparent opacity-80" />
                                        <span className="absolute top-3 left-3 bg-white/10 backdrop-blur-md rounded-lg px-2 py-1 text-[10px] font-bold text-white border border-white/20 uppercase tracking-wider">
                                            {news.category}
                                        </span>
                                    </div>
                                    <div className="p-4 pt-2">
                                        <h3 className="text-sm font-semibold text-white leading-snug mb-2 group-hover:text-[var(--color-accent-blue)] transition-colors line-clamp-2">
                                            {news.title}
                                        </h3>
                                        <div className="flex items-center text-xs text-white/40 gap-1">
                                            <Flame size={12} className="text-[var(--color-accent-purple)]" />
                                            {news.time}
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </>
                    )}
                </AnimatePresence>
            </div>
        </GlassCard>
    )
}
