const getEnv = (key: string): string => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return (import.meta as any).env?.[key] || ''
}

export const API_KEYS = {
  get anthropic() { return getEnv('VITE_ANTHROPIC_API_KEY') },
  get openai() { return getEnv('VITE_OPENAI_API_KEY') },
  get gemini() { return getEnv('VITE_GEMINI_API_KEY') },
  get twitch_client() { return getEnv('VITE_TWITCH_CLIENT_ID') },
  get twitch_secret() { return getEnv('VITE_TWITCH_CLIENT_SECRET') },
  get twitch_token() { return getEnv('VITE_TWITCH_OAUTH_TOKEN') },
  get youtube() { return getEnv('VITE_YOUTUBE_API_KEY') },
  get odds() { return getEnv('VITE_ODDS_API_KEY') },
  get amazon_sp() { return getEnv('VITE_AMAZON_SP_API_KEY') },
}

export interface AIProvider {
  id: string
  name: string
  model: string
  status: 'connected' | 'disconnected' | 'error'
  icon: string
  capabilities: string[]
}

export const AI_PROVIDERS: AIProvider[] = [
  { id: 'claude-opus', name: 'Claude', model: 'Opus 4', status: API_KEYS.anthropic ? 'connected' : 'disconnected', icon: '🧠', capabilities: ['code', 'analysis', 'strategy', 'writing'] },
  { id: 'claude-sonnet', name: 'Claude', model: 'Sonnet 4', status: API_KEYS.anthropic ? 'connected' : 'disconnected', icon: '⚡', capabilities: ['code', 'analysis', 'fast-tasks'] },
  { id: 'claude-haiku', name: 'Claude', model: 'Haiku 4', status: API_KEYS.anthropic ? 'connected' : 'disconnected', icon: '🏃', capabilities: ['classification', 'quick-answers', 'monitoring'] },
  { id: 'gpt4o', name: 'OpenAI', model: 'GPT-4o', status: API_KEYS.openai ? 'connected' : 'disconnected', icon: '🤖', capabilities: ['code', 'vision', 'analysis'] },
  { id: 'gpt4o-mini', name: 'OpenAI', model: 'GPT-4o Mini', status: API_KEYS.openai ? 'connected' : 'disconnected', icon: '🔹', capabilities: ['fast-tasks', 'classification'] },
  { id: 'gemini-pro', name: 'Google', model: 'Gemini 2.5 Pro', status: API_KEYS.gemini ? 'connected' : 'disconnected', icon: '💎', capabilities: ['code', 'analysis', 'multimodal'] },
  { id: 'gemini-flash', name: 'Google', model: 'Gemini 2.5 Flash', status: API_KEYS.gemini ? 'connected' : 'disconnected', icon: '✨', capabilities: ['fast-tasks', 'summarization'] },
  { id: 'perplexity', name: 'Perplexity', model: 'Sonar Pro', status: 'disconnected', icon: '🔎', capabilities: ['research', 'web-search', 'citations'] },
  { id: 'mistral', name: 'Mistral', model: 'Large 2', status: 'disconnected', icon: '🌀', capabilities: ['code', 'multilingual'] },
  { id: 'grok', name: 'xAI', model: 'Grok 3', status: 'disconnected', icon: '🅧', capabilities: ['analysis', 'real-time-data'] },
]

export async function sendToAI(providerId: string, message: string, systemPrompt?: string): Promise<string> {
  const provider = AI_PROVIDERS.find(p => p.id === providerId)
  if (!provider) throw new Error('Provider not found')

  if (providerId.startsWith('claude')) {
    if (!API_KEYS.anthropic) return '[Connect your Anthropic API key in .env to enable Claude]'
    const body: Record<string, unknown> = {
      model: providerId === 'claude-opus' ? 'claude-opus-4-5' : providerId === 'claude-sonnet' ? 'claude-sonnet-4-5' : 'claude-haiku-4-5',
      max_tokens: 2048,
      messages: [{ role: 'user', content: message }],
    }
    if (systemPrompt) body.system = systemPrompt
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': API_KEYS.anthropic,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true',
      },
      body: JSON.stringify(body),
    })
    const data = await res.json()
    return data.content?.[0]?.text || data.error?.message || 'No response'
  }

  if (providerId.startsWith('gpt')) {
    if (!API_KEYS.openai) return '[Connect your OpenAI API key in .env to enable GPT]'
    const messages: { role: string; content: string }[] = []
    if (systemPrompt) messages.push({ role: 'system', content: systemPrompt })
    messages.push({ role: 'user', content: message })
    const res = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${API_KEYS.openai}` },
      body: JSON.stringify({
        model: providerId === 'gpt4o' ? 'gpt-4o' : 'gpt-4o-mini',
        messages,
        max_tokens: 2048,
      }),
    })
    const data = await res.json()
    return data.choices?.[0]?.message?.content || data.error?.message || 'No response'
  }

  if (providerId.startsWith('gemini')) {
    if (!API_KEYS.gemini) return '[Connect your Google API key in .env to enable Gemini]'
    const model = providerId === 'gemini-pro' ? 'gemini-2.0-flash-exp' : 'gemini-2.0-flash-exp'
    const contents: { role?: string; parts: { text: string }[] }[] = []
    if (systemPrompt) contents.push({ parts: [{ text: systemPrompt }] })
    contents.push({ parts: [{ text: message }] })
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${API_KEYS.gemini}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents }),
    })
    const data = await res.json()
    return data.candidates?.[0]?.content?.parts?.[0]?.text || data.error?.message || 'No response'
  }

  return `[${provider.name} ${provider.model} is not connected. Add your API key to enable.]`
}

export async function fetchTwitchData(endpoint: string) {
  if (!API_KEYS.twitch_client || !API_KEYS.twitch_token) return null
  const res = await fetch(`https://api.twitch.tv/helix/${endpoint}`, {
    headers: {
      'Client-ID': API_KEYS.twitch_client,
      'Authorization': `Bearer ${API_KEYS.twitch_token}`,
    },
  })
  return res.json()
}

export async function fetchOdds(sport: string = 'upcoming') {
  if (!API_KEYS.odds) return null
  const res = await fetch(`https://api.the-odds-api.com/v4/sports/${sport}/odds/?apiKey=${API_KEYS.odds}&regions=us&markets=h2h,spreads,totals&oddsFormat=american`)
  return res.json()
}

export async function fetchYouTubeData(endpoint: string, params: Record<string, string> = {}) {
  if (!API_KEYS.youtube) return null
  const searchParams = new URLSearchParams({ key: API_KEYS.youtube, ...params })
  const res = await fetch(`https://www.googleapis.com/youtube/v3/${endpoint}?${searchParams}`)
  return res.json()
}
