import { motion } from 'framer-motion'
import { useState } from 'react'
import {
  Globe,
  Play,
  Pause,
  RotateCcw,
  Download,
  Plus,
  Database,
  Clock,
  FileJson,
  Code2,
  Layers,
  Zap,
  Settings2,
  Trash2,
  Eye,
} from 'lucide-react'
import type { ScraperJob } from '@/types'

const MOCK_JOBS: ScraperJob[] = [
  { id: '1', name: 'Competitor Pricing Monitor', url: 'amazon.com/category/*', status: 'running', progress: 72, pagesScraped: 1847, dataPoints: 14230, startedAt: '12 min ago', schedule: 'Every 6 hours' },
  { id: '2', name: 'Social Media Trend Scraper', url: 'twitter.com/trending', status: 'running', progress: 45, pagesScraped: 523, dataPoints: 8940, startedAt: '5 min ago' },
  { id: '3', name: 'Real Estate Listings', url: 'zillow.com/search/*', status: 'completed', progress: 100, pagesScraped: 3200, dataPoints: 25600, startedAt: '1 hr ago' },
  { id: '4', name: 'Job Market Analysis', url: 'linkedin.com/jobs/*', status: 'paused', progress: 34, pagesScraped: 890, dataPoints: 4450, startedAt: '30 min ago' },
  { id: '5', name: 'News Aggregator', url: 'news.google.com/*', status: 'queued', progress: 0, pagesScraped: 0, dataPoints: 0, startedAt: 'Queued' },
]

const STATUS_CONFIG = {
  running: { color: 'text-success', bg: 'bg-success-soft', label: 'Running' },
  completed: { color: 'text-accent', bg: 'bg-accent-soft', label: 'Done' },
  paused: { color: 'text-warning', bg: 'bg-warning-soft', label: 'Paused' },
  error: { color: 'text-danger', bg: 'bg-danger-soft', label: 'Error' },
  queued: { color: 'text-text-muted', bg: 'bg-glass-hover', label: 'Queued' },
}

export function WebScraper() {
  const [jobs] = useState(MOCK_JOBS)
  const [url, setUrl] = useState('')

  const totalDataPoints = jobs.reduce((s, j) => s + j.dataPoints, 0)
  const totalPages = jobs.reduce((s, j) => s + j.pagesScraped, 0)

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6">
      {/* Quick Launch */}
      <div className="glass-card p-5">
        <h3 className="text-sm font-semibold text-text-primary mb-4 flex items-center gap-2">
          <Zap size={16} className="text-scraper" />
          Quick Scrape
        </h3>
        <div className="flex gap-3">
          <div className="flex-1 flex items-center gap-2 px-4 py-3 rounded-xl bg-glass border border-glass-border focus-within:border-scraper/50 transition-colors">
            <Globe size={16} className="text-text-muted" />
            <input
              type="text"
              value={url}
              onChange={e => setUrl(e.target.value)}
              placeholder="Enter URL to scrape (e.g., https://example.com/products)"
              className="flex-1 bg-transparent outline-none text-sm text-text-primary placeholder-text-muted"
            />
          </div>
          <button className="flex items-center gap-2 px-5 py-3 rounded-xl bg-scraper text-white font-medium text-sm hover:bg-scraper/90 transition-colors cursor-pointer">
            <Play size={14} />
            Start Scrape
          </button>
          <button className="flex items-center gap-2 px-4 py-3 rounded-xl bg-glass-hover text-text-secondary text-sm hover:text-text-primary transition-colors cursor-pointer">
            <Code2 size={14} />
            Advanced
          </button>
        </div>
        <div className="flex gap-2 mt-3">
          {['CSS Selector', 'XPath', 'AI Auto-Detect', 'Full Page', 'API Mode'].map(mode => (
            <button key={mode} className="px-3 py-1.5 rounded-lg bg-glass-hover text-[10px] text-text-muted hover:text-text-secondary font-medium transition-colors cursor-pointer">
              {mode}
            </button>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { icon: Layers, label: 'Active Jobs', value: String(jobs.filter(j => j.status === 'running').length), color: 'text-scraper' },
          { icon: Database, label: 'Data Points', value: totalDataPoints.toLocaleString(), color: 'text-accent' },
          { icon: Globe, label: 'Pages Scraped', value: totalPages.toLocaleString(), color: 'text-success' },
          { icon: FileJson, label: 'Exports Ready', value: '3', color: 'text-warning' },
        ].map(({ icon: Icon, label, value, color }, i) => (
          <motion.div key={label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="glass-card p-4 stat-glow">
            <div className="flex items-center gap-2 mb-2">
              <Icon size={16} className={color} />
              <span className="text-[10px] text-text-muted">{label}</span>
            </div>
            <p className="text-xl font-bold text-text-primary">{value}</p>
          </motion.div>
        ))}
      </div>

      {/* Jobs List */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-semibold text-text-primary">Scraper Jobs</h3>
          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-scraper-soft text-scraper text-xs font-medium cursor-pointer hover:bg-scraper/20 transition-colors">
            <Plus size={12} />
            New Job
          </button>
        </div>
        <div className="space-y-3">
          {jobs.map((job, i) => {
            const config = STATUS_CONFIG[job.status]
            return (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="glass-card-sm p-4 hover:bg-glass-hover transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-xl ${config.bg} flex items-center justify-center flex-shrink-0`}>
                    <Globe size={18} className={config.color} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="text-sm font-semibold text-text-primary">{job.name}</h4>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full ${config.bg} ${config.color} font-bold`}>{config.label}</span>
                      {job.schedule && <span className="text-[10px] text-text-muted flex items-center gap-1"><Clock size={9} />{job.schedule}</span>}
                    </div>
                    <p className="text-[10px] text-text-muted">{job.url}</p>
                  </div>
                  <div className="flex items-center gap-6 text-xs text-text-secondary flex-shrink-0">
                    <div className="text-right">
                      <p className="font-medium">{job.pagesScraped.toLocaleString()} pages</p>
                      <p className="text-[10px] text-text-muted">{job.dataPoints.toLocaleString()} data points</p>
                    </div>
                    <div className="w-28">
                      <div className="flex justify-between mb-1">
                        <span className="text-xs font-bold text-text-primary">{job.progress}%</span>
                      </div>
                      <div className="h-1.5 bg-glass rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${job.progress}%` }}
                          transition={{ duration: 1 }}
                          className={`h-full rounded-full ${job.status === 'running' ? 'bg-scraper progress-active' : job.status === 'completed' ? 'bg-accent' : 'bg-warning'}`}
                        />
                      </div>
                    </div>
                    <div className="flex gap-1">
                      {job.status === 'running' ? (
                        <button className="p-1.5 rounded-lg hover:bg-warning-soft cursor-pointer"><Pause size={14} className="text-warning" /></button>
                      ) : (
                        <button className="p-1.5 rounded-lg hover:bg-success-soft cursor-pointer"><Play size={14} className="text-success" /></button>
                      )}
                      <button className="p-1.5 rounded-lg hover:bg-glass-hover cursor-pointer"><Download size={14} className="text-text-muted" /></button>
                      <button className="p-1.5 rounded-lg hover:bg-glass-hover cursor-pointer"><Eye size={14} className="text-text-muted" /></button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
