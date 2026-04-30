import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  CheckCircle2,
  Circle,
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
}

interface TaskPanelProps {
  onDispatch: (prompt: string, agent?: string) => Promise<string>
}

export function TaskPanel({ onDispatch }: TaskPanelProps) {
  const [tasks, setTasks] = useState<Task[]>([])
  const [input, setInput] = useState('')
  const [showCompleted, setShowCompleted] = useState(false)
  const [collapsed, setCollapsed] = useState(false)

  const pending = tasks.filter(t => !t.completed)
  const completed = tasks.filter(t => t.completed)

  const addTask = () => {
    if (!input.trim()) return
    const task: Task = {
      id: Date.now().toString(),
      title: input,
      completed: false,
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }
    setTasks(prev => [task, ...prev])
    onDispatch(input)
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
        className="w-11 flex flex-col items-center justify-center gap-2 cursor-pointer flex-shrink-0 hover:bg-glass-hover transition-colors"
        style={{ borderLeft: '1px solid rgba(139,92,246,0.06)' }}
      >
        <ListTodo size={15} className="text-text-muted" />
        {pending.length > 0 && <span className="text-[9px] text-accent font-bold">{pending.length}</span>}
      </button>
    )
  }

  return (
    <div className="w-64 flex flex-col flex-shrink-0"
      style={{
        borderLeft: '1px solid rgba(139,92,246,0.06)',
        background: 'rgba(139,92,246,0.02)',
      }}>
      <div className="px-4 py-3 flex items-center justify-between" style={{ borderBottom: '1px solid rgba(139,92,246,0.06)' }}>
        <div className="flex items-center gap-2">
          <ListTodo size={13} className="text-accent" />
          <h3 className="text-[11px] font-semibold text-text-primary">Tasks</h3>
          {pending.length > 0 && (
            <span className="text-[9px] px-1.5 py-0.5 rounded-full font-bold" style={{ background: 'rgba(139,92,246,0.1)', color: '#a78bfa' }}>
              {pending.length}
            </span>
          )}
        </div>
        <button onClick={() => setCollapsed(true)} className="p-1 rounded-lg hover:bg-glass-hover text-text-muted cursor-pointer">
          <ChevronRight size={12} />
        </button>
      </div>

      <div className="px-3 py-3" style={{ borderBottom: '1px solid rgba(139,92,246,0.04)' }}>
        <div className="flex gap-1.5">
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && addTask()}
            placeholder="What needs doing?"
            className="flex-1 px-3 py-2 rounded-xl text-[11px] text-text-primary placeholder-text-muted outline-none"
            style={{ background: 'rgba(139,92,246,0.04)', border: '1px solid rgba(139,92,246,0.06)' }}
          />
          <button onClick={addTask} className="p-2 rounded-xl text-white cursor-pointer" style={{ background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)' }}>
            <Send size={10} />
          </button>
        </div>
        <div className="flex items-center gap-1 mt-1.5 text-[9px] text-text-muted">
          <Sparkles size={8} />
          <span>Auto-dispatches to the right AI agent</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {pending.length > 0 && (
          <div className="px-3 py-2">
            <h4 className="text-[9px] font-bold text-text-muted uppercase tracking-[0.15em] mb-2">Active ({pending.length})</h4>
            <AnimatePresence>
              {pending.map(task => (
                <motion.div key={task.id} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="group">
                  <div className="flex items-start gap-2 py-1.5 px-2 -mx-2 rounded-lg hover:bg-glass-hover transition-colors">
                    <button onClick={() => toggleTask(task.id)} className="mt-0.5 cursor-pointer flex-shrink-0">
                      <Circle size={12} className="text-text-muted hover:text-accent transition-colors" />
                    </button>
                    <div className="flex-1 min-w-0">
                      <p className="text-[11px] text-text-primary leading-relaxed">{task.title}</p>
                      <p className="text-[9px] text-text-muted flex items-center gap-0.5 mt-0.5"><Clock size={7} />{task.createdAt}</p>
                    </div>
                    <button onClick={() => deleteTask(task.id)} className="opacity-0 group-hover:opacity-100 p-1 rounded cursor-pointer"><Trash2 size={9} className="text-danger" /></button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        {completed.length > 0 && (
          <div className="px-3 py-2" style={{ borderTop: '1px solid rgba(139,92,246,0.04)' }}>
            <button onClick={() => setShowCompleted(!showCompleted)} className="flex items-center gap-1 text-[9px] font-bold text-text-muted uppercase tracking-[0.15em] mb-2 cursor-pointer">
              {showCompleted ? <ChevronDown size={9} /> : <ChevronRight size={9} />}
              Done ({completed.length})
            </button>
            <AnimatePresence>
              {showCompleted && completed.map(task => (
                <motion.div key={task.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <div className="flex items-start gap-2 py-1.5 px-2 -mx-2">
                    <button onClick={() => toggleTask(task.id)} className="mt-0.5 cursor-pointer flex-shrink-0">
                      <CheckCircle2 size={12} className="text-success" />
                    </button>
                    <p className="text-[11px] text-text-muted line-through">{task.title}</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        {tasks.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12 text-center px-4">
            <p className="text-[10px] text-text-muted">Tasks you add here will be dispatched to your AI agents</p>
          </div>
        )}
      </div>
    </div>
  )
}
