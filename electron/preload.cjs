const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('electronAPI', {
  // ── FBA Scout ──────────────────────────────────────────────────────────────
  startFBAScout: (options) => {
    const { criteria, onProduct, onLog, onDone, onError } = options

    // Register listeners
    const productHandler = (_event, product) => onProduct?.(product)
    const logHandler = (_event, msg) => onLog?.(msg)
    const doneHandler = (_event, count) => {
      onDone?.(count)
      cleanup()
    }
    const errorHandler = (_event, err) => {
      onError?.(err)
      cleanup()
    }

    ipcRenderer.on('fba-scout-product', productHandler)
    ipcRenderer.on('fba-scout-log', logHandler)
    ipcRenderer.on('fba-scout-done', doneHandler)
    ipcRenderer.on('fba-scout-error', errorHandler)

    function cleanup() {
      ipcRenderer.removeListener('fba-scout-product', productHandler)
      ipcRenderer.removeListener('fba-scout-log', logHandler)
      ipcRenderer.removeListener('fba-scout-done', doneHandler)
      ipcRenderer.removeListener('fba-scout-error', errorHandler)
    }

    // Start the scout
    ipcRenderer.invoke('fba-scout-start', criteria).catch(onError)
  },

  stopFBAScout: () => {
    ipcRenderer.invoke('fba-scout-stop')
  },

  // ── Navigation (from tray menu) ────────────────────────────────────────────
  onNavigate: (callback) => {
    ipcRenderer.on('navigate', (_event, tab) => callback(tab))
  },

  // ── Video Performance Analyzer ─────────────────────────────────────────────
  pickVideoFile: () => ipcRenderer.invoke('video-pick-file'),

  analyzeVideo: (videoInput, callbacks) => {
    const { onLog, onProgress } = callbacks || {}

    const logHandler = (_event, msg) => onLog?.(msg)
    const progressHandler = (_event, chunk) => onProgress?.(chunk)

    ipcRenderer.on('video-analyze-log', logHandler)
    ipcRenderer.on('video-analyze-progress', progressHandler)

    return ipcRenderer.invoke('video-analyze', videoInput).then(result => {
      ipcRenderer.removeListener('video-analyze-log', logHandler)
      ipcRenderer.removeListener('video-analyze-progress', progressHandler)
      return result
    })
  },
})
