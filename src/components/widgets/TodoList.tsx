import React, { useState, useEffect } from 'react'
import { motion, Reorder, AnimatePresence } from 'framer-motion'
import { GlassCard } from '../ui/GlassCard'
import { Check, Plus, Trash2, GripVertical, CheckCircle2 } from 'lucide-react'

interface Task {
    id: string
    text: string
    completed: boolean
}

export function TodoList() {
    const [tasks, setTasks] = useState<Task[]>([])
    const [newTask, setNewTask] = useState('')

    // Load from local storage
    useEffect(() => {
        const saved = localStorage.getItem('tg-todo-list')
        if (saved) {
            try {
                setTasks(JSON.parse(saved))
            } catch (e) {
                console.error(e)
            }
        }
    }, [])

    // Save to local storage
    useEffect(() => {
        localStorage.setItem('tg-todo-list', JSON.stringify(tasks))
    }, [tasks])

    const addTask = (e: React.FormEvent) => {
        e.preventDefault()
        if (!newTask.trim()) return
        const task: Task = {
            id: crypto.randomUUID(),
            text: newTask.trim(),
            completed: false
        }
        setTasks([task, ...tasks])
        setNewTask('')
    }

    const toggleTask = (id: string) => {
        setTasks(tasks.map(t =>
            t.id === id ? { ...t, completed: !t.completed } : t
        ))
    }

    const deleteTask = (id: string) => {
        setTasks(tasks.filter(t => t.id !== id))
    }

    const completedCount = tasks.filter(t => t.completed).length
    const progress = tasks.length === 0 ? 0 : (completedCount / tasks.length) * 100

    return (
        <GlassCard className="flex flex-col gap-4">
            <div className="flex justify-between items-end mb-2">
                <div>
                    <h2 className="text-lg font-bold text-white flex items-center gap-2">
                        <CheckCircle2 className="text-[var(--color-accent-blue)]" size={20} />
                        To-Do List
                    </h2>
                    <p className="text-[var(--text-secondary)] text-sm mt-1">
                        {completedCount} of {tasks.length} tasks completed
                    </p>
                </div>
                <div className="w-12 h-12 relative flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90">
                        <circle cx="24" cy="24" r="20" stroke="rgba(255,255,255,0.1)" strokeWidth="4" fill="none" />
                        <motion.circle
                            cx="24" cy="24" r="20"
                            stroke="url(#gradient)"
                            strokeWidth="4"
                            fill="none"
                            strokeDasharray={125.6}
                            initial={{ strokeDashoffset: 125.6 }}
                            animate={{ strokeDashoffset: 125.6 - (125.6 * progress) / 100 }}
                            transition={{ duration: 1, type: "spring" }}
                        />
                        <defs>
                            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="var(--color-accent-blue)" />
                                <stop offset="100%" stopColor="var(--color-accent-purple)" />
                            </linearGradient>
                        </defs>
                    </svg>
                    <span className="absolute text-[10px] font-bold text-white">{Math.round(progress)}%</span>
                </div>
            </div>

            <form onSubmit={addTask} className="relative mb-2">
                <input
                    type="text"
                    value={newTask}
                    onChange={(e) => setNewTask(e.target.value)}
                    placeholder="Add a new task..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-4 pr-12 text-white placeholder-white/40 focus:outline-none focus:border-[var(--color-accent-blue)]/50 transition-colors"
                />
                <button
                    type="submit"
                    className="absolute right-2 top-2 bottom-2 aspect-square bg-gradient-to-tr from-[var(--color-accent-blue)] to-[var(--color-accent-purple)] rounded-lg flex items-center justify-center text-white hover:scale-105 active:scale-95 transition-all shadow-lg shadow-[var(--color-accent-blue)]/20"
                >
                    <Plus size={18} />
                </button>
            </form>

            <Reorder.Group axis="y" values={tasks} onReorder={setTasks} className="flex flex-col gap-2 max-h-[300px] overflow-y-auto no-scrollbar pb-2">
                <AnimatePresence>
                    {tasks.map((task) => (
                        <Reorder.Item
                            key={task.id}
                            value={task}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, x: -20 }}
                            className="glass rounded-xl p-3 flex items-center gap-3 cursor-grab active:cursor-grabbing group"
                        >
                            <button
                                onClick={() => toggleTask(task.id)}
                                className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${task.completed
                                    ? 'bg-gradient-to-tr from-[var(--color-accent-blue)] to-[var(--color-accent-purple)] border-transparent text-white'
                                    : 'border-white/30 text-transparent hover:border-white/60'
                                    }`}
                            >
                                <Check size={14} className={task.completed ? 'opacity-100' : 'opacity-0'} />
                            </button>

                            <span className={`flex-grow text-sm transition-all ${task.completed ? 'opacity-50 line-through text-white/50' : 'text-white'
                                }`}>
                                {task.text}
                            </span>

                            <button
                                onClick={() => deleteTask(task.id)}
                                className="opacity-0 group-hover:opacity-100 text-red-400 hover:text-red-300 transition-opacity p-1"
                            >
                                <Trash2 size={16} />
                            </button>

                            <div className="text-white/20 cursor-grab active:cursor-grabbing">
                                <GripVertical size={16} />
                            </div>
                        </Reorder.Item>
                    ))}
                </AnimatePresence>

                {tasks.length === 0 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-6 text-white/40 text-sm"
                    >
                        No tasks yet. Make it a great day! ✨
                    </motion.div>
                )}
            </Reorder.Group>
        </GlassCard>
    )
}
