import { motion, AnimatePresence } from 'framer-motion'
import { useState, useRef } from 'react'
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
  Link,
  FolderOpen,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Zap,
  Copy,
  ChevronDown,
  ChevronUp,
} from 'lucide-react'
import type { YouTubeVideo } from '@/types'

const STATUS_CONFIG = {
  published: { color: 'text-success', bg: 'bg-success-soft', label: 'Live' },
  scheduled: { color: 'text-accent', bg: 'bg-accent-soft', label: 'Scheduled' },
  draft: { color: 'text-text-muted', bg: 'bg-glass-hover', label: 'Draft' },
  processing: { color: 'text-warning', bg: 'bg-warning-soft', label: 'Processing' },
}

// ── Collapsible analysis section ────────────────────────────────────────────
function AnalysisSection({ title, emoji, children }: { title: string; emoji: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(true)
  return (
    <div className="rounded-xl overflow-hidden" style={{ border: '1px solid rgba(139,92,246,0.08)' }}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-2 px-4 py-3 text-left cursor-pointer hover:bg-glass-hover transition-colors"
        style={{ background: 'rgba(139,92,246,0.04)' }}
      >
        <span className="text-base">{emoji}</span>
        <span className="text-[11px] font-bold text-text-primary flex-1">{title}</span>
        {open ? <ChevronUp size={12} className="text-text-muted" /> : <ChevronDown size={12} className="text-text-muted" />}
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="px-4 py-3">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

// ── Parse the raw markdown result into display sections ─────────────────────
function parseAnalysis(raw: string) {
  // Return the raw markdown split into named sections for display
  const sections: { heading: string; content: string; emoji: string }[] = []
  const emojiMap: Record<string, string> = {
    'transcript': '📝',
    'visual': '🎬',
    'hook': '🎣',
    'intrigue': '📈',
    'stakes': '📈',
    'credibility': '✅',
    'cta': '📣',
    'scorecard': '🏆',
    'performance': '🏆',
    'repurposing': '♻️',
    'steal': '🔥',
    'what to steal': '🔥',
  }

  const lines = raw.split('\n')
  let currentSection = { heading: 'Full Analysis', content: '', emoji: '📄' }
  let inSection = false

  for (const line of lines) {
    if (line.startsWith('## ')) {
      if (inSection && currentSection.content.trim()) {
        sections.push({ ...currentSection })
      }
      const heading = line.replace(/^##\s+\d+\.\s*/, '').replace(/^##\s+/, '').trim()
      const key = Object.keys(emojiMap).find(k => heading.toLowerCase().includes(k))
      currentSection = {
        heading,
        content: '',
        emoji: key ? emojiMap[key] : '📋',
      }
      inSection = true
    } else if (inSection) {
      currentSection.content += line + '\n'
    }
  }
  if (inSection && currentSection.content.trim()) sections.push(currentSection)

  return sections.length > 0 ? sections : [{ heading: 'Analysis', content: raw, emoji: '📄' }]
}

// ── Video Analyzer Panel ─────────────────────────────────────────────────────
function VideoAnalyzer() {
  const [videoInput, setVideoInput] = useState('')
  const [status, setStatus] = useState<'idle' | 'running' | 'done' | 'error'>('idle')
  const [log, setLog] = useState<string[]>([])
  const [result, setResult] = useState<string>('')
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)
  const urlRef = useRef<HTMLInputElement>(null)

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const api = (window as any).electronAPI

  const pickFile = async () => {
    if (!api?.pickVideoFile) {
      alert('File picker requires the desktop app. Run: npm run electron:dev')
      return
    }
    const file = await api.pickVideoFile()
    if (file) setVideoInput(file)
  }

  const addLog = (msg: string) => setLog(prev => [msg, ...prev.slice(0, 30)])

  const runAnalysis = async () => {
    if (!videoInput.trim()) return
    setStatus('running')
    setLog([])
    setResult('')
    setError('')
    addLog('Starting video analysis...')

    if (api?.analyzeVideo) {
      // Desktop app — call Python script via Electron IPC
      const res = await api.analyzeVideo(videoInput.trim(), {
        onLog: (msg: string) => addLog(msg),
        onProgress: () => {},
      })

      if (res.success) {
        setResult(res.result)
        setStatus('done')
        addLog('Analysis complete.')
      } else {
        setError(res.error || 'Unknown error')
        setStatus('error')
        addLog(`Error: ${res.error}`)
      }
    } else {
      // Browser fallback — show setup instructions
      setStatus('error')
      setError('The Video Analyzer requires the desktop app to run the Python script.\n\nSetup:\n1. Install Python 3.9+\n2. Run: pip install google-genai\n3. Add VITE_GEMINI_API_KEY to .env\n4. Launch with: npm run electron:dev')
    }
  }

  const copyResult = () => {
    navigator.clipboard.writeText(result)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const sections = result ? parseAnalysis(result) : []

  return (
    <div className="glass-card flex flex-col overflow-hidden" style={{ maxHeight: '75vh' }}>
      {/* Header */}
      <div className="px-5 py-4 flex items-center gap-3 flex-shrink-0"
        style={{ borderBottom: '1px solid rgba(139,92,246,0.08)' }}>
        <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: 'rgba(255,50,50,0.1)', border: '1px solid rgba(255,50,50,0.2)' }}>
          <Zap size={18} className="text-youtube" />
        </div>
        <div>
          <h3 className="text-[13px] font-bold text-text-primary">Video Performance Analyzer</h3>
          <p className="text-[10px] text-text-muted">Transcript · Hook score · 8 performance dimensions · Repurposing playbook</p>
        </div>
        <div className="ml-auto flex items-center gap-1.5 px-2.5 py-1 rounded-full"
          style={{ background: 'rgba(139,92,246,0.08)', border: '1px solid rgba(139,92,246,0.15)' }}>
          <span className="text-[9px] font-bold" style={{ color: '#a78bfa' }}>Powered by Gemini</span>
        </div>
      </div>

      {/* Input area */}
      <div className="px-5 py-4 flex-shrink-0" style={{ borderBottom: '1px solid rgba(139,92,246,0.06)' }}>
        <div className="flex gap-2 mb-2">
          {/* URL input */}
          <div className="flex-1 flex items-center gap-2 px-3 py-2.5 rounded-xl"
            style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(139,92,246,0.1)' }}>
            <Link size={13} className="text-text-muted flex-shrink-0" />
            <input
              ref={urlRef}
              type="text"
              value={videoInput}
              onChange={e => setVideoInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && runAnalysis()}
              placeholder="YouTube URL or paste a file path (e.g. https://youtube.com/watch?v=...)"
              className="flex-1 bg-transparent outline-none text-[12px]"
              style={{ color: 'rgba(255,255,255,0.8)' }}
            />
            {videoInput && (
              <button onClick={() => setVideoInput('')} className="text-text-muted hover:text-text-primary text-xs cursor-pointer">×</button>
            )}
          </div>

          {/* Pick file button */}
          <button
            onClick={pickFile}
            className="flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-[11px] font-medium cursor-pointer transition-colors"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.5)' }}
            title="Pick a local video file"
          >
            <FolderOpen size={13} />
            Browse
          </button>

          {/* Analyze button */}
          <button
            onClick={runAnalysis}
            disabled={!videoInput.trim() || status === 'running'}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-[12px] font-bold text-white cursor-pointer disabled:opacity-30 transition-all"
            style={{
              background: 'linear-gradient(135deg, #ff2222, #cc0000)',
              boxShadow: videoInput.trim() && status !== 'running' ? '0 0 20px rgba(255,50,50,0.3)' : 'none',
            }}
          >
            {status === 'running'
              ? <><Loader2 size={13} className="animate-spin" /> Analyzing...</>
              : <><Play size={13} fill="white" /> Analyze</>
            }
          </button>
        </div>

        {/* Format pills */}
        <div className="flex gap-2">
          {['YouTube URL', 'TikTok URL', 'Local MP4', 'Instagram Reel'].map(f => (
            <span key={f} className="text-[9px] px-2 py-1 rounded-lg font-medium"
              style={{ background: 'rgba(255,255,255,0.04)', color: 'rgba(255,255,255,0.3)' }}>
              {f}
            </span>
          ))}
        </div>
      </div>

      {/* Results area */}
      <div className="flex-1 overflow-y-auto min-h-0">
        {/* Log */}
        {log.length > 0 && status !== 'done' && (
          <div className="px-5 py-3 space-y-0.5" style={{ borderBottom: '1px solid rgba(139,92,246,0.06)', background: 'rgba(0,0,0,0.15)' }}>
            {log.slice(0, 6).map((entry, i) => (
              <p key={i} className="text-[9px] font-mono" style={{ color: 'rgba(255,255,255,0.4)' }}>{entry}</p>
            ))}
          </div>
        )}

        {/* Error */}
        {status === 'error' && (
          <div className="p-5">
            <div className="p-4 rounded-xl" style={{ background: 'rgba(248,113,113,0.06)', border: '1px solid rgba(248,113,113,0.15)' }}>
              <div className="flex items-center gap-2 mb-2">
                <AlertCircle size={14} style={{ color: '#f87171' }} />
                <span className="text-[11px] font-bold" style={{ color: '#f87171' }}>Analysis Failed</span>
              </div>
              <p className="text-[10px] leading-relaxed whitespace-pre-wrap" style={{ color: 'rgba(255,255,255,0.5)' }}>
                {error}
              </p>
            </div>
          </div>
        )}

        {/* Idle state */}
        {status === 'idle' && (
          <div className="flex flex-col items-center justify-center py-12 text-center px-8">
            <div className="text-4xl mb-3 float">🎬</div>
            <p className="text-[12px] font-semibold text-text-primary mb-1">Drop a video, get a playbook</p>
            <p className="text-[10px] text-text-muted max-w-md leading-relaxed">
              Paste a YouTube/TikTok URL or pick a local MP4. Gemini will extract the full transcript,
              score 8 performance dimensions, and generate a repurposing playbook — all in under 60 seconds.
            </p>
            <div className="grid grid-cols-3 gap-3 mt-6 text-left">
              {[
                { emoji: '📝', label: 'Full Transcript', desc: 'Timestamped, verbatim' },
                { emoji: '🎣', label: 'Hook Score', desc: 'First-5-second analysis' },
                { emoji: '♻️', label: 'Repurpose Ideas', desc: '5–8 content angles' },
              ].map(item => (
                <div key={item.label} className="px-3 py-3 rounded-xl"
                  style={{ background: 'rgba(139,92,246,0.05)', border: '1px solid rgba(139,92,246,0.08)' }}>
                  <span className="text-xl">{item.emoji}</span>
                  <p className="text-[10px] font-semibold text-text-primary mt-1">{item.label}</p>
                  <p className="text-[9px]" style={{ color: 'rgba(255,255,255,0.3)' }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Running state */}
        {status === 'running' && sections.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12 gap-3">
            <div className="flex gap-2">
              {[0, 1, 2].map(i => (
                <motion.div key={i} className="w-2.5 h-2.5 rounded-full"
                  style={{ background: '#ff2222' }}
                  animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }}
                  transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.2 }}
                />
              ))}
            </div>
            <p className="text-[11px] text-text-muted">
              {log[0] || 'Uploading to Gemini...'}
            </p>
          </div>
        )}

        {/* Results */}
        {status === 'done' && sections.length > 0 && (
          <div className="p-5 space-y-3">
            {/* Actions bar */}
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full"
                style={{ background: 'rgba(52,211,153,0.08)', border: '1px solid rgba(52,211,153,0.2)' }}>
                <CheckCircle2 size={10} style={{ color: '#34d399' }} />
                <span className="text-[9px] font-bold" style={{ color: '#34d399' }}>Analysis Complete</span>
              </div>
              <span className="text-[9px] text-text-muted">{sections.length} sections</span>
              <button
                onClick={copyResult}
                className="ml-auto flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] cursor-pointer transition-colors"
                style={{ background: 'rgba(139,92,246,0.08)', color: '#a78bfa' }}
              >
                <Copy size={10} />
                {copied ? 'Copied!' : 'Copy All'}
              </button>
              <button
                onClick={() => { setStatus('idle'); setResult(''); setLog([]) }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] cursor-pointer transition-colors"
                style={{ background: 'rgba(255,255,255,0.04)', color: 'rgba(255,255,255,0.4)' }}
              >
                New Analysis
              </button>
            </div>

            {/* Sections */}
            {sections.map((section, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
              >
                <AnalysisSection title={section.heading} emoji={section.emoji}>
                  <pre className="text-[10px] leading-relaxed whitespace-pre-wrap font-sans"
                    style={{ color: 'rgba(255,255,255,0.65)' }}>
                    {section.content.trim()}
                  </pre>
                </AnalysisSection>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Setup hint footer */}
      <div className="px-5 py-2 flex items-center gap-2 flex-shrink-0"
        style={{ borderTop: '1px solid rgba(139,92,246,0.06)', background: 'rgba(0,0,0,0.1)' }}>
        <span className="text-[9px]" style={{ color: 'rgba(255,255,255,0.2)' }}>
          Requires: Python 3.9+ · <code style={{ color: 'rgba(139,92,246,0.8)' }}>pip install google-genai</code> ·
          <code style={{ color: 'rgba(139,92,246,0.8)' }}> VITE_GEMINI_API_KEY</code> in .env ·
          Run via <code style={{ color: 'rgba(139,92,246,0.8)' }}>npm run electron:dev</code>
        </span>
      </div>
    </div>
  )
}

// ── Main YouTube component ───────────────────────────────────────────────────
export function YouTube() {
  const [videos] = useState<YouTubeVideo[]>([])
  const [activeTab, setActiveTab] = useState<'analyzer' | 'manager'>('analyzer')

  return (
    <div className="flex-1 overflow-y-auto p-5 space-y-5">
      {/* Tab switcher */}
      <div className="flex gap-2">
        {([
          { id: 'analyzer', label: '🎬 Video Analyzer', desc: 'Analyze performance & repurpose' },
          { id: 'manager', label: '📺 Channel Manager', desc: 'Videos, stats, automation' },
        ] as const).map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-[11px] font-semibold cursor-pointer transition-all"
            style={activeTab === tab.id
              ? { background: 'linear-gradient(135deg, rgba(255,50,50,0.2), rgba(200,0,0,0.1))', color: '#ff6060', border: '1px solid rgba(255,50,50,0.25)' }
              : { background: 'rgba(255,255,255,0.03)', color: 'rgba(255,255,255,0.4)', border: '1px solid rgba(255,255,255,0.06)' }
            }
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ── Video Analyzer tab ── */}
      {activeTab === 'analyzer' && <VideoAnalyzer />}

      {/* ── Channel Manager tab ── */}
      {activeTab === 'manager' && (
        <>
          {/* API notice */}
          <div className="glass-card p-4 flex items-center gap-3 text-[11px]"
            style={{ borderLeft: '3px solid rgba(255,50,50,0.4)' }}>
            <Video size={14} className="text-youtube flex-shrink-0" />
            <span className="text-text-muted">Add <code className="text-accent">VITE_YOUTUBE_API_KEY</code> to your <code className="text-accent">.env</code> file to load real channel stats and videos.</span>
          </div>

          {/* Stats */}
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
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                    style={{ background: 'rgba(255,255,255,0.05)' }}>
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
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform"
                      style={{ background: 'rgba(255,50,50,0.08)' }}>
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
                  <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-text-secondary text-xs hover:text-text-primary transition-colors cursor-pointer"
                    style={{ background: 'rgba(255,255,255,0.04)' }}>
                    <RefreshCw size={12} />
                    Sync
                  </button>
                  <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-white text-xs font-medium cursor-pointer"
                    style={{ background: 'rgba(255,50,50,0.7)' }}>
                    <Upload size={12} />
                    Upload
                  </button>
                </div>
              </div>

              {videos.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-3"
                    style={{ background: 'rgba(255,50,50,0.08)', border: '1px solid rgba(255,50,50,0.15)' }}>
                    <Video size={22} className="text-youtube" />
                  </div>
                  <p className="text-[12px] font-semibold text-text-primary mb-1">No videos yet</p>
                  <p className="text-[10px] text-text-muted">Connect your YouTube API key to sync your channel, or upload a video.</p>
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
        </>
      )}
    </div>
  )
}
