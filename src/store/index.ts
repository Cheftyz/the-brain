import { useState, useCallback } from 'react'
import type { AgentTask, AITeamMember, TwitchConfig, BettingPlay, VentureProject, TabId } from '@/types'

const MOCK_AGENTS: AgentTask[] = [
  {
    id: '1',
    name: 'Content Scraper',
    agent: 'Scraper Bot',
    status: 'running',
    progress: 67,
    description: 'Scraping trending topics across social platforms',
    startedAt: '2 min ago',
    estimatedCompletion: '~3 min',
  },
  {
    id: '2',
    name: 'Odds Analyzer',
    agent: 'Sports AI',
    status: 'running',
    progress: 42,
    description: 'Analyzing NBA player props for value bets',
    startedAt: '5 min ago',
    estimatedCompletion: '~8 min',
  },
  {
    id: '3',
    name: 'Twitch Chat Moderator',
    agent: 'Mod Bot',
    status: 'running',
    progress: 100,
    description: 'Monitoring chat for spam and toxic messages',
    startedAt: '1 hr ago',
  },
  {
    id: '4',
    name: 'Market Research',
    agent: 'Research AI',
    status: 'paused',
    progress: 23,
    description: 'Compiling competitor analysis for venture #3',
    startedAt: '15 min ago',
  },
  {
    id: '5',
    name: 'Code Generator',
    agent: 'Claude',
    status: 'running',
    progress: 85,
    description: 'Building authentication module for new SaaS project',
    startedAt: '10 min ago',
    estimatedCompletion: '~2 min',
  },
]

const MOCK_TEAM: AITeamMember[] = [
  { id: '1', name: 'Claude', role: 'Lead Developer & Strategist', model: 'Opus 4', status: 'active', currentTask: 'Building auth module', avatar: '🧠' },
  { id: '2', name: 'Scout', role: 'Research & Analysis', model: 'Sonnet 4', status: 'active', currentTask: 'Market research', avatar: '🔍' },
  { id: '3', name: 'Pixel', role: 'UI/UX Designer', model: 'GPT-4o', status: 'idle', avatar: '🎨' },
  { id: '4', name: 'DataBot', role: 'Data Pipeline & Analytics', model: 'Gemini Pro', status: 'active', currentTask: 'Processing odds data', avatar: '📊' },
  { id: '5', name: 'Guardian', role: 'Security & Monitoring', model: 'Haiku 4', status: 'active', currentTask: 'Monitoring systems', avatar: '🛡️' },
  { id: '6', name: 'Scribe', role: 'Content & Copy', model: 'Sonnet 4', status: 'offline', avatar: '✍️' },
]

const MOCK_TWITCH: TwitchConfig = {
  channelName: 'thebrain_live',
  isLive: false,
  viewerCount: 0,
  uptime: '0:00:00',
  chatBot: true,
  autoModeration: true,
  scheduledStreams: [
    { id: '1', title: 'Building The Brain Live', game: 'Software & Game Dev', scheduledAt: 'Today 8:00 PM', duration: '3h' },
    { id: '2', title: 'Sports Betting Analysis', game: 'Just Chatting', scheduledAt: 'Tomorrow 6:00 PM', duration: '2h' },
  ],
}

const MOCK_PLAYS: BettingPlay[] = [
  { id: '1', sport: 'NBA', event: 'Lakers vs Celtics', pick: 'LeBron Over 27.5 pts', odds: '+105', impliedProb: 48.8, modelProb: 58.2, edge: 9.4, confidence: 'high', bookmaker: 'DraftKings', kickoff: 'Tonight 7:30 PM' },
  { id: '2', sport: 'NFL', event: 'Chiefs vs Bills', pick: 'Mahomes Over 285.5 yds', odds: '-110', impliedProb: 52.4, modelProb: 61.0, edge: 8.6, confidence: 'high', bookmaker: 'FanDuel', kickoff: 'Sunday 4:25 PM' },
  { id: '3', sport: 'MLB', event: 'Yankees vs Red Sox', pick: 'Over 8.5 runs', odds: '+100', impliedProb: 50.0, modelProb: 56.3, edge: 6.3, confidence: 'medium', bookmaker: 'BetMGM', kickoff: 'Tomorrow 1:05 PM' },
  { id: '4', sport: 'UFC', event: 'UFC 320', pick: 'Fighter A by KO/TKO', odds: '+250', impliedProb: 28.6, modelProb: 37.1, edge: 8.5, confidence: 'medium', bookmaker: 'Caesars', kickoff: 'Saturday 10:00 PM' },
  { id: '5', sport: 'NBA', event: 'Nuggets vs Suns', pick: 'Jokic Over 11.5 reb', odds: '-105', impliedProb: 51.2, modelProb: 59.8, edge: 8.6, confidence: 'high', bookmaker: 'DraftKings', kickoff: 'Tonight 10:00 PM' },
]

const MOCK_VENTURES: VentureProject[] = [
  {
    id: '1', name: 'The Brain', description: 'Central AI control hub', status: 'building', progress: 35,
    tasks: [
      { id: 't1', title: 'Core UI shell', completed: true },
      { id: 't2', title: 'Agent dashboard', completed: false },
      { id: 't3', title: 'AI Hub integration', completed: false },
      { id: 't4', title: 'Twitch automation', completed: false },
      { id: 't5', title: 'Sports betting module', completed: false },
    ],
  },
  {
    id: '2', name: 'AI Content Agency', description: 'Automated content creation pipeline', status: 'ideation', progress: 10,
    tasks: [
      { id: 't6', title: 'Market research', completed: true },
      { id: 't7', title: 'Define service tiers', completed: false },
      { id: 't8', title: 'Build landing page', completed: false },
    ],
  },
  {
    id: '3', name: 'Betting Analytics SaaS', description: 'Subscription odds analysis platform', status: 'ideation', progress: 5,
    tasks: [
      { id: 't9', title: 'Validate market demand', completed: false },
      { id: 't10', title: 'Design pricing model', completed: false },
    ],
  },
]

export function useBrainStore() {
  const [activeTab, setActiveTab] = useState<TabId>('dashboard')
  const [agents, setAgents] = useState<AgentTask[]>(MOCK_AGENTS)
  const [team] = useState<AITeamMember[]>(MOCK_TEAM)
  const [twitch] = useState<TwitchConfig>(MOCK_TWITCH)
  const [plays] = useState<BettingPlay[]>(MOCK_PLAYS)
  const [ventures, setVentures] = useState<VentureProject[]>(MOCK_VENTURES)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  const updateAgentProgress = useCallback((id: string, progress: number) => {
    setAgents(prev => prev.map(a => a.id === id ? { ...a, progress: Math.min(progress, 100) } : a))
  }, [])

  const toggleVentureTask = useCallback((ventureId: string, taskId: string) => {
    setVentures(prev => prev.map(v => v.id === ventureId ? {
      ...v,
      tasks: v.tasks.map(t => t.id === taskId ? { ...t, completed: !t.completed } : t),
      progress: Math.round(v.tasks.filter(t => t.id === taskId ? !t.completed : t.completed).length / v.tasks.length * 100),
    } : v))
  }, [])

  return {
    activeTab, setActiveTab,
    agents, updateAgentProgress,
    team,
    twitch,
    plays,
    ventures, toggleVentureTask,
    sidebarCollapsed, setSidebarCollapsed,
  }
}
