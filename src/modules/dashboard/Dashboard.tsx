import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { Activity, Clock, CheckCircle2, AlertCircle, Pause, Send, Sparkles, ChevronDown, Bot } from 'lucide-react'
import type { AgentTask } from '@/types'

interface DashboardProps {
  agents: AgentTask[]
  onDispatch: (prompt: string, agent?: string) => Promise<string>
}

const STATUS_CONFIG = {
  running: { color: 'text-accent', bg: 'bg-accent-soft', icon: Activity, label: 'Running' },
  completed: { color: 'text-success', bg: 'bg-success-soft', icon: CheckCircle2, label: 'Done' },
  paused: { color: 'text-warning', bg: 'bg-warning-soft', icon: Pause, label: 'Paused' },
  error: { color: 'text-danger', bg: 'bg-danger-soft', icon: AlertCircle, label: 'Error' },
}

function AgentRow({ task, index }: { task: AgentTask; index: number }) {
  const config = STATUS_CONFIG[task.status]
  const StatusIcon = config.icon
  const [expanded, setExpanded] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04 }}
    >
      <div
        onClick={() => setExpanded(!expanded)}
        className="px-5 py-4 flex items-center gap-4 hover:bg-glass-hover transition-colors cursor-pointer"
        style={{ borderBottom: '1px solid rgba(139,92,246,0.04)' }}
      >
        <div className={`w-9 h-9 rounded-xl ${config.bg} flex items-center justify-center flex-shrink-0`}>
          <StatusIcon size={15} className={config.color} />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <h4 className="text-[12px] font-semibold text-text-primary truncate">{task.name}</h4>
            <span className={`text-[9px] px-2 py-0.5 rounded-full ${config.bg} ${config.color} font-bold`}>
              {config.label}
            </span>
          </div>
          <p className="text-[10px] text-text-muted truncate">{task.description}</p>
        </div>

        <div className="flex items-center gap-4 flex-shrink-0">
          <div className="text-right">
            <p className="text-[10px] text-text-secondary font-medium">{task.agent}</p>
            <p className="text-[9px] text-text-muted flex items-center gap-1 justify-end">
              <Clock size={9} />{task.startedAt}
            </p>
          </div>
          <div className="w-28">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] font-bold text-text-primary">{task.progress}%</span>
            </div>
            <div className="h-[5px] rounded-full overflow-hidden" style={{ background: 'rgba(139,92,246,0.08)' }}>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${task.progress}%` }}
                transition={{ duration: 0.5 }}
                className={`h-full rounded-full ${
                  task.status === 'running' ? 'progress-gradient progress-active'
                  : task.status === 'completed' ? 'bg-success'
                  : task.status === 'error' ? 'bg-danger' : 'bg-warning'
                }`}
              />
            </div>
          </div>
          <ChevronDown size={14} className={`text-text-muted transition-transform ${expanded ? 'rotate-180' : ''}`} />
        </div>
      </div>

      <AnimatePresence>
        {expanded && task.estimatedCompletion && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="px-5 py-3 mx-5 mb-3 rounded-xl text-[11px] text-text-secondary leading-relaxed"
              style={{ background: 'rgba(139,92,246,0.04)', border: '1px solid rgba(139,92,246,0.06)' }}>
              <p className="text-[9px] text-accent font-semibold mb-1">Result from {task.agent}</p>
              {task.estimatedCompletion}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export function Dashboard({ agents, onDispatch }: DashboardProps) {
  const [prompt, setPrompt] = useState('')
  const [isDispatching, setIsDispatching] = useState(false)

  const running = agents.filter(a => a.status === 'running').length
  const completed = agents.filter(a => a.status === 'completed').length
  const errors = agents.filter(a => a.status === 'error').length

  const handleDispatch = async () => {
    if (!prompt.trim() || isDispatching) return
    setIsDispatching(true)
    const p = prompt
    setPrompt('')
    await onDispatch(p)
    setIsDispatching(false)
  }

  return (
    <div className="flex-1 overflow-y-auto p-5 space-y-5">
      {/* Command Input */}
      <div className="glass-card p-5">
        <div className="flex items-center gap-2 mb-3">
          <Sparkles size={14} className="text-accent" />
          <h3 className="text-[12px] font-semibold text-text-primary">Command Center</h3>
          <span className="text-[9px] text-text-muted">Type a task and an AI agent will handle it</span>
        </div>
        <div className="flex gap-3">
          <div className="flex-1 flex items-center gap-3 px-4 py-3 rounded-2xl"
            style={{
              background: 'rgba(139,92,246,0.04)',
              border: '1px solid rgba(139,92,246,0.08)',
            }}>
            <Bot size={16} className="text-accent flex-shrink-0" />
            <input
              type="text"
              value={prompt}
              onChange={e => setPrompt(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleDispatch()}
              placeholder="What do you need done? (e.g., 'Research the best FBA products in home & kitchen')"
              className="flex-1 bg-transparent outline-none text-[13px] text-text-primary placeholder-text-muted"
            />
          </div>
          <button
            onClick={handleDispatch}
            disabled={isDispatching || !prompt.trim()}
            className="px-6 py-3 rounded-2xl text-white text-[12px] font-semibold transition-all cursor-pointer disabled:opacity-30"
            style={{
              background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
              boxShadow: prompt.trim() ? '0 0 24px rgba(139,92,246,0.3)' : 'none',
            }}
          >
            <Send size={14} />
          </button>
        </div>
      </div>

      {/* Stats */}
      {agents.length > 0 && (
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: 'Running', value: running, color: 'text-accent' },
            { label: 'Completed', value: completed, color: 'text-success' },
            { label: 'Errors', value: errors, color: 'text-danger' },
          ].map(({ label, value, color }) => (
            <div key={label} className="glass-card-sm p-4 stat-glow">
              <p className={`text-2xl font-bold ${color}`}>{value}</p>
              <p className="text-[10px] text-text-muted mt-0.5">{label}</p>
            </div>
          ))}
        </div>
      )}

      {/* Agent Tasks */}
      {agents.length > 0 ? (
        <div className="glass-card overflow-hidden">
          <div className="px-5 py-3" style={{ borderBottom: '1px solid rgba(139,92,246,0.06)' }}>
            <h3 className="text-[12px] font-semibold text-text-primary">Agent Activity</h3>
          </div>
          {agents.map((task, i) => (
            <AgentRow key={task.id} task={task} index={i} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <div className="w-16 h-16 rounded-3xl flex items-center justify-center mb-4 float"
            style={{ background: 'rgba(139,92,246,0.08)', border: '1px solid rgba(139,92,246,0.1)' }}>
            <Bot size={28} className="text-accent" />
          </div>
          <h3 className="text-[14px] font-semibold text-text-primary mb-1">No active tasks</h3>
          <p className="text-[11px] text-text-muted max-w-sm">
            Type a command above to dispatch work to your AI team. They'll handle research, coding, writing, design, and more.
          </p>
        </div>
      )}
    </div>
  )
}
