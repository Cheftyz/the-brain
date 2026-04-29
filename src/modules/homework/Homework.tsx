import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import {
  GraduationCap,
  BookOpen,
  Upload,
  Send,
  Brain,
  Clock,
  CheckCircle2,
  Circle,
  FileText,
  Camera,
  Sparkles,
  Bot,
  MessageSquare,
  Zap,
  AlertCircle,
  ChevronRight,
  Play,
  Calculator,
  Atom,
  BookOpenText,
  Globe2,
  Code2,
  Pencil,
  Trophy,
  Target,
} from 'lucide-react'

interface Assignment {
  id: string
  subject: string
  title: string
  dueDate: string
  status: 'pending' | 'in-progress' | 'completed' | 'submitted'
  progress: number
  difficulty: 'easy' | 'medium' | 'hard'
  aiAssigned: string
  grade?: string
}

interface ChatMessage {
  role: 'user' | 'assistant' | 'system'
  content: string
  agent?: string
}

const SUBJECTS = [
  { id: 'math', label: 'Mathematics', icon: Calculator, color: 'text-accent', bg: 'bg-accent-soft' },
  { id: 'science', label: 'Science', icon: Atom, color: 'text-success', bg: 'bg-success-soft' },
  { id: 'english', label: 'English', icon: BookOpenText, color: 'text-warning', bg: 'bg-warning-soft' },
  { id: 'history', label: 'History', icon: Globe2, color: 'text-twitch', bg: 'bg-twitch-soft' },
  { id: 'cs', label: 'Computer Science', icon: Code2, color: 'text-scraper', bg: 'bg-scraper-soft' },
  { id: 'writing', label: 'Writing', icon: Pencil, color: 'text-youtube', bg: 'bg-youtube-soft' },
]

const MOCK_ASSIGNMENTS: Assignment[] = [
  { id: '1', subject: 'Mathematics', title: 'Calculus II - Integration by Parts (Ch. 7)', dueDate: 'Tomorrow 11:59 PM', status: 'in-progress', progress: 65, difficulty: 'hard', aiAssigned: 'Math Professor Bot' },
  { id: '2', subject: 'English', title: 'Essay: Analysis of The Great Gatsby', dueDate: 'Wed, May 1', status: 'in-progress', progress: 30, difficulty: 'medium', aiAssigned: 'Writing Expert' },
  { id: '3', subject: 'Computer Science', title: 'Data Structures - Binary Tree Implementation', dueDate: 'Thu, May 2', status: 'pending', progress: 0, difficulty: 'medium', aiAssigned: 'Claude' },
  { id: '4', subject: 'History', title: 'Research Paper: Cold War Era Policy', dueDate: 'Fri, May 3', status: 'pending', progress: 0, difficulty: 'hard', aiAssigned: 'Research Bot' },
  { id: '5', subject: 'Science', title: 'Physics Lab Report - Momentum', dueDate: 'Yesterday', status: 'completed', progress: 100, difficulty: 'easy', aiAssigned: 'Science Tutor', grade: 'A' },
  { id: '6', subject: 'Mathematics', title: 'Linear Algebra Problem Set #8', dueDate: '2 days ago', status: 'submitted', progress: 100, difficulty: 'medium', aiAssigned: 'Math Professor Bot', grade: 'A-' },
]

const STATUS_STYLE = {
  'pending': { color: 'text-text-muted', bg: 'bg-glass-hover', label: 'Pending' },
  'in-progress': { color: 'text-accent', bg: 'bg-accent-soft', label: 'Working' },
  'completed': { color: 'text-success', bg: 'bg-success-soft', label: 'Done' },
  'submitted': { color: 'text-twitch', bg: 'bg-twitch-soft', label: 'Submitted' },
}

const DIFFICULTY_STYLE = {
  easy: 'text-success bg-success-soft',
  medium: 'text-warning bg-warning-soft',
  hard: 'text-danger bg-danger-soft',
}

export function Homework() {
  const [assignments] = useState(MOCK_ASSIGNMENTS)
  const [chatInput, setChatInput] = useState('')
  const [activeSubject, setActiveSubject] = useState<string | null>(null)
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    { role: 'system', content: 'Homework Bot is online. Upload an assignment or describe what you need help with.' },
    { role: 'assistant', content: "Hey! I'm your Homework Bot. I can complete assignments, explain concepts, write essays, solve math problems, and help you study. Just tell me what you need or upload your assignment.", agent: 'Homework Bot' },
  ])

  const handleSend = () => {
    if (!chatInput.trim()) return
    setChatMessages(prev => [...prev, { role: 'user', content: chatInput }])
    setChatInput('')
    setTimeout(() => {
      setChatMessages(prev => [...prev, {
        role: 'assistant',
        content: "I'm analyzing your request and breaking it down into steps. I'll get the right specialist on this — let me pull in the subject expert and start working on it. You'll see the progress update in real-time on the left panel.",
        agent: 'Homework Bot',
      }])
    }, 800)
  }

  const pending = assignments.filter(a => a.status === 'pending' || a.status === 'in-progress')
  const completed = assignments.filter(a => a.status === 'completed' || a.status === 'submitted')

  return (
    <div className="flex-1 overflow-hidden flex gap-4 p-4">
      {/* Left - Assignments & Subjects */}
      <div className="flex-1 flex flex-col gap-4 overflow-y-auto min-w-0 pr-1">
        {/* Stats Row */}
        <div className="grid grid-cols-4 gap-3">
          {[
            { icon: Target, label: 'Due Soon', value: String(pending.length), color: 'text-danger' },
            { icon: CheckCircle2, label: 'Completed', value: String(completed.length), color: 'text-success' },
            { icon: Trophy, label: 'Avg Grade', value: 'A-', color: 'text-warning' },
            { icon: Zap, label: 'AI Accuracy', value: '94%', color: 'text-accent' },
          ].map(({ icon: Icon, label, value, color }, i) => (
            <motion.div key={label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="glass-card p-3.5 stat-glow">
              <div className="flex items-center gap-2 mb-1.5">
                <Icon size={14} className={color} />
                <span className="text-[9px] text-text-muted uppercase tracking-wider font-bold">{label}</span>
              </div>
              <p className="text-xl font-bold text-text-primary">{value}</p>
            </motion.div>
          ))}
        </div>

        {/* Subjects */}
        <div className="flex gap-2">
          {SUBJECTS.map(({ id, label, icon: Icon, color, bg }) => (
            <button
              key={id}
              onClick={() => setActiveSubject(activeSubject === id ? null : id)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-[11px] font-medium transition-all cursor-pointer ${
                activeSubject === id ? `${bg} ${color}` : 'bg-glass-hover text-text-muted hover:text-text-secondary'
              }`}
            >
              <Icon size={13} />
              {label}
            </button>
          ))}
        </div>

        {/* Active Assignments */}
        <div>
          <h3 className="text-xs font-bold text-text-primary mb-3 flex items-center gap-2">
            <AlertCircle size={14} className="text-danger" />
            Active Assignments ({pending.length})
          </h3>
          <div className="space-y-2">
            {pending.map((a, i) => {
              const st = STATUS_STYLE[a.status]
              return (
                <motion.div
                  key={a.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="glass-card-sm p-4 hover:bg-glass-hover transition-colors cursor-pointer group"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-accent-soft flex items-center justify-center flex-shrink-0 mt-0.5">
                      <BookOpen size={16} className="text-accent" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[9px] font-bold text-text-muted uppercase tracking-wider">{a.subject}</span>
                        <span className={`text-[9px] px-1.5 py-0.5 rounded-full ${DIFFICULTY_STYLE[a.difficulty]} font-bold`}>{a.difficulty}</span>
                      </div>
                      <h4 className="text-sm font-semibold text-text-primary mb-1">{a.title}</h4>
                      <div className="flex items-center gap-3 text-[10px] text-text-muted">
                        <span className="flex items-center gap-1"><Clock size={10} />{a.dueDate}</span>
                        <span className="flex items-center gap-1"><Bot size={10} />{a.aiAssigned}</span>
                        <span className={`px-1.5 py-0.5 rounded-full ${st.bg} ${st.color} font-bold`}>{st.label}</span>
                      </div>
                      {a.progress > 0 && (
                        <div className="mt-2.5">
                          <div className="flex justify-between mb-1">
                            <span className="text-[10px] text-text-muted">Progress</span>
                            <span className="text-[10px] font-bold text-text-primary">{a.progress}%</span>
                          </div>
                          <div className="h-1.5 bg-glass rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${a.progress}%` }}
                              transition={{ duration: 1 }}
                              className="h-full rounded-full bg-gradient-to-r from-accent to-purple-400 progress-active"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                    <button className="opacity-0 group-hover:opacity-100 p-2 rounded-xl bg-accent-soft text-accent text-[10px] font-bold transition-all cursor-pointer flex items-center gap-1">
                      <Play size={10} />
                      Start
                    </button>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Completed */}
        <div>
          <h3 className="text-xs font-bold text-text-primary mb-3 flex items-center gap-2">
            <CheckCircle2 size={14} className="text-success" />
            Completed ({completed.length})
          </h3>
          <div className="space-y-2">
            {completed.map((a, i) => {
              const st = STATUS_STYLE[a.status]
              return (
                <motion.div
                  key={a.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.04 }}
                  className="glass-card-xs p-3 flex items-center gap-3"
                >
                  <CheckCircle2 size={16} className="text-success flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-text-secondary truncate">{a.title}</p>
                    <p className="text-[10px] text-text-muted">{a.subject}</p>
                  </div>
                  {a.grade && (
                    <span className="text-sm font-bold text-success">{a.grade}</span>
                  )}
                  <span className={`text-[9px] px-1.5 py-0.5 rounded-full ${st.bg} ${st.color} font-bold`}>{st.label}</span>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Right - Homework Bot Chat */}
      <div className="w-96 glass-card flex flex-col overflow-hidden flex-shrink-0">
        <div className="px-4 py-3 border-b border-glass-border flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent to-purple-500 flex items-center justify-center glow-sm relative">
            <GraduationCap size={16} className="text-white" />
            <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-success rounded-full border-2 border-surface" />
          </div>
          <div className="flex-1">
            <h3 className="text-sm font-semibold text-text-primary">Homework Bot</h3>
            <p className="text-[9px] text-success font-medium">Online &middot; Ready to work</p>
          </div>
          <div className="flex gap-1">
            {['Math', 'Writing', 'Research'].map(skill => (
              <span key={skill} className="text-[8px] px-1.5 py-0.5 rounded bg-glass-hover text-text-muted font-medium">{skill}</span>
            ))}
          </div>
        </div>

        {/* AI Team Status */}
        <div className="px-4 py-2 border-b border-glass-border flex gap-2 overflow-x-auto">
          {[
            { name: 'Homework Bot', role: 'Coordinator', status: 'active', icon: '🤖' },
            { name: 'Math Prof', role: 'Calculus Expert', status: 'active', icon: '📐' },
            { name: 'Writing Coach', role: 'Essays & Papers', status: 'idle', icon: '✍️' },
            { name: 'Research AI', role: 'Citations & Sources', status: 'idle', icon: '🔬' },
            { name: 'Code Tutor', role: 'Programming', status: 'idle', icon: '💻' },
          ].map(agent => (
            <div key={agent.name} className="flex items-center gap-1.5 px-2 py-1.5 rounded-lg bg-glass-hover flex-shrink-0">
              <span className="text-xs">{agent.icon}</span>
              <div>
                <p className="text-[9px] font-semibold text-text-primary whitespace-nowrap">{agent.name}</p>
                <p className="text-[8px] text-text-muted whitespace-nowrap">{agent.role}</p>
              </div>
              <span className={`w-1.5 h-1.5 rounded-full ${agent.status === 'active' ? 'bg-success pulse-dot' : 'bg-text-muted'}`} />
            </div>
          ))}
        </div>

        {/* Chat */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {chatMessages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.role === 'user' ? 'justify-end' : msg.role === 'system' ? 'justify-center' : 'justify-start'}`}
            >
              {msg.role === 'system' ? (
                <p className="text-[10px] text-text-muted bg-glass-hover px-3 py-1.5 rounded-full">{msg.content}</p>
              ) : (
                <div className={`max-w-[85%]`}>
                  {msg.agent && <p className="text-[9px] text-accent font-semibold mb-1 ml-1">{msg.agent}</p>}
                  <div className={`px-3.5 py-2.5 rounded-2xl text-[12px] leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-accent text-white rounded-br-lg'
                      : 'bg-glass-strong text-text-primary rounded-bl-lg border border-glass-border'
                  }`}>
                    {msg.content}
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Input */}
        <div className="px-4 py-3 border-t border-glass-border">
          <div className="flex gap-2 mb-2">
            <button className="p-2 rounded-xl bg-glass-hover hover:bg-glass-active text-text-muted hover:text-text-primary transition-colors cursor-pointer" title="Upload assignment">
              <Upload size={14} />
            </button>
            <button className="p-2 rounded-xl bg-glass-hover hover:bg-glass-active text-text-muted hover:text-text-primary transition-colors cursor-pointer" title="Take photo">
              <Camera size={14} />
            </button>
            <button className="p-2 rounded-xl bg-glass-hover hover:bg-glass-active text-text-muted hover:text-text-primary transition-colors cursor-pointer" title="Paste document">
              <FileText size={14} />
            </button>
            <button className="flex items-center gap-1 px-3 py-2 rounded-xl bg-accent-soft text-accent text-[10px] font-semibold hover:bg-accent/20 transition-colors cursor-pointer">
              <Sparkles size={11} />
              Auto-Complete All
            </button>
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Describe your assignment or ask for help..."
              className="flex-1 px-3.5 py-2.5 rounded-xl bg-glass border border-glass-border text-xs text-text-primary placeholder-text-muted outline-none focus:border-accent/30 transition-colors"
            />
            <button
              onClick={handleSend}
              className="px-3.5 py-2.5 rounded-xl bg-accent hover:bg-accent/90 text-white transition-all hover:shadow-lg hover:shadow-accent/20 cursor-pointer"
            >
              <Send size={13} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
