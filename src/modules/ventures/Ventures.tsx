import { motion } from 'framer-motion'
import {
  Rocket,
  Plus,
  CheckCircle2,
  Circle,
  ArrowRight,
  Lightbulb,
  Hammer,
  Zap,
  Pause,
} from 'lucide-react'
import type { VentureProject } from '@/types'

interface VenturesProps {
  ventures: VentureProject[]
  onToggleTask: (ventureId: string, taskId: string) => void
}

const STATUS_CONFIG = {
  ideation: { icon: Lightbulb, color: 'text-warning', bg: 'bg-warning-soft', label: 'Ideation' },
  building: { icon: Hammer, color: 'text-accent', bg: 'bg-accent-soft', label: 'Building' },
  launched: { icon: Zap, color: 'text-success', bg: 'bg-success-soft', label: 'Launched' },
  paused: { icon: Pause, color: 'text-text-muted', bg: 'bg-glass-hover', label: 'Paused' },
}

function VentureCard({ venture, index, onToggleTask }: { venture: VentureProject; index: number; onToggleTask: (taskId: string) => void }) {
  const config = STATUS_CONFIG[venture.status]
  const StatusIcon = config.icon
  const completedTasks = venture.tasks.filter(t => t.completed).length

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="glass-card p-5 flex flex-col"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-xl ${config.bg} flex items-center justify-center`}>
            <StatusIcon size={18} className={config.color} />
          </div>
          <div>
            <h3 className="text-sm font-bold text-text-primary">{venture.name}</h3>
            <p className="text-xs text-text-muted">{venture.description}</p>
          </div>
        </div>
        <span className={`text-[10px] px-2 py-0.5 rounded-full ${config.bg} ${config.color} font-bold`}>
          {config.label}
        </span>
      </div>

      {/* Progress */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-xs text-text-secondary">{completedTasks}/{venture.tasks.length} tasks</span>
          <span className="text-xs font-bold text-text-primary">{venture.progress}%</span>
        </div>
        <div className="h-2 bg-glass rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${venture.progress}%` }}
            transition={{ duration: 0.8 }}
            className="h-full rounded-full bg-gradient-to-r from-accent to-indigo-400"
          />
        </div>
      </div>

      {/* Tasks */}
      <div className="space-y-2 flex-1">
        {venture.tasks.map(task => (
          <button
            key={task.id}
            onClick={() => onToggleTask(task.id)}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-glass-hover transition-colors text-left cursor-pointer"
          >
            {task.completed ? (
              <CheckCircle2 size={14} className="text-success flex-shrink-0" />
            ) : (
              <Circle size={14} className="text-text-muted flex-shrink-0" />
            )}
            <span className={`text-xs ${task.completed ? 'text-text-muted line-through' : 'text-text-secondary'}`}>
              {task.title}
            </span>
          </button>
        ))}
      </div>

      <button className="mt-4 flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-accent-soft text-accent text-xs font-medium hover:bg-accent/20 transition-colors cursor-pointer">
        Open Venture
        <ArrowRight size={12} />
      </button>
    </motion.div>
  )
}

export function Ventures({ ventures, onToggleTask }: VenturesProps) {
  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-base font-semibold text-text-primary flex items-center gap-2">
            <Rocket size={18} className="text-accent" />
            Your Ventures
          </h3>
          <p className="text-xs text-text-muted mt-1">Each venture is a new idea you can fully build out</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-accent hover:bg-accent/90 text-white text-sm font-medium transition-colors cursor-pointer">
          <Plus size={14} />
          New Venture
        </button>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {ventures.map((venture, i) => (
          <VentureCard
            key={venture.id}
            venture={venture}
            index={i}
            onToggleTask={(taskId) => onToggleTask(venture.id, taskId)}
          />
        ))}

        {/* Add New Card */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-5 flex flex-col items-center justify-center gap-3 min-h-[280px] border-dashed hover:bg-glass-hover transition-colors cursor-pointer"
        >
          <div className="w-12 h-12 rounded-xl bg-glass-hover flex items-center justify-center">
            <Plus size={24} className="text-text-muted" />
          </div>
          <p className="text-sm text-text-muted">Add New Venture</p>
        </motion.button>
      </div>
    </div>
  )
}
