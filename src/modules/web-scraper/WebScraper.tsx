import { motion } from 'framer-motion'
import { useState } from 'react'
import {
  Globe,
  Play,
  Pause,
  Download,
  Plus,
  Database,
  Clock,
  FileJson,
  Code2,
  Layers,
  Zap,
  Eye,
} from 'lucide-react'
import type { ScraperJob } from '@/types'

const STATUS_CONFIG = {
  running: { color: 'text-success', bg: 'bg-success-soft', label: 'Running' },
  completed: { color: 'text-accent', bg: 'bg-accent-soft', label: 'Done' },
  paused: { color: 'text-warning', bg: 'bg-warning-soft', label: 'Paused' },
  error: { color: 'text-danger', bg: 'bg-danger-soft', label: 'Error' },
  queued: { color: 'text-text-muted', bg: 'bg-glass-hover', label: 'Queued' },
}

export function WebScraper() {
  const [jobs, setJobs] = useState<ScraperJob[]>([])
  const [url, setUrl] = useState('')
  const [jobName, setJobName] = useState('')

  const totalDataPoints = jobs.reduce((s, j) => s + j.dataPoints, 0)
  const totalPages = jobs.reduce((s, j) => s + j.pagesScraped, 0)

  const startScrape = () => {
    if (!url.trim()) return
    const newJob: ScraperJob = {
      id: Date.now().toString(),
      name: jobName.trim() || url,
      url,
      status: 'queued',
      progress: 0,
      pagesScraped: 0,
      dataPoints: 0,
      startedAt: 'Just now',
    }
    setJobs(prev => [newJob, ...prev])
    setUrl('')
    setJobName('')
  }

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6">
      {/* Quick Launch */}
      <div className="glass-card p-5">
        <h3 className="text-sm font-semibold text-text-primary mb-4 flex items-center gap-2">
          <Zap size={16} className="text-scraper" />
          Quick Scrape
        </h3>
        <div className="flex gap-3 mb-2">
          <input
            type="text"
            value={jobName}
            onChange={e => setJobName(e.target.value)}
            placeholder="Job name (optional)"
            className="w-48 px-3 py-2.5 rounded-xl text-sm text-text-primary outline-none"
            style={{ background: 'rgba(139,92,246,0.05)', border: '1px solid rgba(139,92,246,0.1)' }}
          />
        </div>
        <div className="flex gap-3">
          <div className="flex-1 flex items-center gap-2 px-4 py-3 rounded-xl"
            style={{ background: 'rgba(56,189,248,0.04)', border: '1px solid rgba(56,189,248,0.12)' }}>
            <Globe size={16} className="text-scraper" />
            <input
              type="text"
              value={url}
              onChange={e => setUrl(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && startScrape()}
              placeholder="Enter URL to scrape (e.g., https://example.com/products)"
              className="flex-1 bg-transparent outline-none text-sm text-text-primary"
              style={{ color: 'rgba(255,255,255,0.8)' }}
            />
          </div>
          <button
            onClick={startScrape}
            className="flex items-center gap-2 px-5 py-3 rounded-xl text-white font-medium text-sm transition-colors cursor-pointer"
            style={{ background: 'linear-gradient(135deg, #38bdf8, #0ea5e9)' }}>
            <Play size={14} />
            Start Scrape
          </button>
          <button className="flex items-center gap-2 px-4 py-3 rounded-xl text-text-secondary text-sm hover:text-text-primary transition-colors cursor-pointer"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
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
          {jobs.length === 0 && (
            <div className="flex flex-col items-center justify-center py-16 text-center glass-card">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-3"
                style={{ background: 'rgba(56,189,248,0.08)', border: '1px solid rgba(56,189,248,0.15)' }}>
                <Globe size={22} className="text-scraper" />
              </div>
              <p className="text-[12px] font-semibold text-text-primary mb-1">No scraper jobs yet</p>
              <p className="text-[10px] text-text-muted">Enter a URL above and click Start Scrape to create your first job.</p>
            </div>
          )}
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
