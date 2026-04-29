import { Search, Bell, Plus, Sparkles, Circle } from 'lucide-react'
import type { TabId } from '@/types'

const TAB_TITLES: Record<TabId, string> = {
  dashboard: 'Agent Dashboard',
  'ai-hub': 'AI Hub',
  twitch: 'Twitch Command Center',
  youtube: 'YouTube Studio',
  sports: 'Sports Betting Analytics',
  'amazon-fba': 'Amazon FBA',
  'web-scraper': 'Web Scraper',
  'lead-scraper': 'Lead Scraper',
  'pc-control': 'PC Remote Control',
  ventures: 'Ventures',
  homework: 'Homework',
}

interface HeaderProps {
  activeTab: TabId
}

export function Header({ activeTab }: HeaderProps) {
  return (
    <header className="h-14 border-b border-glass-border flex items-center justify-between px-6 bg-glass/30 backdrop-blur-2xl flex-shrink-0">
      <div className="flex items-center gap-3">
        <h2 className="text-base font-semibold text-text-primary tracking-tight">
          {TAB_TITLES[activeTab]}
        </h2>
        <div className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-success-soft/60 text-success text-[10px] font-semibold">
          <Circle size={5} className="fill-current" />
          <span>5 agents active</span>
        </div>
      </div>

      <div className="flex items-center gap-2.5">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-glass border border-glass-border focus-within:border-accent/30 transition-colors">
          <Search size={13} className="text-text-muted" />
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent outline-none text-xs text-text-primary placeholder-text-muted w-40"
          />
          <kbd className="text-[9px] text-text-muted bg-glass-hover px-1.5 py-0.5 rounded font-mono">
            Ctrl+K
          </kbd>
        </div>

        <button className="p-2 rounded-xl hover:bg-glass-hover transition-colors text-text-secondary hover:text-text-primary relative cursor-pointer">
          <Bell size={16} />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-accent rounded-full pulse-dot" />
        </button>

        <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-accent hover:bg-accent/90 text-white text-xs font-semibold transition-all hover:shadow-lg hover:shadow-accent/20 cursor-pointer">
          <Plus size={12} />
          <span>New Task</span>
        </button>
      </div>
    </header>
  )
}
