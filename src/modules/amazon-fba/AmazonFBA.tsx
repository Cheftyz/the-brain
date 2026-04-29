import { motion } from 'framer-motion'
import { useState } from 'react'
import {
  Package,
  DollarSign,
  TrendingUp,
  Search,
  BarChart3,
  Star,
  ShoppingCart,
  Truck,
  ArrowUpRight,
  Filter,
  RefreshCw,
  AlertCircle,
} from 'lucide-react'
import type { AmazonProduct } from '@/types'

const MOCK_PRODUCTS: AmazonProduct[] = [
  { id: '1', asin: 'B0CX5KN2Q1', title: 'Ergonomic Laptop Stand - Aluminum', price: 34.99, bsr: 2847, category: 'Office Products', monthlySales: 1240, revenue: 43376, reviews: 847, rating: 4.5, fbaFees: 8.50, profit: 12.49, margin: 35.7, status: 'selling' },
  { id: '2', asin: 'B0D2LM8X4R', title: 'LED Desk Lamp with Wireless Charger', price: 42.99, bsr: 5120, category: 'Home & Kitchen', monthlySales: 780, revenue: 33532, reviews: 423, rating: 4.3, fbaFees: 10.20, profit: 15.79, margin: 36.7, status: 'selling' },
  { id: '3', asin: 'B0CW9PL3Z7', title: 'Portable Blender - USB Rechargeable', price: 24.99, bsr: 1523, category: 'Kitchen', monthlySales: 2100, revenue: 52479, reviews: 1205, rating: 4.6, fbaFees: 6.80, profit: 8.19, margin: 32.8, status: 'sourcing' },
  { id: '4', asin: 'B0D5NK7Y2P', title: 'Smart Water Bottle - Temp Display', price: 29.99, bsr: 8340, category: 'Sports', monthlySales: 450, revenue: 13496, reviews: 156, rating: 4.1, fbaFees: 7.40, profit: 11.59, margin: 38.6, status: 'researching' },
  { id: '5', asin: 'B0CY3QM6A8', title: 'Magnetic Phone Mount - MagSafe', price: 19.99, bsr: 3290, category: 'Cell Phone', monthlySales: 1800, revenue: 35982, reviews: 672, rating: 4.4, fbaFees: 5.50, profit: 7.49, margin: 37.5, status: 'listed' },
]

const STATUS_STYLE = {
  researching: { bg: 'bg-accent-soft', color: 'text-accent', label: 'Research' },
  sourcing: { bg: 'bg-warning-soft', color: 'text-warning', label: 'Sourcing' },
  listed: { bg: 'bg-twitch-soft', color: 'text-twitch', label: 'Listed' },
  selling: { bg: 'bg-success-soft', color: 'text-success', label: 'Selling' },
}

export function AmazonFBA() {
  const [products] = useState(MOCK_PRODUCTS)

  const totalRevenue = products.reduce((s, p) => s + p.revenue, 0)
  const totalProfit = products.reduce((s, p) => s + (p.profit * p.monthlySales), 0)
  const avgMargin = (products.reduce((s, p) => s + p.margin, 0) / products.length).toFixed(1)

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { icon: DollarSign, label: 'Monthly Revenue', value: `$${(totalRevenue).toLocaleString()}`, color: 'text-success' },
          { icon: TrendingUp, label: 'Monthly Profit', value: `$${Math.round(totalProfit).toLocaleString()}`, color: 'text-accent' },
          { icon: Package, label: 'Active Products', value: String(products.length), color: 'text-amazon' },
          { icon: BarChart3, label: 'Avg Margin', value: `${avgMargin}%`, color: 'text-warning' },
        ].map(({ icon: Icon, label, value, color }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="glass-card p-5 stat-glow"
          >
            <div className="flex items-center gap-2 mb-3">
              <div className="w-10 h-10 rounded-xl bg-glass-strong flex items-center justify-center">
                <Icon size={18} className={color} />
              </div>
            </div>
            <p className="text-2xl font-bold text-text-primary">{value}</p>
            <p className="text-[10px] text-text-muted mt-1">{label}</p>
          </motion.div>
        ))}
      </div>

      {/* Toolbar */}
      <div className="flex items-center justify-between">
        <h3 className="text-base font-semibold text-text-primary flex items-center gap-2">
          <ShoppingCart size={18} className="text-amazon" />
          Product Research & Tracker
        </h3>
        <div className="flex gap-3">
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-glass border border-glass-border">
            <Search size={14} className="text-text-muted" />
            <input type="text" placeholder="Search products or ASINs..." className="bg-transparent outline-none text-sm text-text-primary placeholder-text-muted w-48" />
          </div>
          <button className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-glass-hover text-text-secondary text-sm cursor-pointer hover:text-text-primary transition-colors">
            <Filter size={14} />
            Filter
          </button>
          <button className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amazon text-white text-sm font-medium cursor-pointer hover:bg-amazon/90 transition-colors">
            <Search size={14} />
            AI Product Scout
          </button>
        </div>
      </div>

      {/* Product Table */}
      <div className="glass-card overflow-hidden">
        <div className="grid grid-cols-12 gap-4 px-5 py-3 border-b border-glass-border text-[10px] text-text-muted font-bold uppercase tracking-widest">
          <span className="col-span-3">Product</span>
          <span>Price</span>
          <span>BSR</span>
          <span>Sales/mo</span>
          <span>Revenue</span>
          <span>Profit</span>
          <span>Margin</span>
          <span>Rating</span>
          <span>Status</span>
          <span></span>
        </div>
        {products.map((p, i) => {
          const st = STATUS_STYLE[p.status]
          return (
            <motion.div
              key={p.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.05 }}
              className="grid grid-cols-12 gap-4 px-5 py-4 border-b border-glass-border/50 hover:bg-glass-hover transition-colors items-center"
            >
              <div className="col-span-3 min-w-0">
                <p className="text-xs font-medium text-text-primary truncate">{p.title}</p>
                <p className="text-[10px] text-text-muted mt-0.5">{p.asin} &middot; {p.category}</p>
              </div>
              <span className="text-xs font-semibold text-text-primary">${p.price}</span>
              <span className="text-xs text-text-secondary">#{p.bsr.toLocaleString()}</span>
              <span className="text-xs text-text-secondary">{p.monthlySales.toLocaleString()}</span>
              <span className="text-xs font-semibold text-success">${p.revenue.toLocaleString()}</span>
              <span className="text-xs font-semibold text-accent">${p.profit}</span>
              <span className={`text-xs font-bold ${p.margin > 35 ? 'text-success' : 'text-warning'}`}>{p.margin}%</span>
              <span className="text-xs text-text-secondary flex items-center gap-1">
                <Star size={10} className="text-warning fill-warning" />{p.rating}
              </span>
              <span className={`text-[10px] px-2 py-0.5 rounded-full ${st.bg} ${st.color} font-bold text-center`}>{st.label}</span>
              <button className="p-1.5 rounded-lg hover:bg-glass-hover cursor-pointer justify-self-end">
                <ArrowUpRight size={14} className="text-text-muted" />
              </button>
            </motion.div>
          )
        })}
      </div>

      {/* Tools */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { icon: Search, title: 'Product Research', desc: 'AI-powered niche & product discovery', color: 'text-amazon' },
          { icon: Truck, title: 'Supplier Finder', desc: 'Find verified suppliers on Alibaba', color: 'text-accent' },
          { icon: AlertCircle, title: 'Profit Calculator', desc: 'FBA fees, shipping & margin analysis', color: 'text-success' },
        ].map(({ icon: Icon, title, desc, color }) => (
          <button key={title} className="glass-card-sm p-4 text-left hover:bg-glass-hover transition-colors cursor-pointer group">
            <div className="w-10 h-10 rounded-xl bg-glass-strong flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
              <Icon size={18} className={color} />
            </div>
            <h4 className="text-sm font-medium text-text-primary">{title}</h4>
            <p className="text-[10px] text-text-muted mt-1">{desc}</p>
          </button>
        ))}
      </div>
    </div>
  )
}
