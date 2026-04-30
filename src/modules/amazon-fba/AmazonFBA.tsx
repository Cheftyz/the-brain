import { motion, AnimatePresence } from 'framer-motion'
import { useState, useCallback } from 'react'
import {
  Package,
  DollarSign,
  TrendingUp,
  Search,
  BarChart3,
  Star,
  ShoppingCart,
  Play,
  Square,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Loader2,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Settings,
  Zap,
  Eye,
} from 'lucide-react'
import type { AmazonProduct } from '@/types'

// Seller Amp criteria config
interface ScoutCriteria {
  minTotalCost: number
  minProfit: number
  minROI: number
  minMonthlySales: number
  excludeAmazonBB: boolean
  onlyUngated: boolean
  searchQuery: string
  category: string
}

const DEFAULT_CRITERIA: ScoutCriteria = {
  minTotalCost: 15,
  minProfit: 2,
  minROI: 15,
  minMonthlySales: 50,
  excludeAmazonBB: true,
  onlyUngated: true,
  searchQuery: '',
  category: 'all',
}

const AMAZON_CATEGORIES = [
  'all', 'Home & Kitchen', 'Sports & Outdoors', 'Toys & Games',
  'Health & Household', 'Office Products', 'Beauty', 'Pet Supplies',
  'Tools & Home Improvement', 'Clothing',
]

type ScoutStatus = 'idle' | 'launching' | 'scanning' | 'done' | 'error'

const STATUS_STYLE = {
  researching: { bg: 'rgba(139,92,246,0.1)', color: '#a78bfa', label: 'Research' },
  sourcing: { bg: 'rgba(251,191,36,0.1)', color: '#fbbf24', label: 'Sourcing' },
  listed: { bg: 'rgba(145,70,255,0.1)', color: '#9146ff', label: 'Listed' },
  selling: { bg: 'rgba(52,211,153,0.1)', color: '#34d399', label: 'Selling' },
}

function CriteriaRow({ label, value, unit, onChange, min, max, step = 1 }: {
  label: string; value: number; unit: string;
  onChange: (v: number) => void; min: number; max: number; step?: number
}) {
  return (
    <div className="flex items-center justify-between py-2.5"
      style={{ borderBottom: '1px solid rgba(139,92,246,0.06)' }}>
      <span className="text-[11px] text-text-secondary">{label}</span>
      <div className="flex items-center gap-2">
        <button
          onClick={() => onChange(Math.max(min, parseFloat((value - step).toFixed(2))))}
          className="w-5 h-5 rounded-md flex items-center justify-center cursor-pointer text-text-muted hover:text-text-primary transition-colors"
          style={{ background: 'rgba(255,255,255,0.05)' }}>
          −
        </button>
        <span className="text-[11px] font-bold text-text-primary w-16 text-center">
          {unit === '$' ? `$${value}` : `${value}${unit}`}
        </span>
        <button
          onClick={() => onChange(Math.min(max, parseFloat((value + step).toFixed(2))))}
          className="w-5 h-5 rounded-md flex items-center justify-center cursor-pointer text-text-muted hover:text-text-primary transition-colors"
          style={{ background: 'rgba(255,255,255,0.05)' }}>
          +
        </button>
      </div>
    </div>
  )
}

function ProductRow({ product, index }: { product: AmazonProduct; index: number }) {
  const [expanded, setExpanded] = useState(false)
  const st = STATUS_STYLE[product.status]

  const passesCheck = (val: number, min: number) => val >= min

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04 }}
    >
      <div
        onClick={() => setExpanded(!expanded)}
        className="grid items-center gap-3 px-4 py-3 cursor-pointer hover:bg-glass-hover transition-colors"
        style={{
          gridTemplateColumns: '2fr 80px 80px 80px 80px 80px 80px 90px 36px',
          borderBottom: '1px solid rgba(139,92,246,0.05)',
        }}
      >
        <div className="min-w-0">
          <p className="text-[11px] font-medium text-text-primary truncate">{product.title}</p>
          <p className="text-[9px] text-text-muted mt-0.5">{product.asin} · {product.category}</p>
        </div>
        <span className="text-[11px] font-semibold text-text-primary">${product.price}</span>
        <span className="text-[11px] text-text-secondary">#{product.bsr.toLocaleString()}</span>
        <span className="text-[11px] text-text-secondary">{product.monthlySales.toLocaleString()}</span>
        <span className={`text-[11px] font-bold ${passesCheck(product.profit, DEFAULT_CRITERIA.minProfit) ? 'text-success' : 'text-danger'}`}>
          ${product.profit.toFixed(2)}
        </span>
        <span className={`text-[11px] font-bold ${passesCheck(product.margin, DEFAULT_CRITERIA.minROI) ? 'text-success' : 'text-danger'}`}>
          {product.margin}%
        </span>
        <span className="text-[11px] flex items-center gap-1 text-text-secondary">
          <Star size={9} className="text-warning" fill="#fbbf24" />{product.rating}
        </span>
        <span className="text-[9px] px-2 py-1 rounded-full font-bold text-center"
          style={{ background: st.bg, color: st.color }}>{st.label}</span>
        {expanded ? <ChevronUp size={13} className="text-text-muted" /> : <ChevronDown size={13} className="text-text-muted" />}
      </div>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="px-4 py-3 grid grid-cols-4 gap-4"
              style={{ background: 'rgba(139,92,246,0.03)', borderBottom: '1px solid rgba(139,92,246,0.06)' }}>
              {[
                { label: 'Total Cost', val: `$${product.price.toFixed(2)}`, pass: product.price >= DEFAULT_CRITERIA.minTotalCost },
                { label: 'FBA Fees', val: `$${product.fbaFees.toFixed(2)}`, pass: true },
                { label: 'Profit', val: `$${product.profit.toFixed(2)}`, pass: product.profit >= DEFAULT_CRITERIA.minProfit },
                { label: 'ROI', val: `${product.margin}%`, pass: product.margin >= DEFAULT_CRITERIA.minROI },
                { label: 'Monthly Sales', val: `${product.monthlySales}`, pass: product.monthlySales >= DEFAULT_CRITERIA.minMonthlySales },
                { label: 'Reviews', val: String(product.reviews), pass: true },
                { label: 'Rating', val: String(product.rating), pass: product.rating >= 4.0 },
                { label: 'Monthly Revenue', val: `$${product.revenue.toLocaleString()}`, pass: true },
              ].map(item => (
                <div key={item.label} className="flex items-center gap-2">
                  {item.pass
                    ? <CheckCircle2 size={11} style={{ color: '#34d399' }} />
                    : <XCircle size={11} style={{ color: '#f87171' }} />}
                  <span className="text-[9px] text-text-muted">{item.label}</span>
                  <span className="text-[10px] font-bold text-text-primary ml-auto">{item.val}</span>
                </div>
              ))}
              <div className="col-span-4 flex gap-2 mt-1">
                <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-semibold cursor-pointer"
                  style={{ background: 'rgba(255,153,0,0.1)', color: '#ff9900' }}>
                  <ExternalLink size={10} />
                  View on Amazon
                </button>
                <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-semibold cursor-pointer"
                  style={{ background: 'rgba(139,92,246,0.1)', color: '#a78bfa' }}>
                  <BarChart3 size={10} />
                  Keepa Chart
                </button>
                <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-semibold cursor-pointer"
                  style={{ background: 'rgba(52,211,153,0.1)', color: '#34d399' }}>
                  <ShoppingCart size={10} />
                  Add to Sourcing List
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export function AmazonFBA() {
  const [products, setProducts] = useState<AmazonProduct[]>([])
  const [criteria, setCriteria] = useState<ScoutCriteria>(DEFAULT_CRITERIA)
  const [scoutStatus, setScoutStatus] = useState<ScoutStatus>('idle')
  const [scoutLog, setScoutLog] = useState<string[]>([])
  const [showCriteria, setShowCriteria] = useState(true)
  const [scannedCount, setScannedCount] = useState(0)

  const totalRevenue = products.reduce((s, p) => s + p.revenue, 0)
  const totalProfit = products.reduce((s, p) => s + (p.profit * p.monthlySales), 0)
  const avgMargin = products.length > 0
    ? (products.reduce((s, p) => s + p.margin, 0) / products.length).toFixed(1)
    : '—'

  const log = useCallback((msg: string) => {
    setScoutLog(prev => [`${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })} ${msg}`, ...prev.slice(0, 49)])
  }, [])

  const startScout = async () => {
    setScoutStatus('launching')
    setScoutLog([])
    setScannedCount(0)
    log('Initializing FBA Scout...')

    // Check if Electron IPC is available (desktop app)
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const electronAPI = (window as any).electronAPI

    if (electronAPI?.startFBAScout) {
      // Running in Electron — use real Chrome automation
      log('Launching Chrome with Seller Amp + Keepa extensions...')
      setScoutStatus('scanning')

      try {
        electronAPI.startFBAScout({
          criteria,
          onProduct: (product: AmazonProduct) => {
            setProducts(prev => {
              if (prev.find(p => p.asin === product.asin)) return prev
              return [product, ...prev]
            })
            setScannedCount(c => c + 1)
            log(`✓ Found: ${product.title.substring(0, 50)} — ROI: ${product.margin}% | Profit: $${product.profit}`)
          },
          onLog: log,
          onDone: (count: number) => {
            log(`Scout complete. Found ${count} qualifying products.`)
            setScoutStatus('done')
          },
          onError: (err: string) => {
            log(`Error: ${err}`)
            setScoutStatus('error')
          },
        })
      } catch (e) {
        log('Failed to launch Chrome automation. Is Electron running?')
        setScoutStatus('error')
      }
    } else {
      // Running in browser — simulate the flow with guidance
      log('Note: Chrome automation requires the desktop app (Electron).')
      log('Showing manual Seller Amp criteria for reference...')
      setScoutStatus('scanning')

      await new Promise(r => setTimeout(r, 800))
      log('Criteria configured:')
      log(`  • Min Total Cost: $${criteria.minTotalCost}`)
      log(`  • Min Profit: $${criteria.minProfit}`)
      log(`  • Min ROI: ${criteria.minROI}%`)
      log(`  • Min Monthly Sales: ${criteria.minMonthlySales}`)
      log(`  • Exclude Amazon BB: ${criteria.excludeAmazonBB ? 'Yes' : 'No'}`)
      log(`  • Ungated only: ${criteria.onlyUngated ? 'Yes' : 'No'}`)
      await new Promise(r => setTimeout(r, 600))
      log('Run "npm run electron:dev" to enable Chrome automation.')
      setScoutStatus('done')
    }
  }

  const stopScout = () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const electronAPI = (window as any).electronAPI
    electronAPI?.stopFBAScout?.()
    log('Scout stopped by user.')
    setScoutStatus('idle')
  }

  const updateCriteria = (key: keyof ScoutCriteria, val: number | boolean | string) => {
    setCriteria(prev => ({ ...prev, [key]: val }))
  }

  const isScanning = scoutStatus === 'scanning' || scoutStatus === 'launching'

  return (
    <div className="flex-1 flex overflow-hidden">

      {/* Left: Criteria panel */}
      <AnimatePresence>
        {showCriteria && (
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 240, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            className="flex-shrink-0 flex flex-col overflow-hidden"
            style={{ borderRight: '1px solid rgba(139,92,246,0.08)', background: 'rgba(139,92,246,0.01)' }}
          >
            {/* Seller Amp header */}
            <div className="px-4 py-3 flex items-center gap-2"
              style={{ borderBottom: '1px solid rgba(139,92,246,0.08)' }}>
              <div className="w-7 h-7 rounded-lg flex items-center justify-center text-sm"
                style={{ background: 'rgba(255,153,0,0.15)' }}>🔍</div>
              <div>
                <p className="text-[11px] font-bold text-text-primary">Seller Amp</p>
                <p className="text-[8px]" style={{ color: 'rgba(255,255,255,0.3)' }}>Criteria Configuration</p>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-2">
              {/* Search query */}
              <div className="mb-3">
                <label className="text-[9px] font-bold uppercase tracking-[0.12em] mb-1.5 block"
                  style={{ color: 'rgba(255,255,255,0.3)' }}>Amazon Search</label>
                <input
                  type="text"
                  value={criteria.searchQuery}
                  onChange={e => updateCriteria('searchQuery', e.target.value)}
                  placeholder="e.g. kitchen gadgets"
                  className="w-full px-3 py-2 rounded-xl text-[11px] text-text-primary outline-none"
                  style={{ background: 'rgba(139,92,246,0.06)', border: '1px solid rgba(139,92,246,0.1)' }}
                />
              </div>

              {/* Category */}
              <div className="mb-3">
                <label className="text-[9px] font-bold uppercase tracking-[0.12em] mb-1.5 block"
                  style={{ color: 'rgba(255,255,255,0.3)' }}>Category</label>
                <select
                  value={criteria.category}
                  onChange={e => updateCriteria('category', e.target.value)}
                  className="w-full px-3 py-2 rounded-xl text-[11px] text-text-primary outline-none cursor-pointer"
                  style={{ background: 'rgba(139,92,246,0.06)', border: '1px solid rgba(139,92,246,0.1)' }}
                >
                  {AMAZON_CATEGORIES.map(c => (
                    <option key={c} value={c} style={{ background: '#0d0a1e' }}>{c === 'all' ? 'All Categories' : c}</option>
                  ))}
                </select>
              </div>

              {/* Numeric criteria */}
              <div className="mb-2">
                <p className="text-[9px] font-bold uppercase tracking-[0.12em] mb-1"
                  style={{ color: 'rgba(255,255,255,0.3)' }}>Seller Amp Thresholds</p>

                <CriteriaRow
                  label="Min Total Cost"
                  value={criteria.minTotalCost}
                  unit="$"
                  onChange={v => updateCriteria('minTotalCost', v)}
                  min={1} max={500}
                />
                <CriteriaRow
                  label="Min Profit"
                  value={criteria.minProfit}
                  unit="$"
                  onChange={v => updateCriteria('minProfit', v)}
                  min={0.5} max={100} step={0.5}
                />
                <CriteriaRow
                  label="Min ROI"
                  value={criteria.minROI}
                  unit="%"
                  onChange={v => updateCriteria('minROI', v)}
                  min={1} max={200}
                />
                <CriteriaRow
                  label="Min Sales/Month"
                  value={criteria.minMonthlySales}
                  unit=" sold"
                  onChange={v => updateCriteria('minMonthlySales', v)}
                  min={1} max={10000} step={10}
                />
              </div>

              {/* Toggles */}
              <div className="space-y-0.5 mb-3">
                <p className="text-[9px] font-bold uppercase tracking-[0.12em] mb-1.5"
                  style={{ color: 'rgba(255,255,255,0.3)' }}>Filters</p>

                {[
                  { key: 'excludeAmazonBB' as const, label: 'Exclude Amazon Buy Box' },
                  { key: 'onlyUngated' as const, label: 'Ungated Products Only' },
                ].map(({ key, label }) => (
                  <div key={key} className="flex items-center justify-between py-2"
                    style={{ borderBottom: '1px solid rgba(139,92,246,0.06)' }}>
                    <span className="text-[11px] text-text-secondary">{label}</span>
                    <button
                      onClick={() => updateCriteria(key, !criteria[key])}
                      className="w-9 h-5 rounded-full transition-all cursor-pointer relative flex-shrink-0"
                      style={{ background: criteria[key] ? 'rgba(139,92,246,0.7)' : 'rgba(255,255,255,0.08)' }}>
                      <motion.div
                        animate={{ x: criteria[key] ? 16 : 2 }}
                        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                        className="absolute top-0.5 w-4 h-4 rounded-full bg-white"
                      />
                    </button>
                  </div>
                ))}
              </div>

              {/* Keepa note */}
              <div className="p-3 rounded-xl mb-2"
                style={{ background: 'rgba(56,189,248,0.06)', border: '1px solid rgba(56,189,248,0.12)' }}>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm">📊</span>
                  <span className="text-[10px] font-bold" style={{ color: '#38bdf8' }}>Keepa Integration</span>
                </div>
                <p className="text-[9px] leading-relaxed" style={{ color: 'rgba(255,255,255,0.3)' }}>
                  BSR history & price trend data pulled automatically from your Keepa extension during scan.
                </p>
              </div>
            </div>

            {/* Start/Stop button */}
            <div className="p-3" style={{ borderTop: '1px solid rgba(139,92,246,0.08)' }}>
              {isScanning ? (
                <button
                  onClick={stopScout}
                  className="w-full py-3 rounded-xl text-[11px] font-bold cursor-pointer flex items-center justify-center gap-2 transition-all"
                  style={{ background: 'rgba(248,113,113,0.15)', color: '#f87171', border: '1px solid rgba(248,113,113,0.2)' }}
                >
                  <Square size={11} />
                  Stop Scout
                </button>
              ) : (
                <button
                  onClick={startScout}
                  className="w-full py-3 rounded-xl text-[11px] font-bold text-white cursor-pointer flex items-center justify-center gap-2 transition-all"
                  style={{
                    background: 'linear-gradient(135deg, #ff9900, #e67e00)',
                    boxShadow: '0 0 20px rgba(255,153,0,0.3)',
                  }}
                >
                  <Play size={11} />
                  Start Scout
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Right: Main content */}
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">

        {/* Top bar */}
        <div className="px-5 py-3 flex items-center gap-3 flex-shrink-0"
          style={{ borderBottom: '1px solid rgba(139,92,246,0.06)' }}>
          <button
            onClick={() => setShowCriteria(!showCriteria)}
            className="p-1.5 rounded-lg cursor-pointer transition-colors"
            style={{ background: showCriteria ? 'rgba(255,153,0,0.1)' : 'rgba(255,255,255,0.04)' }}
          >
            <Settings size={14} style={{ color: showCriteria ? '#ff9900' : 'rgba(255,255,255,0.4)' }} />
          </button>

          <div className="flex items-center gap-2">
            <ShoppingCart size={14} className="text-amazon" />
            <h3 className="text-[12px] font-semibold text-text-primary">Amazon FBA — Seller Amp Scout</h3>
          </div>

          {/* Scout status */}
          {scoutStatus !== 'idle' && (
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full"
              style={{
                background: isScanning ? 'rgba(255,153,0,0.08)' : scoutStatus === 'done' ? 'rgba(52,211,153,0.08)' : 'rgba(248,113,113,0.08)',
                border: `1px solid ${isScanning ? 'rgba(255,153,0,0.2)' : scoutStatus === 'done' ? 'rgba(52,211,153,0.2)' : 'rgba(248,113,113,0.2)'}`,
              }}>
              {isScanning
                ? <Loader2 size={9} className="animate-spin" style={{ color: '#ff9900' }} />
                : scoutStatus === 'done'
                  ? <CheckCircle2 size={9} style={{ color: '#34d399' }} />
                  : <AlertCircle size={9} style={{ color: '#f87171' }} />}
              <span className="text-[9px] font-semibold" style={{
                color: isScanning ? '#ff9900' : scoutStatus === 'done' ? '#34d399' : '#f87171'
              }}>
                {scoutStatus === 'launching' ? 'Launching Chrome...'
                  : scoutStatus === 'scanning' ? `Scanning... ${scannedCount} found`
                    : scoutStatus === 'done' ? `Done — ${scannedCount} products`
                      : 'Error'}
              </span>
            </div>
          )}

          <div className="ml-auto flex items-center gap-2">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl"
              style={{ background: 'rgba(139,92,246,0.05)', border: '1px solid rgba(139,92,246,0.1)' }}>
              <Search size={11} className="text-text-muted" />
              <input type="text" placeholder="Search products..." className="bg-transparent outline-none text-[11px] w-32"
                style={{ color: 'rgba(255,255,255,0.7)' }} />
            </div>
            {products.length > 0 && (
              <button
                onClick={() => setProducts([])}
                className="text-[10px] px-3 py-1.5 rounded-xl cursor-pointer transition-colors"
                style={{ background: 'rgba(248,113,113,0.08)', color: '#f87171' }}>
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-4 gap-3 px-4 py-3 flex-shrink-0"
          style={{ borderBottom: '1px solid rgba(139,92,246,0.05)' }}>
          {[
            { icon: Package, label: 'Products Found', value: String(products.length), color: '#ff9900' },
            { icon: DollarSign, label: 'Total Revenue', value: products.length ? `$${totalRevenue.toLocaleString()}` : '—', color: '#34d399' },
            { icon: TrendingUp, label: 'Total Profit', value: products.length ? `$${Math.round(totalProfit).toLocaleString()}` : '—', color: '#a78bfa' },
            { icon: BarChart3, label: 'Avg ROI', value: products.length ? `${avgMargin}%` : '—', color: '#fbbf24' },
          ].map(({ icon: Icon, label, value, color }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl"
              style={{ background: 'rgba(139,92,246,0.04)', border: '1px solid rgba(139,92,246,0.06)' }}
            >
              <Icon size={14} style={{ color }} />
              <div>
                <p className="text-[14px] font-bold text-text-primary">{value}</p>
                <p className="text-[9px]" style={{ color: 'rgba(255,255,255,0.3)' }}>{label}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Products table */}
        <div className="flex-1 overflow-y-auto">
          {products.length > 0 && (
            <div className="grid items-center gap-3 px-4 py-2.5 text-[9px] font-bold uppercase tracking-[0.12em]"
              style={{
                gridTemplateColumns: '2fr 80px 80px 80px 80px 80px 80px 90px 36px',
                color: 'rgba(255,255,255,0.25)',
                borderBottom: '1px solid rgba(139,92,246,0.06)',
              }}>
              <span>Product</span>
              <span>Price</span>
              <span>BSR</span>
              <span>Sales/mo</span>
              <span>Profit</span>
              <span>ROI</span>
              <span>Rating</span>
              <span>Status</span>
              <span></span>
            </div>
          )}

          {products.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center px-8">
              <div className="w-20 h-20 rounded-3xl flex items-center justify-center mb-5 float"
                style={{ background: 'rgba(255,153,0,0.07)', border: '1px solid rgba(255,153,0,0.15)' }}>
                <Package size={32} style={{ color: '#ff9900' }} />
              </div>
              <h3 className="text-[14px] font-semibold text-text-primary mb-2">
                {isScanning ? 'Scanning Amazon...' : 'No products yet'}
              </h3>
              <p className="text-[11px] text-text-muted max-w-sm leading-relaxed mb-6">
                {isScanning
                  ? 'Chrome is open and Seller Amp is reading product data. Qualifying products will appear here in real-time.'
                  : 'Set your Seller Amp criteria and click Start Scout. The Brain will open Chrome, navigate Amazon, and use your Seller Amp + Keepa extensions to find qualifying products automatically.'
                }
              </p>
              {!isScanning && (
                <div className="flex gap-3">
                  {[
                    { icon: '🔍', label: 'Seller Amp', desc: 'Cost/Profit/ROI' },
                    { icon: '📊', label: 'Keepa', desc: 'BSR & Price History' },
                    { icon: '🤖', label: 'Auto Filter', desc: 'Your Criteria' },
                  ].map(item => (
                    <div key={item.label} className="flex flex-col items-center gap-1 px-4 py-3 rounded-xl"
                      style={{ background: 'rgba(139,92,246,0.05)', border: '1px solid rgba(139,92,246,0.08)' }}>
                      <span className="text-xl">{item.icon}</span>
                      <span className="text-[10px] font-semibold text-text-primary">{item.label}</span>
                      <span className="text-[9px]" style={{ color: 'rgba(255,255,255,0.3)' }}>{item.desc}</span>
                    </div>
                  ))}
                </div>
              )}
              {isScanning && (
                <div className="flex items-center gap-2">
                  {[0, 1, 2].map(i => (
                    <motion.div key={i} className="w-2 h-2 rounded-full"
                      style={{ background: '#ff9900' }}
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.2 }}
                    />
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div>
              {products.map((p, i) => (
                <ProductRow key={p.id} product={p} index={i} />
              ))}
            </div>
          )}
        </div>

        {/* Scout log */}
        {scoutLog.length > 0 && (
          <div className="flex-shrink-0 px-4 py-2 max-h-28 overflow-y-auto"
            style={{ borderTop: '1px solid rgba(139,92,246,0.06)', background: 'rgba(0,0,0,0.2)' }}>
            <div className="flex items-center gap-1.5 mb-1">
              <Eye size={9} style={{ color: 'rgba(255,255,255,0.25)' }} />
              <span className="text-[9px] font-bold uppercase tracking-[0.12em]" style={{ color: 'rgba(255,255,255,0.25)' }}>Scout Log</span>
            </div>
            {scoutLog.map((entry, i) => (
              <p key={i} className="text-[9px] font-mono" style={{ color: 'rgba(255,255,255,0.35)' }}>{entry}</p>
            ))}
          </div>
        )}
      </div>

      {/* Zap quick-add panel */}
      <div className="w-52 flex-shrink-0 flex flex-col"
        style={{ borderLeft: '1px solid rgba(139,92,246,0.06)', background: 'rgba(139,92,246,0.01)' }}>
        <div className="px-4 py-3" style={{ borderBottom: '1px solid rgba(139,92,246,0.06)' }}>
          <div className="flex items-center gap-2">
            <Zap size={12} style={{ color: '#ff9900' }} />
            <span className="text-[11px] font-semibold text-text-primary">Quick Tools</span>
          </div>
        </div>
        <div className="p-3 space-y-2 flex-1 overflow-y-auto">
          {[
            { icon: '📦', label: 'Product Scout', desc: 'Auto-find products with Seller Amp' },
            { icon: '🧮', label: 'Profit Calc', desc: 'Manual FBA fee calculator' },
            { icon: '🚚', label: 'Supplier Finder', desc: 'Find verified Alibaba suppliers' },
            { icon: '📊', label: 'BSR Analysis', desc: 'Keepa trend insights' },
            { icon: '🔓', label: 'Gating Check', desc: 'Check category approval status' },
            { icon: '📋', label: 'Sourcing List', desc: 'Manage products to source' },
          ].map(tool => (
            <button key={tool.label}
              className="w-full flex items-start gap-2 p-2.5 rounded-xl text-left cursor-pointer transition-colors hover:bg-glass-hover"
              style={{ background: 'rgba(255,255,255,0.02)' }}>
              <span className="text-base flex-shrink-0">{tool.icon}</span>
              <div>
                <p className="text-[10px] font-semibold text-text-primary">{tool.label}</p>
                <p className="text-[8px] leading-tight" style={{ color: 'rgba(255,255,255,0.3)' }}>{tool.desc}</p>
              </div>
            </button>
          ))}
        </div>

        <div className="p-3" style={{ borderTop: '1px solid rgba(139,92,246,0.06)' }}>
          <div className="p-3 rounded-xl text-center"
            style={{ background: 'rgba(255,153,0,0.05)', border: '1px solid rgba(255,153,0,0.12)' }}>
            <p className="text-[9px] font-bold mb-0.5" style={{ color: '#ff9900' }}>Seller Amp Active</p>
            <p className="text-[8px]" style={{ color: 'rgba(255,255,255,0.3)' }}>
              Chrome extension detected via Scout
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
