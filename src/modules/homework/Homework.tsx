import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  GraduationCap,
  Bot,
  Send,
  Brain,
  Lightbulb,
  CheckCircle2,
  Clock,
  Sparkles,
  FlaskConical,
  Calculator,
  Globe,
  Scroll,
  Music,
  Palette,
  BookOpen,
  Loader2,
} from 'lucide-react'
import { sendToAI } from '@/services/api'

const SUBJECTS = [
  { id: 'math', label: 'Mathematics', icon: Calculator, color: '#a78bfa' },
  { id: 'science', label: 'Science', icon: FlaskConical, color: '#34d399' },
  { id: 'english', label: 'English', icon: BookOpen, color: '#fb923c' },
  { id: 'history', label: 'History', icon: Scroll, color: '#f59e0b' },
  { id: 'geography', label: 'Geography', icon: Globe, color: '#38bdf8' },
  { id: 'art', label: 'Art', icon: Palette, color: '#f472b6' },
  { id: 'music', label: 'Music', icon: Music, color: '#c084fc' },
  { id: 'general', label: 'General', icon: Brain, color: '#8b5cf6' },
]

const PROFESSOR_SYSTEM = `You are Professor Aria, a brilliant and patient AI tutor inside "The Brain" control hub.
Your role is to TEACH — explain concepts clearly, break problems down step by step, and guide the student toward genuine understanding.
Always structure your responses:
1. A warm acknowledgment of the question
2. A clear, structured explanation with numbered steps when applicable
3. A concrete example
4. A quick tip or memory aid
Keep your tone encouraging and engaging. Use plain text formatting since markdown may not render.`

const STUDYBOT_SYSTEM = `You are StudyBot, an expert academic AI inside "The Brain" control hub.
Your role is to COMPLETE assignments — produce polished, accurate, submission-ready work.
For any assignment you receive:
- Answer thoroughly and accurately
- Format the response appropriately (essay, solution, analysis, etc.)
- Include citations, formulas, or working where relevant
- Make it grade-A quality
Be precise, professional, and comprehensive.`

interface Message {
  id: string
  role: 'user' | 'professor' | 'studybot'
  content: string
  timestamp: string
  loading?: boolean
}

interface CompletedAssignment {
  id: string
  subject: string
  prompt: string
  answer: string
  completedAt: string
}

export function Homework() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'professor',
      content: `Welcome! I'm Professor Aria, your dedicated AI tutor.\n\nI'm here to help you truly understand any subject — ask me anything and I'll break it down step by step.\n\nFor assignments you need completed, switch to StudyBot mode and it will produce submission-ready work for you.\n\nWhat are we working on today?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ])
  const [input, setInput] = useState('')
  const [subject, setSubject] = useState('general')
  const [mode, setMode] = useState<'teach' | 'complete'>('teach')
  const [isLoading, setIsLoading] = useState(false)
  const [completed, setCompleted] = useState<CompletedAssignment[]>([])
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSend = async () => {
    if (!input.trim() || isLoading) return

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }

    const loadingId = (Date.now() + 1).toString()
    const loadingMsg: Message = {
      id: loadingId,
      role: mode === 'teach' ? 'professor' : 'studybot',
      content: '',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      loading: true,
    }

    setMessages(prev => [...prev, userMsg, loadingMsg])
    const userPrompt = input
    setInput('')
    setIsLoading(true)

    try {
      const subjectLabel = SUBJECTS.find(s => s.id === subject)?.label || 'General'
      const systemPrompt = mode === 'teach' ? PROFESSOR_SYSTEM : STUDYBOT_SYSTEM
      const fullPrompt = `Subject: ${subjectLabel}\n\n${userPrompt}`

      const result = await sendToAI('claude-opus', fullPrompt, systemPrompt)

      setMessages(prev => prev.map(m => m.id === loadingId ? {
        ...m,
        content: result,
        loading: false,
      } : m))

      if (mode === 'complete') {
        setCompleted(prev => [{
          id: Date.now().toString(),
          subject: subjectLabel,
          prompt: userPrompt,
          answer: result,
          completedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        }, ...prev])
      }
    } catch {
      setMessages(prev => prev.map(m => m.id === loadingId ? {
        ...m,
        content: 'Sorry, I ran into an error. Please check your Anthropic API key in .env and try again.',
        loading: false,
      } : m))
    } finally {
      setIsLoading(false)
    }
  }

  const currentSubject = SUBJECTS.find(s => s.id === subject)
  const SubjectIcon = currentSubject?.icon || Brain

  return (
    <div className="flex-1 flex overflow-hidden">
      {/* Left sidebar */}
      <div className="w-52 flex-shrink-0 flex flex-col p-3 gap-2"
        style={{ borderRight: '1px solid rgba(139,92,246,0.06)', background: 'rgba(139,92,246,0.01)' }}>

        {/* Mode toggle */}
        <div className="flex gap-1 p-1 rounded-xl mb-1"
          style={{ background: 'rgba(139,92,246,0.06)', border: '1px solid rgba(139,92,246,0.08)' }}>
          <button
            onClick={() => setMode('teach')}
            className="flex-1 py-2 rounded-lg text-[10px] font-semibold transition-all cursor-pointer flex items-center justify-center gap-1"
            style={mode === 'teach'
              ? { background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)', color: '#fff' }
              : { color: 'rgba(255,255,255,0.4)' }}
          >
            <GraduationCap size={10} />
            Teach Me
          </button>
          <button
            onClick={() => setMode('complete')}
            className="flex-1 py-2 rounded-lg text-[10px] font-semibold transition-all cursor-pointer flex items-center justify-center gap-1"
            style={mode === 'complete'
              ? { background: 'linear-gradient(135deg, #f59e0b, #d97706)', color: '#fff' }
              : { color: 'rgba(255,255,255,0.4)' }}
          >
            <Bot size={10} />
            Complete It
          </button>
        </div>

        {/* Active bot card */}
        <div className="p-3 rounded-xl mb-1"
          style={{ background: 'rgba(139,92,246,0.05)', border: '1px solid rgba(139,92,246,0.08)' }}>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center text-base"
              style={{ background: mode === 'teach' ? 'rgba(139,92,246,0.15)' : 'rgba(245,158,11,0.15)' }}>
              {mode === 'teach' ? '👩‍🏫' : '🤖'}
            </div>
            <div>
              <p className="text-[11px] font-semibold text-text-primary">{mode === 'teach' ? 'Prof. Aria' : 'StudyBot'}</p>
              <p className="text-[9px]" style={{ color: '#34d399' }}>● Online · Claude Opus</p>
            </div>
          </div>
          <p className="text-[9px] leading-relaxed" style={{ color: 'rgba(255,255,255,0.35)' }}>
            {mode === 'teach'
              ? 'Explains concepts and builds understanding step-by-step'
              : 'Writes essays, solves problems, completes assignments'
            }
          </p>
        </div>

        {/* Subject selector */}
        <p className="text-[9px] font-bold uppercase tracking-[0.15em] px-1" style={{ color: 'rgba(255,255,255,0.25)' }}>
          Subject
        </p>
        <div className="flex flex-col gap-1 flex-1 overflow-y-auto">
          {SUBJECTS.map(s => {
            const Icon = s.icon
            const isActive = subject === s.id
            return (
              <button
                key={s.id}
                onClick={() => setSubject(s.id)}
                className="flex items-center gap-2 px-3 py-2 rounded-xl text-[10px] font-medium transition-all cursor-pointer text-left"
                style={isActive
                  ? { background: `${s.color}18`, color: s.color, border: `1px solid ${s.color}30` }
                  : { color: 'rgba(255,255,255,0.35)' }
                }
              >
                <Icon size={11} style={{ color: isActive ? s.color : undefined }} />
                {s.label}
              </button>
            )
          })}
        </div>

        {/* Completed count */}
        {completed.length > 0 && (
          <div className="px-3 py-2 rounded-xl flex items-center gap-2"
            style={{ background: 'rgba(52,211,153,0.06)', border: '1px solid rgba(52,211,153,0.15)' }}>
            <CheckCircle2 size={10} style={{ color: '#34d399' }} />
            <span className="text-[10px]" style={{ color: '#34d399' }}>{completed.length} completed</span>
          </div>
        )}
      </div>

      {/* Main chat */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <div className="px-5 py-3 flex items-center gap-3 flex-shrink-0"
          style={{ borderBottom: '1px solid rgba(139,92,246,0.06)', background: 'rgba(8,5,18,0.4)' }}>
          <div className="w-9 h-9 rounded-xl flex items-center justify-center"
            style={{ background: `${currentSubject?.color || '#8b5cf6'}18`, border: `1px solid ${currentSubject?.color || '#8b5cf6'}30` }}>
            <SubjectIcon size={15} style={{ color: currentSubject?.color || '#8b5cf6' }} />
          </div>
          <div>
            <h3 className="text-[12px] font-semibold text-text-primary">
              {currentSubject?.label || 'General'} · {mode === 'teach' ? 'Learning Mode' : 'Completion Mode'}
            </h3>
            <p className="text-[9px]" style={{ color: 'rgba(255,255,255,0.35)' }}>
              {mode === 'teach' ? 'Prof. Aria will explain and teach' : 'StudyBot will complete your assignment'}
            </p>
          </div>
          <div className="ml-auto flex items-center gap-1.5 px-3 py-1 rounded-full"
            style={{ background: 'rgba(52,211,153,0.08)', border: '1px solid rgba(52,211,153,0.2)' }}>
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#34d399' }} />
            <span className="text-[9px] font-semibold" style={{ color: '#34d399' }}>Claude Online</span>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          <AnimatePresence initial={false}>
            {messages.map(msg => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
              >
                {/* Avatar */}
                <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 text-sm"
                  style={{
                    background: msg.role === 'user'
                      ? 'linear-gradient(135deg, #8b5cf6, #7c3aed)'
                      : msg.role === 'professor'
                        ? 'rgba(139,92,246,0.15)'
                        : 'rgba(245,158,11,0.15)',
                  }}>
                  {msg.role === 'user' ? '👤' : msg.role === 'professor' ? '👩‍🏫' : '🤖'}
                </div>

                {/* Bubble */}
                <div className={`max-w-[72%] flex flex-col gap-1 ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[9px]" style={{ color: 'rgba(255,255,255,0.3)' }}>
                      {msg.role === 'user' ? 'You' : msg.role === 'professor' ? 'Prof. Aria' : 'StudyBot'}
                    </span>
                    <Clock size={7} style={{ color: 'rgba(255,255,255,0.25)' }} />
                    <span className="text-[9px]" style={{ color: 'rgba(255,255,255,0.25)' }}>{msg.timestamp}</span>
                  </div>

                  <div className="px-4 py-3 rounded-2xl text-[11px] leading-relaxed"
                    style={{
                      background: msg.role === 'user'
                        ? 'linear-gradient(135deg, rgba(139,92,246,0.25), rgba(124,58,237,0.2))'
                        : msg.role === 'professor'
                          ? 'rgba(139,92,246,0.06)'
                          : 'rgba(245,158,11,0.06)',
                      border: msg.role === 'user'
                        ? '1px solid rgba(139,92,246,0.3)'
                        : msg.role === 'professor'
                          ? '1px solid rgba(139,92,246,0.1)'
                          : '1px solid rgba(245,158,11,0.15)',
                      color: msg.role === 'user' ? '#e2d9f3' : 'rgba(255,255,255,0.7)',
                    }}
                  >
                    {msg.loading ? (
                      <div className="flex items-center gap-2">
                        <Loader2 size={12} className="animate-spin" style={{ color: mode === 'teach' ? '#8b5cf6' : '#f59e0b' }} />
                        <span style={{ color: 'rgba(255,255,255,0.4)' }}>
                          {mode === 'teach' ? 'Prof. Aria is thinking...' : 'StudyBot is working on it...'}
                        </span>
                      </div>
                    ) : (
                      <div className="whitespace-pre-wrap">{msg.content}</div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 flex-shrink-0" style={{ borderTop: '1px solid rgba(139,92,246,0.06)' }}>
          <div className="flex items-end gap-2">
            <div className="flex-1 rounded-2xl overflow-hidden"
              style={{ background: 'rgba(139,92,246,0.04)', border: '1px solid rgba(139,92,246,0.1)' }}>
              <textarea
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend() } }}
                placeholder={mode === 'teach'
                  ? 'Ask Prof. Aria anything — "Explain the quadratic formula" or "What caused WW1?"'
                  : 'Paste your assignment — "Write a 500-word essay on climate change" or "Solve: 3x² + 5x - 2 = 0"'
                }
                rows={3}
                className="w-full px-4 py-3 bg-transparent outline-none text-[12px] text-text-primary resize-none"
                style={{ color: 'rgba(255,255,255,0.8)', '::placeholder': { color: 'rgba(255,255,255,0.2)' } } as React.CSSProperties}
              />
              <div className="px-4 py-2 flex items-center justify-between"
                style={{ borderTop: '1px solid rgba(139,92,246,0.06)' }}>
                <div className="flex items-center gap-1">
                  <Sparkles size={8} style={{ color: 'rgba(255,255,255,0.25)' }} />
                  <span className="text-[9px]" style={{ color: 'rgba(255,255,255,0.25)' }}>
                    Shift+Enter for new line · Enter to send
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Lightbulb size={9} style={{ color: 'rgba(255,255,255,0.25)' }} />
                  <span className="text-[9px]" style={{ color: 'rgba(255,255,255,0.25)' }}>{currentSubject?.label}</span>
                </div>
              </div>
            </div>
            <button
              onClick={handleSend}
              disabled={!input.trim() || isLoading}
              className="p-3 rounded-2xl text-white cursor-pointer disabled:opacity-30 transition-all flex-shrink-0 mb-0"
              style={{
                background: mode === 'teach'
                  ? 'linear-gradient(135deg, #8b5cf6, #7c3aed)'
                  : 'linear-gradient(135deg, #f59e0b, #d97706)',
                boxShadow: input.trim() ? `0 0 20px ${mode === 'teach' ? 'rgba(139,92,246,0.35)' : 'rgba(245,158,11,0.35)'}` : 'none',
              }}
            >
              {isLoading ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />}
            </button>
          </div>
        </div>
      </div>

      {/* Right: completed assignments panel */}
      {completed.length > 0 && (
        <div className="w-72 flex-shrink-0 flex flex-col overflow-hidden"
          style={{ borderLeft: '1px solid rgba(139,92,246,0.06)', background: 'rgba(139,92,246,0.01)' }}>
          <div className="px-4 py-3 flex items-center gap-2" style={{ borderBottom: '1px solid rgba(139,92,246,0.06)' }}>
            <CheckCircle2 size={12} style={{ color: '#34d399' }} />
            <h3 className="text-[11px] font-semibold text-text-primary">Completed</h3>
            <span className="ml-auto text-[9px] px-1.5 py-0.5 rounded-full font-bold"
              style={{ background: 'rgba(52,211,153,0.1)', color: '#34d399' }}>
              {completed.length}
            </span>
          </div>
          <div className="flex-1 overflow-y-auto p-3 space-y-2">
            {completed.map(item => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3 rounded-xl"
                style={{ background: 'rgba(139,92,246,0.05)', border: '1px solid rgba(139,92,246,0.08)' }}
              >
                <div className="flex items-center gap-1.5 mb-2">
                  <span className="text-[9px] px-1.5 py-0.5 rounded-full font-bold"
                    style={{ background: 'rgba(139,92,246,0.15)', color: '#a78bfa' }}>
                    {item.subject}
                  </span>
                  <span className="text-[8px] ml-auto" style={{ color: 'rgba(255,255,255,0.25)' }}>{item.completedAt}</span>
                </div>
                <p className="text-[10px] mb-2 line-clamp-2" style={{ color: 'rgba(255,255,255,0.5)' }}>{item.prompt}</p>
                <p className="text-[9px] leading-relaxed line-clamp-4" style={{ color: 'rgba(255,255,255,0.35)' }}>{item.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
