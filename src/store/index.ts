import { useState, useCallback } from 'react'
import type { AgentTask, AITeamMember, TwitchConfig, BettingPlay, VentureProject, TabId, AgentStatus } from '@/types'
import { sendToAI } from '@/services/api'

const DEFAULT_TEAM: AITeamMember[] = [
  { id: '1', name: 'Claude', role: 'Lead Developer & Strategist', model: 'Opus 4', status: 'idle', avatar: '🧠' },
  { id: '2', name: 'Scout', role: 'Research & Analysis', model: 'Sonnet 4', status: 'idle', avatar: '🔍' },
  { id: '3', name: 'Pixel', role: 'UI/UX Designer', model: 'GPT-4o', status: 'idle', avatar: '🎨' },
  { id: '4', name: 'DataBot', role: 'Data Pipeline & Analytics', model: 'Gemini Pro', status: 'idle', avatar: '📊' },
  { id: '5', name: 'Guardian', role: 'Security & Monitoring', model: 'Haiku 4', status: 'idle', avatar: '🛡️' },
  { id: '6', name: 'Scribe', role: 'Content & Copy', model: 'Sonnet 4', status: 'idle', avatar: '✍️' },
]

export function useBrainStore() {
  const [activeTab, setActiveTab] = useState<TabId>('dashboard')
  const [agents, setAgents] = useState<AgentTask[]>([])
  const [team, setTeam] = useState<AITeamMember[]>(DEFAULT_TEAM)
  const [twitch] = useState<TwitchConfig>({
    channelName: '',
    isLive: false,
    viewerCount: 0,
    uptime: '0:00:00',
    chatBot: false,
    autoModeration: false,
    scheduledStreams: [],
  })
  const [plays] = useState<BettingPlay[]>([])
  const [ventures, setVentures] = useState<VentureProject[]>([])
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  const dispatchTask = useCallback(async (prompt: string, assignTo?: string) => {
    const taskId = Date.now().toString()

    const agentModels: Record<string, string> = {
      'Claude': 'claude-opus',
      'Scout': 'claude-sonnet',
      'Pixel': 'gpt4o',
      'DataBot': 'gemini-pro',
      'Guardian': 'claude-haiku',
      'Scribe': 'claude-sonnet',
    }

    const assignedAgent = assignTo || autoAssign(prompt)
    const modelId = agentModels[assignedAgent] || 'claude-opus'

    const newTask: AgentTask = {
      id: taskId,
      name: prompt.length > 50 ? prompt.substring(0, 50) + '...' : prompt,
      agent: assignedAgent,
      status: 'running',
      progress: 0,
      description: prompt,
      startedAt: new Date().toLocaleTimeString(),
    }

    setAgents(prev => [newTask, ...prev])
    setTeam(prev => prev.map(m => m.name === assignedAgent ? { ...m, status: 'active' as const, currentTask: newTask.name } : m))

    const progressInterval = setInterval(() => {
      setAgents(prev => prev.map(a => {
        if (a.id !== taskId || a.status !== 'running') return a
        const next = Math.min(a.progress + Math.random() * 15 + 5, 90)
        return { ...a, progress: Math.round(next) }
      }))
    }, 800)

    try {
      const result = await sendToAI(modelId, prompt)
      clearInterval(progressInterval)
      setAgents(prev => prev.map(a => a.id === taskId ? { ...a, status: 'completed' as AgentStatus, progress: 100, estimatedCompletion: result.substring(0, 200) } : a))
      setTeam(prev => prev.map(m => m.name === assignedAgent ? { ...m, status: 'idle' as const, currentTask: undefined } : m))
      return result
    } catch {
      clearInterval(progressInterval)
      setAgents(prev => prev.map(a => a.id === taskId ? { ...a, status: 'error' as AgentStatus, progress: a.progress } : a))
      setTeam(prev => prev.map(m => m.name === assignedAgent ? { ...m, status: 'idle' as const, currentTask: undefined } : m))
      return 'Error: Task failed'
    }
  }, [])

  const toggleVentureTask = useCallback((ventureId: string, taskId: string) => {
    setVentures(prev => prev.map(v => v.id === ventureId ? {
      ...v,
      tasks: v.tasks.map(t => t.id === taskId ? { ...t, completed: !t.completed } : t),
      progress: Math.round(v.tasks.filter(t => t.id === taskId ? !t.completed : t.completed).length / v.tasks.length * 100),
    } : v))
  }, [])

  const addVenture = useCallback((name: string, description: string) => {
    setVentures(prev => [...prev, {
      id: Date.now().toString(),
      name,
      description,
      status: 'ideation',
      progress: 0,
      tasks: [],
    }])
  }, [])

  return {
    activeTab, setActiveTab,
    agents, dispatchTask,
    team,
    twitch,
    plays,
    ventures, toggleVentureTask, addVenture,
    sidebarCollapsed, setSidebarCollapsed,
  }
}

function autoAssign(prompt: string): string {
  const lower = prompt.toLowerCase()
  if (lower.match(/code|build|develop|implement|fix|debug|api|function|component/)) return 'Claude'
  if (lower.match(/research|find|search|analyze|compare|investigate|look up/)) return 'Scout'
  if (lower.match(/design|ui|ux|layout|style|visual|mockup|wireframe/)) return 'Pixel'
  if (lower.match(/data|scrape|analytics|chart|graph|number|statistic|csv/)) return 'DataBot'
  if (lower.match(/security|scan|vulnerability|audit|protect|monitor/)) return 'Guardian'
  if (lower.match(/write|content|copy|email|blog|article|script|essay/)) return 'Scribe'
  return 'Claude'
}
