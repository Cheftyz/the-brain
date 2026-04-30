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
      { id: 'dashboard' as TabId, label: 'Dashboard', icon: LayoutDashboard },
      { id: 'ai-hub' as TabId, label: 'AI Hub', icon: Bot },
      { id: 'pc-control' as TabId, label: 'PC Control', icon: Monitor },
    ],
  },
  {
    label: 'Automation',
    items: [
      { id: 'twitch' as TabId, label: 'Twitch', icon: Tv },
      { id: 'youtube' as TabId, label: 'YouTube', icon: PlaySquare },
    ],
  },
  {
    label: 'Business',
    items: [
      { id: 'sports' as TabId, label: 'Sports Betting', icon: TrendingUp },
      { id: 'amazon-fba' as TabId, label: 'Amazon FBA', icon: Package },
      { id: 'ventures' as TabId, label: 'Ventures', icon: Rocket },
    ],
  },
  {
    label: 'Education',
    items: [
      { id: 'homework' as TabId, label: 'Homework', icon: GraduationCap },
    ],
  },
  {
    label: 'Tools',
    items: [
      { id: 'web-scraper' as TabId, label: 'Web Scraper', icon: Globe },
      { id: 'lead-scraper' as TabId, label: 'Lead Scraper', icon: UserSearch },
    ],
  },
]

export function Sidebar({ activeTab, onTabChange, collapsed, onToggleCollapse }: SidebarProps) {
  return (
    <motion.aside
      animate={{ width: collapsed ? 64 : 220 }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      className="h-full flex flex-col relative z-10 flex-shrink-0"
      style={{
        background: 'linear-gradient(180deg, rgba(139,92,246,0.04) 0%, rgba(8,5,18,0.98) 100%)',
        borderRight: '1px solid rgba(139,92,246,0.08)',
      }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 h-[60px]">
        <div className="w-8 h-8 rounded-[10px] flex items-center justify-center flex-shrink-0 glow-accent"
          style={{ background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)' }}>
          <Brain size={16} className="text-white" />
        </div>
        {!collapsed && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="overflow-hidden">
            <h1 className="text-[13px] font-bold tracking-wide gradient-text whitespace-nowrap">THE BRAIN</h1>
          </motion.div>
        )}
      </div>

      <div className="section-divider mx-3" />

      {/* Nav */}
      <nav className="flex-1 pt-3 px-2 overflow-y-auto space-y-5">
        {NAV_SECTIONS.map(section => (
          <div key={section.label}>
            {!collapsed && (
              <p className="text-[9px] font-semibold text-text-muted uppercase tracking-[0.15em] px-3 mb-2">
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
                      w-full flex items-center gap-2.5 px-3 py-[7px] rounded-xl text-[12px] font-medium
                      transition-all duration-200 cursor-pointer relative
                      ${isActive
                        ? 'text-white'
                        : 'text-text-secondary hover:text-text-primary hover:bg-glass-hover'
                      }
                    `}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="sidebarActive"
                        className="absolute inset-0 rounded-xl"
                        style={{
                          background: 'linear-gradient(135deg, rgba(139,92,246,0.2), rgba(139,92,246,0.08))',
                          border: '1px solid rgba(139,92,246,0.15)',
                          boxShadow: '0 0 20px rgba(139,92,246,0.1)',
                        }}
                        transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
                      />
                    )}
                    <Icon size={16} className={`flex-shrink-0 relative z-10 ${isActive ? 'text-accent' : ''}`} />
                    {!collapsed && <span className="whitespace-nowrap truncate relative z-10">{item.label}</span>}
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="section-divider mx-3" />

      <div className="p-2">
        <button
          onClick={onToggleCollapse}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-text-muted hover:text-text-secondary hover:bg-glass-hover transition-colors cursor-pointer"
        >
          {collapsed ? <ChevronRight size={13} /> : <ChevronLeft size={13} />}
          {!collapsed && <span className="text-[10px]">Collapse</span>}
        </button>
      </div>
    </motion.aside>
  )
}
