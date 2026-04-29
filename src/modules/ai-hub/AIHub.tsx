import { motion } from 'framer-motion'
import { MessageSquare, Send, Plug, Settings2, Circle, ChevronDown, Wifi, WifiOff, Zap, Shield } from 'lucide-react'
import { useState } from 'react'
import type { AITeamMember } from '@/types'
import { AI_PROVIDERS, sendToAI, type AIProvider } from '@/services/api'

interface AIHubProps {
  team: AITeamMember[]
}

function ProviderCard({ provider }: { provider: AIProvider }) {
  const isConnected = provider.status === 'connected'
  return (
    <div className={`glass-card-xs px-3 py-2.5 flex items-center gap-2.5 ${isConnected ? 'border-success/20' : ''}`}>
      <span className="text-base">{provider.icon}</span>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5">
          <p className="text-[11px] font-semibold text-text-primary truncate">{provider.model}</p>
          <Circle size={5} className={`${isConnected ? 'text-success fill-success' : 'text-text-muted fill-text-muted'}`} />
        </div>
        <p className="text-[9px] text-text-muted">{provider.name}</p>
      </div>
      <button className={`p-1 rounded-md ${isConnected ? 'hover:bg-success-soft' : 'hover:bg-glass-hover'} cursor-pointer transition-colors`}>
        {isConnected ? <Wifi size={11} className="text-success" /> : <WifiOff size={11} className="text-text-muted" />}
      </button>
    </div>
  )
}

function TeamMemberCard({ member, index }: { member: AITeamMember; index: number }) {
  const statusColor = member.status === 'active' ? 'text-success fill-success' : member.status === 'idle' ? 'text-warning fill-warning' : 'text-text-muted fill-text-muted'
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04 }}
      className="glass-card-xs p-3 hover:bg-glass-hover transition-colors"
    >
      <div className="flex items-start gap-2.5">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent/20 to-twitch/20 flex items-center justify-center text-lg flex-shrink-0">
          {member.avatar}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <h4 className="text-xs font-semibold text-text-primary">{member.name}</h4>
            <Circle size={5} className={statusColor} />
          </div>
          <p className="text-[10px] text-text-secondary">{member.role}</p>
          <p className="text-[9px] text-text-muted">{member.model}</p>
          {member.currentTask && (
            <div className="mt-1.5 px-2 py-0.5 rounded-md bg-accent-soft text-accent text-[9px] font-medium inline-block">
              {member.currentTask}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  )
}

export function AIHub({ team }: AIHubProps) {
  const [message, setMessage] = useState('')
  const [selectedModel, setSelectedModel] = useState('claude-opus')
  const [isLoading, setIsLoading] = useState(false)
  const [chatMessages, setChatMessages] = useState<{ role: 'user' | 'assistant'; content: string; model?: string }[]>([
    { role: 'assistant', content: "Hey! I'm Claude, your lead AI. I'm connected and ready to coordinate the team. What are we building today?", model: 'Claude Opus 4' },
  ])

  const handleSend = async () => {
    if (!message.trim() || isLoading) return
    const userMsg = message
    setMessage('')
    setChatMessages(prev => [...prev, { role: 'user', content: userMsg }])
    setIsLoading(true)

    try {
      const response = await sendToAI(selectedModel, userMsg)
      const provider = AI_PROVIDERS.find(p => p.id === selectedModel)
      setChatMessages(prev => [...prev, { role: 'assistant', content: response, model: `${provider?.name} ${provider?.model}` }])
    } catch {
      setChatMessages(prev => [...prev, { role: 'assistant', content: 'Connection error. Check your API key in .env', model: 'System' }])
    }
    setIsLoading(false)
  }

  const selectedProvider = AI_PROVIDERS.find(p => p.id === selectedModel)

  return (
    <div className="flex-1 overflow-hidden flex gap-4 p-4">
      {/* Chat Panel */}
      <div className="flex-1 glass-card flex flex-col overflow-hidden">
        <div className="px-5 py-3 border-b border-glass-border flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-accent to-purple-500 flex items-center justify-center glow-sm">
              <MessageSquare size={14} className="text-white" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-text-primary">AI Chat</h3>
              <p className="text-[9px] text-text-muted">Direct line to your AI team</p>
            </div>
          </div>
          {/* Model Selector */}
          <div className="flex items-center gap-2">
            <select
              value={selectedModel}
              onChange={e => setSelectedModel(e.target.value)}
              className="px-3 py-1.5 rounded-lg bg-glass border border-glass-border text-xs text-text-primary outline-none cursor-pointer appearance-none"
            >
              {AI_PROVIDERS.map(p => (
                <option key={p.id} value={p.id} className="bg-surface text-text-primary">
                  {p.icon} {p.model}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {chatMessages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[75%] ${msg.role === 'user' ? '' : ''}`}>
                {msg.role === 'assistant' && msg.model && (
                  <p className="text-[9px] text-text-muted mb-1 ml-1">{msg.model}</p>
                )}
                <div className={`px-4 py-2.5 rounded-2xl text-[13px] leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-accent text-white rounded-br-lg'
                    : 'bg-glass-strong text-text-primary rounded-bl-lg border border-glass-border'
                }`}>
                  {msg.content}
                </div>
              </div>
            </motion.div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="px-4 py-3 rounded-2xl bg-glass-strong border border-glass-border rounded-bl-lg">
                <div className="flex gap-1">
                  <span className="w-1.5 h-1.5 bg-text-muted rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-1.5 h-1.5 bg-text-muted rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-1.5 h-1.5 bg-text-muted rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="px-4 py-3 border-t border-glass-border">
          <div className="flex gap-2">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder={`Message ${selectedProvider?.model || 'AI'}...`}
              className="flex-1 px-4 py-2.5 rounded-xl bg-glass border border-glass-border text-sm text-text-primary placeholder-text-muted outline-none focus:border-accent/30 transition-colors"
            />
            <button
              onClick={handleSend}
              disabled={isLoading}
              className="px-4 py-2.5 rounded-xl bg-accent hover:bg-accent/90 text-white transition-all hover:shadow-lg hover:shadow-accent/20 cursor-pointer disabled:opacity-50"
            >
              <Send size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div className="w-72 flex flex-col gap-3 flex-shrink-0 overflow-y-auto">
        {/* AI Team */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xs font-bold text-text-primary flex items-center gap-1.5">
              <Zap size={12} className="text-accent" />
              AI Team
            </h3>
            <button className="flex items-center gap-1 px-2 py-1 rounded-md bg-accent-soft text-accent text-[10px] font-semibold hover:bg-accent/20 transition-colors cursor-pointer">
              <Plug size={10} />
              Add
            </button>
          </div>
          <div className="space-y-1.5">
            {team.map((member, i) => (
              <TeamMemberCard key={member.id} member={member} index={i} />
            ))}
          </div>
        </div>

        {/* Connected Models */}
        <div>
          <h3 className="text-xs font-bold text-text-primary mb-2 flex items-center gap-1.5">
            <Shield size={12} className="text-success" />
            Connected Models
          </h3>
          <div className="space-y-1.5">
            {AI_PROVIDERS.map(provider => (
              <ProviderCard key={provider.id} provider={provider} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
