import { motion } from 'framer-motion'
import {
  Brain,
  LayoutDashboard,
  Bot,
  Tv,
  TrendingUp,
  Monitor,
  Rocket,
  ChevronLeft,
  ChevronRight,
  PlaySquare,
  Package,
  Globe,
  UserSearch,
  GraduationCap,
} from 'lucide-react'
import type { TabId } from '@/types'

interface SidebarProps {
  activeTab: TabId
  onTabChange: (tab: TabId) => void
  collapsed: boolean
  onToggleCollapse: () => void
}

const NAV_SECTIONS = [
  {
    label: 'Command',
    items: [
      { id: 'dashboard' as TabId, label: 'Dashboard', icon: LayoutDashboard, color: 'text-accent' },
      { id: 'ai-hub' as TabId, label: 'AI Hub', icon: Bot, color: 'text-accent' },
      { id: 'pc-control' as TabId, label: 'PC Control', icon: Monitor, color: 'text-accent' },
    ],
  },
  {
    label: 'Automation',
    items: [
      { id: 'twitch' as TabId, label: 'Twitch', icon: Tv, color: 'text-twitch' },
      { id: 'youtube' as TabId, label: 'YouTube', icon: PlaySquare, color: 'text-youtube' },
    ],
  },
  {
    label: 'Business',
    items: [
      { id: 'sports' as TabId, label: 'Sports Betting', icon: TrendingUp, color: 'text-success' },
      { id: 'amazon-fba' as TabId, label: 'Amazon FBA', icon: Package, color: 'text-amazon' },
      { id: 'ventures' as TabId, label: 'Ventures', icon: Rocket, color: 'text-twitch' },
    ],
  },
  {
    label: 'Education',
    items: [
      { id: 'homework' as TabId, label: 'Homework', icon: GraduationCap, color: 'text-warning' },
    ],
  },
  {
    label: 'Tools',
    items: [
      { id: 'web-scraper' as TabId, label: 'Web Scraper', icon: Globe, color: 'text-scraper' },
      { id: 'lead-scraper' as TabId, label: 'Lead Scraper', icon: UserSearch, color: 'text-leads' },
    ],
  },
]

export function Sidebar({ activeTab, onTabChange, collapsed, onToggleCollapse }: SidebarProps) {
  return (
    <motion.aside
      animate={{ width: collapsed ? 68 : 230 }}
      transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
      className="h-full flex flex-col border-r border-glass-border bg-gradient-to-b from-glass to-transparent backdrop-blur-2xl relative z-10 flex-shrink-0"
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 h-16 border-b border-glass-border">
        <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-accent to-purple-500 flex items-center justify-center glow-accent flex-shrink-0">
          <Brain size={18} className="text-white" />
        </div>
        {!collapsed && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="overflow-hidden">
            <h1 className="text-sm font-bold tracking-wide gradient-text whitespace-nowrap">THE BRAIN</h1>
            <p className="text-[9px] text-text-muted tracking-[0.2em] uppercase">Control Center</p>
          </motion.div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 py-2 px-2 overflow-y-auto space-y-4">
        {NAV_SECTIONS.map(section => (
          <div key={section.label}>
            {!collapsed && (
              <p className="text-[9px] font-bold text-text-muted uppercase tracking-[0.2em] px-3 mb-1.5">
                {section.label}
              </p>
            )}
            <div className="space-y-0.5">
              {section.items.map(item => {
                const isActive = activeTab === item.id
                const Icon = item.icon
                return (
                  <button
                    key={item.id}
                    onClick={() => onTabChange(item.id)}
                    className={`
                      w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-[13px] font-medium
                      transition-all duration-200 cursor-pointer relative group
                      ${isActive
                        ? 'text-text-primary bg-glass-strong'
                        : 'text-text-secondary hover:text-text-primary hover:bg-glass-hover'
                      }
                    `}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="sidebarActive"
                        className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-full bg-accent"
                        transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
                      />
                    )}
                    <Icon size={17} className={`flex-shrink-0 ${isActive ? item.color : 'text-text-muted group-hover:text-text-secondary'} transition-colors`} />
                    {!collapsed && <span className="whitespace-nowrap truncate">{item.label}</span>}
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Collapse */}
      <div className="p-2 border-t border-glass-border">
        <button
          onClick={onToggleCollapse}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-text-muted hover:text-text-secondary hover:bg-glass-hover transition-colors cursor-pointer"
        >
          {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
          {!collapsed && <span className="text-[11px]">Collapse</span>}
        </button>
      </div>
    </motion.aside>
  )
}
