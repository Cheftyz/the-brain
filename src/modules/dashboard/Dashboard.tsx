import { motion } from 'framer-motion'
import { Activity, Clock, CheckCircle2, AlertCircle, Pause, TrendingUp, Cpu, Zap } from 'lucide-react'
import type { AgentTask } from '@/types'

interface DashboardProps {
  agents: AgentTask[]
}

const STATUS_CONFIG = {
  running: { color: 'text-success', bg: 'bg-success-soft', icon: Activity, label: 'Running' },
  completed: { color: 'text-accent', bg: 'bg-accent-soft', icon: CheckCircle2, label: 'Completed' },
  paused: { color: 'text-warning', bg: 'bg-warning-soft', icon: Pause, label: 'Paused' },
  error: { color: 'text-danger', bg: 'bg-danger-soft', icon: AlertCircle, label: 'Error' },
}

function StatCard({ icon: Icon, label, value, trend }: { icon: React.ElementType; label: string; value: string; trend?: string }) {
  return (
    <div className="glass-card p-5 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div className="w-10 h-10 rounded-xl bg-accent-soft flex items-center justify-center">
          <Icon size={20} className="text-accent" />
        </div>
        {trend && (
          <span className="text-xs text-success flex items-center gap-1">
            <TrendingUp size={12} />
            {trend}
          </span>
        )}
      </div>
      <div>
        <p className="text-2xl font-bold text-text-primary">{value}</p>
        <p className="text-xs text-text-muted mt-0.5">{label}</p>
      </div>
    </div>
  )
}

function AgentRow({ task, index }: { task: AgentTask; index: number }) {
  const config = STATUS_CONFIG[task.status]
  const StatusIcon = config.icon

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="glass-card-sm p-4 flex items-center gap-4 hover:bg-glass-hover transition-colors"
    >
      <div className={`w-10 h-10 rounded-xl ${config.bg} flex items-center justify-center flex-shrink-0`}>
        <StatusIcon size={18} className={config.color} />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <h4 className="text-sm font-semibold text-text-primary truncate">{task.name}</h4>
          <span className={`text-[10px] px-2 py-0.5 rounded-full ${config.bg} ${config.color} font-medium`}>
            {config.label}
          </span>
        </div>
        <p className="text-xs text-text-muted truncate">{task.description}</p>
      </div>

      <div className="flex items-center gap-4 flex-shrink-0">
        <div className="text-right">
          <p className="text-xs text-text-secondary font-medium">{task.agent}</p>
          <p className="text-[10px] text-text-muted flex items-center gap-1 justify-end">
            <Clock size={10} />
            {task.startedAt}
          </p>
        </div>

        <div className="w-32">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-bold text-text-primary">{task.progress}%</span>
            {task.estimatedCompletion && (
              <span className="text-[10px] text-text-muted">{task.estimatedCompletion}</span>
            )}
          </div>
          <div className="h-2 bg-glass rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${task.progress}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className={`h-full rounded-full ${
                task.status === 'running'
                  ? 'bg-gradient-to-r from-accent to-indigo-400 progress-active'
                  : task.status === 'completed'
                  ? 'bg-success'
                  : task.status === 'paused'
                  ? 'bg-warning'
                  : 'bg-danger'
              }`}
            />
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export function Dashboard({ agents }: DashboardProps) {
  const running = agents.filter(a => a.status === 'running').length
  const completed = agents.filter(a => a.status === 'completed').length
  const avgProgress = Math.round(agents.reduce((sum, a) => sum + a.progress, 0) / agents.length)

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6">
      <div className="grid grid-cols-4 gap-4">
        <StatCard icon={Activity} label="Active Agents" value={String(running)} trend="+2 today" />
        <StatCard icon={CheckCircle2} label="Tasks Completed" value={String(completed)} trend="12 this week" />
        <StatCard icon={Cpu} label="Avg. Progress" value={`${avgProgress}%`} />
        <StatCard icon={Zap} label="Tasks / Hour" value="4.2" trend="+18%" />
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-semibold text-text-primary">Active Agent Tasks</h3>
          <div className="flex gap-2">
            {(['running', 'paused', 'error'] as const).map(status => {
              const c = STATUS_CONFIG[status]
              return (
                <span key={status} className={`text-[10px] px-2 py-1 rounded-lg ${c.bg} ${c.color} font-medium`}>
                  {agents.filter(a => a.status === status).length} {c.label}
                </span>
              )
            })}
          </div>
        </div>
        <div className="space-y-3">
          {agents.map((task, i) => (
            <AgentRow key={task.id} task={task} index={i} />
          ))}
        </div>
      </div>
    </div>
  )
}
