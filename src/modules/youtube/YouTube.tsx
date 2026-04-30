import { motion } from 'framer-motion'
import { useState } from 'react'
import {
  Play,
  Upload,
  Calendar,
  BarChart3,
  Eye,
  ThumbsUp,
  Clock,
  Video,
  Users,
  TrendingUp,
  Wand2,
  FileText,
  Image,
  Mic,
  Settings2,
  RefreshCw,
} from 'lucide-react'
import type { YouTubeVideo } from '@/types'

const STATUS_CONFIG = {
  published: { color: 'text-success', bg: 'bg-success-soft', label: 'Live' },
  scheduled: { color: 'text-accent', bg: 'bg-accent-soft', label: 'Scheduled' },
  draft: { color: 'text-text-muted', bg: 'bg-glass-hover', label: 'Draft' },
  processing: { color: 'text-warning', bg: 'bg-warning-soft', label: 'Processing' },
}

export function YouTube() {
  const [videos] = useState<YouTubeVideo[]>([])

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6">
      {/* Channel Stats */}
      <div className="glass-card p-4 flex items-center gap-3 text-[11px]" style={{ borderLeft: '3px solid rgba(255,50,50,0.4)' }}>
        <Video size={14} className="text-youtube flex-shrink-0" />
        <span className="text-text-muted">Add <code className="text-accent">VITE_YOUTUBE_API_KEY</code> to your <code className="text-accent">.env</code> file to load real channel stats and videos.</span>
      </div>
      <div className="grid grid-cols-5 gap-4">
        {[
          { icon: Users, label: 'Subscribers', value: '—', trend: 'Connect API', color: 'text-youtube' },
          { icon: Eye, label: 'Total Views', value: '—', trend: 'Connect API', color: 'text-accent' },
          { icon: Video, label: 'Videos', value: String(videos.length), trend: 'uploaded', color: 'text-twitch' },
          { icon: ThumbsUp, label: 'Avg Likes', value: '—', trend: 'Connect API', color: 'text-success' },
          { icon: TrendingUp, label: 'Watch Time', value: '—', trend: 'Connect API', color: 'text-warning' },
        ].map(({ icon: Icon, label, value, trend, color }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="glass-card p-4 stat-glow"
          >
            <div className="flex items-center gap-2 mb-3">
              <div className={`w-9 h-9 rounded-xl bg-glass-strong flex items-center justify-center`}>
                <Icon size={16} className={color} />
              </div>
            </div>
            <p className="text-xl font-bold text-text-primary">{value}</p>
            <p className="text-[10px] text-text-muted mt-0.5">{label}</p>
            <p className="text-[10px] text-success mt-1">{trend}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* AI Automation Tools */}
        <div className="col-span-1 glass-card p-5">
          <h3 className="text-sm font-semibold text-text-primary mb-4 flex items-center gap-2">
            <Wand2 size={16} className="text-youtube" />
            AI Automation
          </h3>
          <div className="space-y-2">
            {[
              { icon: FileText, label: 'Generate Script', desc: 'AI writes full video scripts' },
              { icon: Image, label: 'Create Thumbnail', desc: 'Auto-generate click-worthy thumbnails' },
              { icon: Mic, label: 'AI Voiceover', desc: 'Generate narration from script' },
              { icon: Calendar, label: 'Auto Schedule', desc: 'Optimal posting times via analytics' },
              { icon: FileText, label: 'SEO Optimizer', desc: 'Titles, tags & descriptions' },
              { icon: BarChart3, label: 'Trend Finder', desc: 'Discover viral topic opportunities' },
            ].map(({ icon: Icon, label, desc }) => (
              <button
                key={label}
                className="w-full flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-glass-hover transition-all text-left cursor-pointer group"
              >
                <div className="w-8 h-8 rounded-lg bg-youtube-soft flex items-center justify-center group-hover:bg-youtube/20 transition-colors">
                  <Icon size={14} className="text-youtube" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-text-primary">{label}</p>
                  <p className="text-[10px] text-text-muted">{desc}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Video Manager */}
        <div className="col-span-2 glass-card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-text-primary flex items-center gap-2">
              <Video size={16} className="text-youtube" />
              Video Manager
            </h3>
            <div className="flex gap-2">
              <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-glass-hover text-text-secondary text-xs hover:text-text-primary transition-colors cursor-pointer">
                <RefreshCw size={12} />
                Sync
              </button>
              <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-youtube text-white text-xs font-medium hover:bg-youtube/90 transition-colors cursor-pointer">
                <Upload size={12} />
                Upload
              </button>
            </div>
          </div>
          <div className="space-y-2">
            {videos.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-3"
                  style={{ background: 'rgba(255,50,50,0.08)', border: '1px solid rgba(255,50,50,0.15)' }}>
                  <Video size={22} className="text-youtube" />
                </div>
                <p className="text-[12px] font-semibold text-text-primary mb-1">No videos yet</p>
                <p className="text-[10px] text-text-muted">Connect your YouTube API key to sync your channel, or upload a video to get started.</p>
              </div>
            ) : videos.map((video, i) => {
              const config = STATUS_CONFIG[video.status]
              return (
                <motion.div
                  key={video.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-center gap-4 px-4 py-3 rounded-xl hover:bg-glass-hover transition-colors"
                >
                  <div className="w-24 h-14 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: 'rgba(255,255,255,0.04)' }}>
                    <Play size={16} className="text-text-muted" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium text-text-primary truncate">{video.title}</h4>
                    <div className="flex items-center gap-3 mt-1">
                      <span className={`text-[10px] px-2 py-0.5 rounded-full ${config.bg} ${config.color} font-bold`}>
                        {config.label}
                      </span>
                      {video.scheduledAt && (
                        <span className="text-[10px] text-text-muted flex items-center gap-1">
                          <Clock size={9} />{video.scheduledAt}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-6 text-xs text-text-secondary flex-shrink-0">
                    <span className="flex items-center gap-1"><Eye size={12} />{video.views}</span>
                    <span className="flex items-center gap-1"><ThumbsUp size={12} />{video.likes}</span>
                    <button className="p-1.5 rounded-lg hover:bg-glass-hover cursor-pointer">
                      <Settings2 size={14} className="text-text-muted" />
                    </button>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
