import { Search, Bell, Circle } from 'lucide-react'
import type { TabId } from '@/types'

const TAB_TITLES: Record<TabId, string> = {
  dashboard: 'Dashboard',
  'ai-hub': 'AI Hub',
  twitch: 'Twitch',
  youtube: 'YouTube',
  sports: 'Sports Betting',
  'amazon-fba': 'Amazon FBA',
  'web-scraper': 'Web Scraper',
  'lead-scraper': 'Lead Scraper',
  'pc-control': 'PC Control',
  ventures: 'Ventures',
  homework: 'Homework',
}

interface HeaderProps {
  activeTab: TabId
  activeAgents: number
}

export function Header({ activeTab, activeAgents }: HeaderProps) {
  return (
    <header className="h-[52px] flex items-center justify-between px-6 flex-shrink-0"
      style={{
        borderBottom: '1px solid rgba(139,92,246,0.06)',
        background: 'rgba(8,5,18,0.6)',
        backdropFilter: 'blur(40px)',
      }}>
      <div className="flex items-center gap-3">
        <h2 className="text-[14px] font-semibold text-text-primary tracking-tight">
          {TAB_TITLES[activeTab]}
        </h2>
        {activeAgents > 0 && (
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold"
            style={{ background: 'rgba(52,211,153,0.08)', color: 'rgb(52,211,153)' }}>
            <Circle size={4} className="fill-current" />
            {activeAgents} active
          </div>
        )}
      </div>

      <div className="flex items-center gap-2">
        <div className="flex items-center gap-2 px-3 py-[6px] rounded-xl text-text-muted"
          style={{
            background: 'rgba(139,92,246,0.04)',
            border: '1px solid rgba(139,92,246,0.06)',
          }}>
          <Search size={12} />
          <input type="text" placeholder="Search..." className="bg-transparent outline-none text-[11px] text-text-primary placeholder-text-muted w-32" />
          <kbd className="text-[8px] text-text-muted px-1.5 py-0.5 rounded font-mono" style={{ background: 'rgba(139,92,246,0.08)' }}>Ctrl+K</kbd>
        </div>
        <button className="p-2 rounded-xl hover:bg-glass-hover transition-colors text-text-muted relative cursor-pointer">
          <Bell size={15} />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full pulse-dot" style={{ background: '#fb923c' }} />
        </button>
      </div>
    </header>
  )
}
