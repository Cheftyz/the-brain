import { motion } from 'framer-motion'
import {
  Monitor,
  Cpu,
  HardDrive,
  Wifi,
  Volume2,
  Moon,
  Power,
  RotateCcw,
  FolderOpen,
  Terminal,
  Download,
  Upload,
  Thermometer,
  MemoryStick,
  Gauge,
} from 'lucide-react'

function SystemMetric({ icon: Icon, label, value, max, unit, color }: {
  icon: React.ElementType; label: string; value: number; max: number; unit: string; color: string
}) {
  const pct = (value / max) * 100
  return (
    <div className="glass-card-sm p-4">
      <div className="flex items-center gap-2 mb-3">
        <Icon size={14} className={color} />
        <span className="text-xs text-text-secondary">{label}</span>
      </div>
      <div className="flex items-end gap-2 mb-2">
        <span className="text-2xl font-bold text-text-primary">{value}</span>
        <span className="text-xs text-text-muted mb-1">{unit}</span>
      </div>
      <div className="h-1.5 bg-glass rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 1 }}
          className={`h-full rounded-full ${
            pct > 80 ? 'bg-danger' : pct > 60 ? 'bg-warning' : 'bg-success'
          }`}
        />
      </div>
    </div>
  )
}

export function PCControl() {
  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6">
      {/* System Overview */}
      <div className="glass-card p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-success-soft flex items-center justify-center">
              <Monitor size={20} className="text-success" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-text-primary">PC Status</h3>
              <div className="flex items-center gap-1 mt-0.5">
                <span className="w-2 h-2 rounded-full bg-success pulse-dot" />
                <span className="text-xs text-success">Online</span>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="flex items-center gap-2 px-3 py-2 rounded-xl bg-glass-hover text-text-secondary text-xs hover:text-text-primary transition-colors cursor-pointer">
              <Moon size={14} />
              Sleep
            </button>
            <button className="flex items-center gap-2 px-3 py-2 rounded-xl bg-glass-hover text-text-secondary text-xs hover:text-text-primary transition-colors cursor-pointer">
              <RotateCcw size={14} />
              Restart
            </button>
            <button className="flex items-center gap-2 px-3 py-2 rounded-xl bg-danger-soft text-danger text-xs hover:bg-danger/20 transition-colors cursor-pointer">
              <Power size={14} />
              Shutdown
            </button>
          </div>
        </div>
      </div>

      {/* System Metrics */}
      <div className="grid grid-cols-4 gap-4">
        <SystemMetric icon={Cpu} label="CPU Usage" value={34} max={100} unit="%" color="text-accent" />
        <SystemMetric icon={MemoryStick} label="RAM Usage" value={12.4} max={32} unit="/ 32 GB" color="text-twitch" />
        <SystemMetric icon={HardDrive} label="Storage" value={456} max={1000} unit="/ 1TB" color="text-warning" />
        <SystemMetric icon={Thermometer} label="CPU Temp" value={52} max={100} unit="°C" color="text-success" />
      </div>

      {/* Network & Controls */}
      <div className="grid grid-cols-2 gap-6">
        {/* Network */}
        <div className="glass-card p-5">
          <h3 className="text-sm font-semibold text-text-primary mb-4 flex items-center gap-2">
            <Wifi size={16} className="text-accent" />
            Network
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="glass-card-sm p-3">
              <div className="flex items-center gap-2 mb-2">
                <Download size={14} className="text-success" />
                <span className="text-xs text-text-muted">Download</span>
              </div>
              <p className="text-lg font-bold text-text-primary">245 <span className="text-xs text-text-muted font-normal">Mbps</span></p>
            </div>
            <div className="glass-card-sm p-3">
              <div className="flex items-center gap-2 mb-2">
                <Upload size={14} className="text-accent" />
                <span className="text-xs text-text-muted">Upload</span>
              </div>
              <p className="text-lg font-bold text-text-primary">48 <span className="text-xs text-text-muted font-normal">Mbps</span></p>
            </div>
            <div className="glass-card-sm p-3">
              <div className="flex items-center gap-2 mb-2">
                <Gauge size={14} className="text-warning" />
                <span className="text-xs text-text-muted">Ping</span>
              </div>
              <p className="text-lg font-bold text-text-primary">12 <span className="text-xs text-text-muted font-normal">ms</span></p>
            </div>
            <div className="glass-card-sm p-3">
              <div className="flex items-center gap-2 mb-2">
                <Wifi size={14} className="text-success" />
                <span className="text-xs text-text-muted">Status</span>
              </div>
              <p className="text-sm font-bold text-success">Connected</p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="glass-card p-5">
          <h3 className="text-sm font-semibold text-text-primary mb-4 flex items-center gap-2">
            <Terminal size={16} className="text-accent" />
            Quick Actions
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {[
              { icon: FolderOpen, label: 'File Manager' },
              { icon: Terminal, label: 'Terminal' },
              { icon: Volume2, label: 'Audio' },
              { icon: Monitor, label: 'Screenshot' },
              { icon: Download, label: 'Downloads' },
              { icon: Power, label: 'Processes' },
            ].map(({ icon: Icon, label }) => (
              <button
                key={label}
                className="flex items-center gap-3 px-4 py-3 rounded-xl bg-glass-hover hover:bg-glass-active text-text-secondary hover:text-text-primary transition-colors text-sm cursor-pointer"
              >
                <Icon size={16} />
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
