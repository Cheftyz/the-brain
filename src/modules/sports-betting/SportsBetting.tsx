import { motion } from 'framer-motion'
import {
  TrendingUp,
  Search,
  Filter,
  Star,
  Clock,
  BarChart3,
  Zap,
  ArrowUpRight,
  BookOpen,
  Globe,
} from 'lucide-react'
import type { BettingPlay } from '@/types'

interface SportsBettingProps {
  plays: BettingPlay[]
}

function PlayCard({ play, index }: { play: BettingPlay; index: number }) {
  const edgeColor = play.edge >= 8 ? 'text-success' : play.edge >= 5 ? 'text-warning' : 'text-text-secondary'
  const confidenceConfig = {
    high: { bg: 'bg-success-soft', text: 'text-success' },
    medium: { bg: 'bg-warning-soft', text: 'text-warning' },
    low: { bg: 'bg-danger-soft', text: 'text-danger' },
  }
  const conf = confidenceConfig[play.confidence]

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="glass-card-sm p-4 hover:bg-glass-hover transition-colors"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-accent-soft text-accent font-bold">{play.sport}</span>
          <span className="text-xs text-text-muted">{play.event}</span>
        </div>
        <span className={`text-[10px] px-2 py-0.5 rounded-full ${conf.bg} ${conf.text} font-bold uppercase`}>
          {play.confidence}
        </span>
      </div>

      <h4 className="text-sm font-bold text-text-primary mb-3">{play.pick}</h4>

      <div className="grid grid-cols-4 gap-3 mb-3">
        <div>
          <p className="text-[10px] text-text-muted mb-0.5">Odds</p>
          <p className="text-sm font-bold text-text-primary">{play.odds}</p>
        </div>
        <div>
          <p className="text-[10px] text-text-muted mb-0.5">Implied</p>
          <p className="text-sm font-medium text-text-secondary">{play.impliedProb}%</p>
        </div>
        <div>
          <p className="text-[10px] text-text-muted mb-0.5">Model</p>
          <p className="text-sm font-medium text-accent">{play.modelProb}%</p>
        </div>
        <div>
          <p className="text-[10px] text-text-muted mb-0.5">Edge</p>
          <p className={`text-sm font-bold ${edgeColor}`}>+{play.edge}%</p>
        </div>
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-glass-border">
        <div className="flex items-center gap-3 text-[10px] text-text-muted">
          <span className="flex items-center gap-1"><Clock size={10} />{play.kickoff}</span>
          <span>{play.bookmaker}</span>
        </div>
        <div className="flex gap-2">
          <button className="p-1.5 rounded-lg hover:bg-accent-soft transition-colors cursor-pointer">
            <BookOpen size={12} className="text-text-muted hover:text-accent" />
          </button>
          <button className="p-1.5 rounded-lg hover:bg-success-soft transition-colors cursor-pointer">
            <Star size={12} className="text-text-muted hover:text-success" />
          </button>
        </div>
      </div>
    </motion.div>
  )
}

export function SportsBetting({ plays }: SportsBettingProps) {
  const highConf = plays.filter(p => p.confidence === 'high').length
  const avgEdge = plays.length > 0
    ? (plays.reduce((s, p) => s + p.edge, 0) / plays.length).toFixed(1)
    : '0.0'

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6">
      {/* Stats Row */}
      <div className="grid grid-cols-4 gap-4">
        <div className="glass-card p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-success-soft flex items-center justify-center">
            <Zap size={20} className="text-success" />
          </div>
          <div>
            <p className="text-xl font-bold text-text-primary">{plays.length}</p>
            <p className="text-[10px] text-text-muted">Value Plays Found</p>
          </div>
        </div>
        <div className="glass-card p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-accent-soft flex items-center justify-center">
            <Star size={20} className="text-accent" />
          </div>
          <div>
            <p className="text-xl font-bold text-text-primary">{highConf}</p>
            <p className="text-[10px] text-text-muted">High Confidence</p>
          </div>
        </div>
        <div className="glass-card p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-warning-soft flex items-center justify-center">
            <TrendingUp size={20} className="text-warning" />
          </div>
          <div>
            <p className="text-xl font-bold text-text-primary">+{avgEdge}%</p>
            <p className="text-[10px] text-text-muted">Avg. Edge</p>
          </div>
        </div>
        <div className="glass-card p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-twitch-soft flex items-center justify-center">
            <Globe size={20} className="text-twitch" />
          </div>
          <div>
            <p className="text-xl font-bold text-text-primary">6</p>
            <p className="text-[10px] text-text-muted">Books Scanned</p>
          </div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex items-center justify-between">
        <h3 className="text-base font-semibold text-text-primary flex items-center gap-2">
          <BarChart3 size={18} className="text-accent" />
          Best Value Plays
        </h3>
        <div className="flex gap-3">
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-glass border border-glass-border">
            <Search size={14} className="text-text-muted" />
            <input
              type="text"
              placeholder="Search plays..."
              className="bg-transparent outline-none text-sm text-text-primary placeholder-text-muted w-36"
            />
          </div>
          <button className="flex items-center gap-2 px-3 py-2 rounded-xl bg-glass-hover text-text-secondary text-sm hover:text-text-primary transition-colors cursor-pointer">
            <Filter size={14} />
            Filter
          </button>
          <button className="flex items-center gap-2 px-3 py-2 rounded-xl bg-accent text-white text-sm font-medium hover:bg-accent/90 transition-colors cursor-pointer">
            <ArrowUpRight size={14} />
            Run Scraper
          </button>
        </div>
      </div>

      {/* Plays Grid */}
      <div className="grid grid-cols-2 gap-4">
        {plays.length === 0 ? (
          <div className="col-span-2 flex flex-col items-center justify-center py-20 text-center glass-card">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-3"
              style={{ background: 'rgba(139,92,246,0.08)', border: '1px solid rgba(139,92,246,0.15)' }}>
              <BarChart3 size={22} className="text-accent" />
            </div>
            <p className="text-[12px] font-semibold text-text-primary mb-1">No plays found yet</p>
            <p className="text-[10px] text-text-muted">
              Add your <code className="text-accent">VITE_ODDS_API_KEY</code> to .env and click Run Scraper to find value plays.
            </p>
          </div>
        ) : plays.map((play, i) => (
          <PlayCard key={play.id} play={play} index={i} />
        ))}
      </div>

      {/* Research Hub */}
      <div className="glass-card p-5">
        <h3 className="text-sm font-semibold text-text-primary mb-4 flex items-center gap-2">
          <BookOpen size={16} className="text-accent" />
          Expert Research Hub
        </h3>
        <div className="grid grid-cols-3 gap-4">
          {[
            { title: 'Injury Reports', desc: 'Real-time injury & lineup data', status: 'Updated 2m ago' },
            { title: 'Weather Impact', desc: 'Weather models for outdoor games', status: 'Updated 15m ago' },
            { title: 'Line Movement', desc: 'Track sharp money & line shifts', status: 'Live' },
          ].map(item => (
            <div key={item.title} className="glass-card-sm p-4 hover:bg-glass-hover transition-colors cursor-pointer">
              <h4 className="text-sm font-medium text-text-primary">{item.title}</h4>
              <p className="text-xs text-text-muted mt-1">{item.desc}</p>
              <span className="text-[10px] text-success mt-2 inline-block">{item.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
