export type TabId = 'dashboard' | 'ai-hub' | 'twitch' | 'youtube' | 'sports' | 'amazon-fba' | 'web-scraper' | 'lead-scraper' | 'pc-control' | 'ventures' | 'homework'

export interface Tab {
  id: TabId
  label: string
  icon: string
  color?: string
}

export type AgentStatus = 'running' | 'completed' | 'paused' | 'error'

export interface AgentTask {
  id: string
  name: string
  agent: string
  status: AgentStatus
  progress: number
  description: string
  startedAt: string
  estimatedCompletion?: string
}

export interface AITeamMember {
  id: string
  name: string
  role: string
  model: string
  status: 'active' | 'idle' | 'offline'
  currentTask?: string
  avatar: string
}

export interface TwitchConfig {
  channelName: string
  isLive: boolean
  viewerCount: number
  uptime: string
  chatBot: boolean
  autoModeration: boolean
  scheduledStreams: ScheduledStream[]
}

export interface ScheduledStream {
  id: string
  title: string
  game: string
  scheduledAt: string
  duration: string
}

export interface BettingPlay {
  id: string
  sport: string
  event: string
  pick: string
  odds: string
  impliedProb: number
  modelProb: number
  edge: number
  confidence: 'high' | 'medium' | 'low'
  bookmaker: string
  kickoff: string
}

export interface VentureProject {
  id: string
  name: string
  description: string
  status: 'ideation' | 'building' | 'launched' | 'paused'
  progress: number
  tasks: VentureTask[]
}

export interface VentureTask {
  id: string
  title: string
  completed: boolean
}

export interface YouTubeChannel {
  name: string
  subscribers: string
  totalViews: string
  videos: number
  connected: boolean
}

export interface YouTubeVideo {
  id: string
  title: string
  status: 'published' | 'scheduled' | 'draft' | 'processing'
  views: string
  likes: string
  scheduledAt?: string
  thumbnail?: string
}

export interface AmazonProduct {
  id: string
  asin: string
  title: string
  price: number
  bsr: number
  category: string
  monthlySales: number
  revenue: number
  reviews: number
  rating: number
  fbaFees: number
  profit: number
  margin: number
  status: 'researching' | 'sourcing' | 'listed' | 'selling'
}

export interface ScraperJob {
  id: string
  name: string
  url: string
  status: 'running' | 'completed' | 'paused' | 'error' | 'queued'
  progress: number
  pagesScraped: number
  dataPoints: number
  startedAt: string
  schedule?: string
}

export interface Lead {
  id: string
  name: string
  email: string
  company: string
  title: string
  location: string
  industry: string
  source: string
  score: number
  status: 'new' | 'contacted' | 'qualified' | 'converted'
  phone?: string
  linkedin?: string
}
