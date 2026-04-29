import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Shield, AlertTriangle, X, CheckCircle2, ShieldOff } from 'lucide-react'

interface SecurityAlert {
  id: string
  type: 'warning' | 'blocked'
  title: string
  description: string
  source: string
  timestamp: string
}

const MOCK_ALERTS: SecurityAlert[] = [
  {
    id: '1',
    type: 'blocked',
    title: 'Suspicious download blocked',
    description: 'File "toolkit_v2.exe" from untrusted source flagged by security scan. Potential malware signature detected.',
    source: 'Download Manager',
    timestamp: '5 min ago',
  },
  {
    id: '2',
    type: 'warning',
    title: 'Unverified package dependency',
    description: 'npm package "fast-csv-parser@3.1.0" has no verified publisher. Review before installing.',
    source: 'Package Scanner',
    timestamp: '12 min ago',
  },
]

export function SecurityGate() {
  const [alerts, setAlerts] = useState<SecurityAlert[]>(MOCK_ALERTS)
  const [showPanel, setShowPanel] = useState(false)

  const dismissAlert = (id: string) => {
    setAlerts(prev => prev.filter(a => a.id !== id))
  }

  const overrideAlert = (id: string) => {
    setAlerts(prev => prev.filter(a => a.id !== id))
  }

  if (alerts.length === 0 && !showPanel) return null

  return (
    <>
      {/* Floating indicator */}
      {alerts.length > 0 && !showPanel && (
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          onClick={() => setShowPanel(true)}
          className="fixed bottom-6 right-6 flex items-center gap-2 px-4 py-3 rounded-2xl bg-danger text-white text-sm font-medium shadow-lg shadow-danger/30 z-50 cursor-pointer"
        >
          <Shield size={16} />
          {alerts.length} Security {alerts.length === 1 ? 'Alert' : 'Alerts'}
        </motion.button>
      )}

      {/* Panel */}
      <AnimatePresence>
        {showPanel && (
          <motion.div
            initial={{ x: 400, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 400, opacity: 0 }}
            transition={{ type: 'spring', damping: 25 }}
            className="fixed top-0 right-0 h-full w-96 bg-surface-elevated border-l border-glass-border backdrop-blur-xl z-50 flex flex-col shadow-2xl"
          >
            <div className="px-5 py-4 border-b border-glass-border flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-danger-soft flex items-center justify-center">
                  <Shield size={16} className="text-danger" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-text-primary">Security Gate</h3>
                  <p className="text-[10px] text-text-muted">{alerts.length} active alerts</p>
                </div>
              </div>
              <button
                onClick={() => setShowPanel(false)}
                className="p-1.5 rounded-lg hover:bg-glass-hover text-text-muted cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {alerts.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-3 text-text-muted">
                  <CheckCircle2 size={32} className="text-success" />
                  <p className="text-sm">All clear - no threats detected</p>
                </div>
              ) : (
                alerts.map(alert => (
                  <motion.div
                    key={alert.id}
                    layout
                    className={`glass-card-sm p-4 ${alert.type === 'blocked' ? 'border-danger/30' : 'border-warning/30'}`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                        alert.type === 'blocked' ? 'bg-danger-soft' : 'bg-warning-soft'
                      }`}>
                        <AlertTriangle size={14} className={alert.type === 'blocked' ? 'text-danger' : 'text-warning'} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-semibold text-text-primary">{alert.title}</h4>
                        <p className="text-[10px] text-text-muted mt-1 leading-relaxed">{alert.description}</p>
                        <div className="flex items-center gap-2 mt-2 text-[9px] text-text-muted">
                          <span>{alert.source}</span>
                          <span>&middot;</span>
                          <span>{alert.timestamp}</span>
                        </div>
                        <div className="flex gap-2 mt-3">
                          <button
                            onClick={() => dismissAlert(alert.id)}
                            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-glass-hover text-text-secondary text-[10px] font-medium hover:bg-glass-active transition-colors cursor-pointer"
                          >
                            <X size={10} />
                            Dismiss
                          </button>
                          <button
                            onClick={() => overrideAlert(alert.id)}
                            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-warning-soft text-warning text-[10px] font-medium hover:bg-warning/20 transition-colors cursor-pointer"
                          >
                            <ShieldOff size={10} />
                            Override & Allow
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
