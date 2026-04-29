import { motion } from 'framer-motion'
import { useState } from 'react'
import {
  UserSearch,
  Download,
  Filter,
  Plus,
  Mail,
  Phone,
  Building2,
  MapPin,
  Star,
  ArrowUpRight,
  Search,
  Users,
  Target,
  CheckCircle2,
  Sparkles,
  Link,
  Globe,
} from 'lucide-react'
import type { Lead } from '@/types'

const MOCK_LEADS: Lead[] = [
  { id: '1', name: 'Sarah Chen', email: 's.chen@techcorp.com', company: 'TechCorp', title: 'VP of Engineering', location: 'San Francisco, CA', industry: 'SaaS', source: 'LinkedIn', score: 92, status: 'qualified', linkedin: 'linkedin.com/in/sarachen' },
  { id: '2', name: 'Marcus Johnson', email: 'm.johnson@growthco.io', company: 'GrowthCo', title: 'Head of Marketing', location: 'New York, NY', industry: 'Marketing', source: 'Apollo', score: 87, status: 'new', phone: '+1 555-0123' },
  { id: '3', name: 'Emily Rodriguez', email: 'emily@startupxyz.com', company: 'StartupXYZ', title: 'Founder & CEO', location: 'Austin, TX', industry: 'Fintech', source: 'LinkedIn', score: 95, status: 'contacted' },
  { id: '4', name: 'David Kim', email: 'd.kim@enterprise.com', company: 'Enterprise Inc', title: 'Director of Sales', location: 'Chicago, IL', industry: 'Enterprise', source: 'Web Scrape', score: 78, status: 'new' },
  { id: '5', name: 'Jessica Park', email: 'j.park@digitalagency.co', company: 'Digital Agency', title: 'Operations Manager', location: 'Los Angeles, CA', industry: 'Agency', source: 'Apollo', score: 84, status: 'new', phone: '+1 555-0456' },
  { id: '6', name: 'Alex Thompson', email: 'alex@innovate.io', company: 'Innovate Labs', title: 'CTO', location: 'Seattle, WA', industry: 'AI/ML', source: 'LinkedIn', score: 91, status: 'qualified', linkedin: 'linkedin.com/in/alexthompson' },
]

const STATUS_CONFIG = {
  new: { color: 'text-accent', bg: 'bg-accent-soft', label: 'New' },
  contacted: { color: 'text-warning', bg: 'bg-warning-soft', label: 'Contacted' },
  qualified: { color: 'text-success', bg: 'bg-success-soft', label: 'Qualified' },
  converted: { color: 'text-twitch', bg: 'bg-twitch-soft', label: 'Converted' },
}

function ScoreBar({ score }: { score: number }) {
  const color = score >= 90 ? 'bg-success' : score >= 80 ? 'bg-accent' : score >= 70 ? 'bg-warning' : 'bg-danger'
  return (
    <div className="flex items-center gap-2">
      <div className="w-16 h-1.5 bg-glass rounded-full overflow-hidden">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${score}%` }} />
      </div>
      <span className="text-xs font-bold text-text-primary">{score}</span>
    </div>
  )
}

export function LeadScraper() {
  const [leads] = useState(MOCK_LEADS)

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-5 gap-4">
        {[
          { icon: Users, label: 'Total Leads', value: '2,847', color: 'text-leads' },
          { icon: Target, label: 'Qualified', value: '423', color: 'text-success' },
          { icon: Mail, label: 'Contacted', value: '186', color: 'text-accent' },
          { icon: CheckCircle2, label: 'Converted', value: '34', color: 'text-twitch' },
          { icon: Star, label: 'Avg Score', value: '84.2', color: 'text-warning' },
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

      {/* Search & Actions */}
      <div className="glass-card p-5">
        <div className="flex items-center gap-3 mb-4">
          <div className="flex-1 flex items-center gap-2 px-4 py-3 rounded-xl bg-glass border border-glass-border focus-within:border-leads/50 transition-colors">
            <Search size={16} className="text-text-muted" />
            <input
              type="text"
              placeholder="Search by name, company, industry, or location..."
              className="flex-1 bg-transparent outline-none text-sm text-text-primary placeholder-text-muted"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-3 rounded-xl bg-glass-hover text-text-secondary text-sm cursor-pointer hover:text-text-primary transition-colors">
            <Filter size={14} />
            Filters
          </button>
          <button className="flex items-center gap-2 px-4 py-3 rounded-xl bg-leads text-white text-sm font-medium cursor-pointer hover:bg-leads/90 transition-colors">
            <Sparkles size={14} />
            AI Lead Finder
          </button>
        </div>
        <div className="flex gap-2">
          {['LinkedIn', 'Apollo.io', 'Google Maps', 'Crunchbase', 'Twitter/X', 'Custom URL'].map(source => (
            <button key={source} className="px-3 py-1.5 rounded-lg bg-glass-hover text-[10px] text-text-muted hover:text-text-secondary font-medium transition-colors cursor-pointer">
              {source}
            </button>
          ))}
        </div>
      </div>

      {/* Leads Table */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-semibold text-text-primary flex items-center gap-2">
            <UserSearch size={18} className="text-leads" />
            Lead Database
          </h3>
          <div className="flex gap-2">
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-glass-hover text-text-secondary text-xs cursor-pointer hover:text-text-primary transition-colors">
              <Download size={12} />
              Export CSV
            </button>
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-leads-soft text-leads text-xs font-medium cursor-pointer hover:bg-leads/20 transition-colors">
              <Plus size={12} />
              Add Lead
            </button>
          </div>
        </div>

        <div className="space-y-2">
          {leads.map((lead, i) => {
            const config = STATUS_CONFIG[lead.status]
            return (
              <motion.div
                key={lead.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                className="glass-card-sm p-4 hover:bg-glass-hover transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-leads/30 to-accent/30 flex items-center justify-center text-sm font-bold text-text-primary flex-shrink-0">
                    {lead.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="flex-1 min-w-0 grid grid-cols-6 gap-4 items-center">
                    <div className="col-span-2">
                      <h4 className="text-sm font-semibold text-text-primary">{lead.name}</h4>
                      <p className="text-[10px] text-text-muted">{lead.title}</p>
                    </div>
                    <div>
                      <p className="text-xs text-text-secondary flex items-center gap-1"><Building2 size={10} />{lead.company}</p>
                      <p className="text-[10px] text-text-muted flex items-center gap-1 mt-0.5"><MapPin size={9} />{lead.location}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-text-muted">{lead.industry}</p>
                      <p className="text-[10px] text-text-muted mt-0.5">{lead.source}</p>
                    </div>
                    <ScoreBar score={lead.score} />
                    <div className="flex items-center gap-2 justify-end">
                      <span className={`text-[10px] px-2 py-0.5 rounded-full ${config.bg} ${config.color} font-bold`}>{config.label}</span>
                      <div className="flex gap-1">
                        <button className="p-1.5 rounded-lg hover:bg-accent-soft cursor-pointer"><Mail size={12} className="text-text-muted hover:text-accent" /></button>
                        {lead.phone && <button className="p-1.5 rounded-lg hover:bg-success-soft cursor-pointer"><Phone size={12} className="text-text-muted hover:text-success" /></button>}
                        {lead.linkedin && <button className="p-1.5 rounded-lg hover:bg-accent-soft cursor-pointer"><Link size={12} className="text-text-muted hover:text-accent" /></button>}
                        <button className="p-1.5 rounded-lg hover:bg-glass-hover cursor-pointer"><ArrowUpRight size={12} className="text-text-muted" /></button>
                      </div>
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
