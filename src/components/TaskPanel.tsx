import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  CheckCircle2,
  Circle,
  Plus,
  Send,
  ChevronDown,
  ChevronRight,
  ListTodo,
  Trash2,
  Clock,
  Sparkles,
} from 'lucide-react'

interface Task {
  id: string
  title: string
  completed: boolean
  createdAt: string
  priority: 'high' | 'medium' | 'low'
  assignedTo?: string
}

const INITIAL_TASKS: Task[] = [
  { id: '1', title: 'Finish Agent Dashboard UI', completed: true, createdAt: '2h ago', priority: 'high', assignedTo: 'Claude' },
  { id: '2', title: 'Connect Twitch API', completed: false, createdAt: '1h ago', priority: 'high', assignedTo: 'Claude' },
  { id: '3', title: 'Build odds scraper pipeline', completed: false, createdAt: '45m ago', priority: 'medium', assignedTo: 'DataBot' },
  { id: '4', title: 'Design mobile layout', completed: false, createdAt: '30m ago', priority: 'medium', assignedTo: 'Pixel' },
  { id: '5', title: 'Set up security scanning', completed: true, createdAt: '3h ago', priority: 'high', assignedTo: 'Guardian' },
  { id: '6', title: 'Create landing page for SaaS venture', completed: false, createdAt: '20m ago', priority: 'low' },
]

const PRIORITY_STYLES = {
  high: 'bg-danger-soft text-danger',
  medium: 'bg-warning-soft text-warning',
  low: 'bg-glass-hover text-text-muted',
}

export function TaskPanel() {
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS)
  const [input, setInput] = useState('')
  const [showCompleted, setShowCompleted] = useState(false)
  const [collapsed, setCollapsed] = useState(false)

  const pending = tasks.filter(t => !t.completed)
  const completed = tasks.filter(t => t.completed)

  const addTask = () => {
    if (!input.trim()) return
    setTasks(prev => [{
      id: Date.now().toString(),
      title: input,
      completed: false,
      createdAt: 'Just now',
      priority: 'medium',
    }, ...prev])
    setInput('')
  }

  const toggleTask = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t))
  }

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id))
  }

  if (collapsed) {
    return (
      <button
        onClick={() => setCollapsed(false)}
        className="w-12 border-l border-glass-border bg-glass/30 flex flex-col items-center justify-center gap-2 hover:bg-glass-hover transition-colors cursor-pointer flex-shrink-0"
      >
        <ListTodo size={18} className="text-text-muted" />
        <span className="text-[10px] text-accent font-bold">{pending.length}</span>
      </button>
    )
  }

  return (
    <div className="w-72 border-l border-glass-border bg-glass/30 backdrop-blur-md flex flex-col flex-shrink-0">
      {/* Header */}
      <div className="px-4 py-3 border-b border-glass-border flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ListTodo size={16} className="text-accent" />
          <h3 className="text-sm font-semibold text-text-primary">Tasks</h3>
          <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-accent-soft text-accent font-bold">
            {pending.length}
          </span>
        </div>
        <button
          onClick={() => setCollapsed(true)}
          className="p-1 rounded-lg hover:bg-glass-hover text-text-muted cursor-pointer"
        >
          <ChevronRight size={14} />
        </button>
      </div>

      {/* Input */}
      <div className="px-4 py-3 border-b border-glass-border">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addTask()}
            placeholder="What needs to be done?"
            className="flex-1 px-3 py-2 rounded-lg bg-glass border border-glass-border text-xs text-text-primary placeholder-text-muted outline-none focus:border-accent transition-colors"
          />
          <button
            onClick={addTask}
            className="p-2 rounded-lg bg-accent text-white hover:bg-accent/90 transition-colors cursor-pointer"
          >
            <Send size={12} />
          </button>
        </div>
        <div className="flex items-center gap-1 mt-2 text-[10px] text-text-muted">
          <Sparkles size={10} />
          <span>AI will auto-assign based on task type</span>
        </div>
      </div>

      {/* Pending Tasks */}
      <div className="flex-1 overflow-y-auto">
        <div className="px-4 py-2">
          <h4 className="text-[10px] font-bold text-text-muted uppercase tracking-widest mb-2">
            Pending ({pending.length})
          </h4>
          <AnimatePresence>
            {pending.map((task) => (
              <motion.div
                key={task.id}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="group"
              >
                <div className="flex items-start gap-2 py-2 hover:bg-glass-hover rounded-lg px-2 -mx-2 transition-colors">
                  <button onClick={() => toggleTask(task.id)} className="mt-0.5 cursor-pointer flex-shrink-0">
                    <Circle size={14} className="text-text-muted hover:text-accent transition-colors" />
                  </button>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-text-primary leading-relaxed">{task.title}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={`text-[9px] px-1.5 py-0.5 rounded ${PRIORITY_STYLES[task.priority]} font-medium`}>
                        {task.priority}
                      </span>
                      {task.assignedTo && (
                        <span className="text-[9px] text-text-muted">{task.assignedTo}</span>
                      )}
                      <span className="text-[9px] text-text-muted flex items-center gap-0.5">
                        <Clock size={8} />{task.createdAt}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => deleteTask(task.id)}
                    className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-danger-soft transition-all cursor-pointer flex-shrink-0"
                  >
                    <Trash2 size={10} className="text-danger" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Completed Tasks */}
        <div className="px-4 py-2 border-t border-glass-border">
          <button
            onClick={() => setShowCompleted(!showCompleted)}
            className="flex items-center gap-1 text-[10px] font-bold text-text-muted uppercase tracking-widest mb-2 cursor-pointer"
          >
            {showCompleted ? <ChevronDown size={10} /> : <ChevronRight size={10} />}
            Completed ({completed.length})
          </button>
          <AnimatePresence>
            {showCompleted && completed.map((task) => (
              <motion.div
                key={task.id}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="group"
              >
                <div className="flex items-start gap-2 py-2 hover:bg-glass-hover rounded-lg px-2 -mx-2 transition-colors">
                  <button onClick={() => toggleTask(task.id)} className="mt-0.5 cursor-pointer flex-shrink-0">
                    <CheckCircle2 size={14} className="text-success" />
                  </button>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-text-muted line-through leading-relaxed">{task.title}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
