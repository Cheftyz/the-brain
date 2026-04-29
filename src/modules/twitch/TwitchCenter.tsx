import { motion } from 'framer-motion'
import {
  Radio,
  MessageCircle,
  Shield,
  Calendar,
  Play,
  Settings2,
  Users,
  Clock,
  Mic,
  Camera,
  Volume2,
  Smartphone,
} from 'lucide-react'
import type { TwitchConfig } from '@/types'

interface TwitchCenterProps {
  config: TwitchConfig
}

function ControlToggle({ label, enabled, icon: Icon }: { label: string; enabled: boolean; icon: React.ElementType }) {
  return (
    <div className="flex items-center justify-between py-3">
      <div className="flex items-center gap-3">
        <Icon size={16} className="text-text-secondary" />
        <span className="text-sm text-text-primary">{label}</span>
      </div>
      <button className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer ${enabled ? 'bg-twitch' : 'bg-glass-hover'}`}>
        <motion.div
          animate={{ x: enabled ? 20 : 2 }}
          className="absolute top-1 w-4 h-4 rounded-full bg-white"
        />
      </button>
    </div>
  )
}

export function TwitchCenter({ config }: TwitchCenterProps) {
  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6">
      {/* Status Bar */}
      <div className="glass-card p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
              config.isLive ? 'bg-danger-soft' : 'bg-twitch-soft'
            }`}>
              <Radio size={24} className={config.isLive ? 'text-danger' : 'text-twitch'} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold text-text-primary">{config.channelName}</h3>
                <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${
                  config.isLive ? 'bg-danger text-white' : 'bg-glass-hover text-text-muted'
                }`}>
                  {config.isLive ? 'LIVE' : 'OFFLINE'}
                </span>
              </div>
              <div className="flex items-center gap-4 mt-1 text-xs text-text-muted">
                <span className="flex items-center gap-1"><Users size={12} />{config.viewerCount} viewers</span>
                <span className="flex items-center gap-1"><Clock size={12} />{config.uptime}</span>
              </div>
            </div>
          </div>
          <button className="flex items-center gap-2 px-5 py-3 rounded-xl bg-twitch hover:bg-twitch/90 text-white font-medium transition-colors cursor-pointer">
            <Play size={16} />
            Go Live
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Stream Controls */}
        <div className="glass-card p-5">
          <h3 className="text-sm font-semibold text-text-primary mb-4 flex items-center gap-2">
            <Settings2 size={16} className="text-twitch" />
            Stream Controls
          </h3>
          <div className="divide-y divide-glass-border">
            <ControlToggle label="Camera" enabled={true} icon={Camera} />
            <ControlToggle label="Microphone" enabled={true} icon={Mic} />
            <ControlToggle label="Desktop Audio" enabled={true} icon={Volume2} />
            <ControlToggle label="Mobile Mode" enabled={false} icon={Smartphone} />
          </div>
        </div>

        {/* Automation */}
        <div className="glass-card p-5">
          <h3 className="text-sm font-semibold text-text-primary mb-4 flex items-center gap-2">
            <MessageCircle size={16} className="text-twitch" />
            Automation
          </h3>
          <div className="divide-y divide-glass-border">
            <ControlToggle label="Chat Bot" enabled={config.chatBot} icon={MessageCircle} />
            <ControlToggle label="Auto Moderation" enabled={config.autoModeration} icon={Shield} />
            <ControlToggle label="Auto Clips" enabled={true} icon={Camera} />
            <ControlToggle label="Raid Protection" enabled={true} icon={Shield} />
          </div>
        </div>

        {/* Scheduled Streams */}
        <div className="glass-card p-5">
          <h3 className="text-sm font-semibold text-text-primary mb-4 flex items-center gap-2">
            <Calendar size={16} className="text-twitch" />
            Scheduled Streams
          </h3>
          <div className="space-y-3">
            {config.scheduledStreams.map((stream, i) => (
              <motion.div
                key={stream.id}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass-card-sm p-3"
              >
                <h4 className="text-sm font-medium text-text-primary">{stream.title}</h4>
                <p className="text-xs text-text-muted mt-1">{stream.game}</p>
                <div className="flex items-center gap-3 mt-2 text-[10px] text-text-muted">
                  <span className="flex items-center gap-1"><Clock size={10} />{stream.scheduledAt}</span>
                  <span>{stream.duration}</span>
                </div>
              </motion.div>
            ))}
            <button className="w-full py-2.5 rounded-xl border border-dashed border-glass-border text-xs text-text-muted hover:text-text-secondary hover:border-twitch/30 transition-colors cursor-pointer">
              + Schedule Stream
            </button>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="glass-card p-5">
        <h3 className="text-sm font-semibold text-text-primary mb-4">Quick Actions</h3>
        <div className="grid grid-cols-6 gap-3">
          {[
            'Update Title', 'Change Game', 'Run Ad', 'Create Clip',
            'Start Poll', 'Announce',
          ].map(action => (
            <button
              key={action}
              className="py-3 rounded-xl bg-glass-hover hover:bg-twitch-soft hover:text-twitch text-text-secondary text-xs font-medium transition-colors cursor-pointer"
            >
              {action}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
