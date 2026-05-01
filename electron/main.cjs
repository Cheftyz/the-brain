const { app, BrowserWindow, Tray, Menu, nativeImage, ipcMain, dialog } = require('electron')
const path = require('path')
const { spawn } = require('child_process')

let mainWindow
let tray
let fbaScoutBrowser = null

const isDev = !app.isPackaged

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1600,
    height: 1000,
    minWidth: 1200,
    minHeight: 700,
    frame: false,
    titleBarStyle: 'hiddenInset',
    titleBarOverlay: {
      color: '#0a0a12',
      symbolColor: '#ffffff99',
      height: 36,
    },
    backgroundColor: '#0a0a12',
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.cjs'),
    },
    icon: path.join(__dirname, 'icon.png'),
  })

  if (isDev) {
    mainWindow.loadURL('http://localhost:5173')
  } else {
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'))
  }

  mainWindow.on('close', (e) => {
    if (!app.isQuitting) {
      e.preventDefault()
      mainWindow.hide()
    }
  })
}

function createTray() {
  const icon = nativeImage.createEmpty()
  tray = new Tray(icon)
  tray.setToolTip('The Brain - Control Center')

  const contextMenu = Menu.buildFromTemplate([
    { label: 'Open The Brain', click: () => mainWindow.show() },
    { type: 'separator' },
    { label: 'Dashboard', click: () => { mainWindow.show(); mainWindow.webContents.send('navigate', 'dashboard') } },
    { label: 'AI Hub', click: () => { mainWindow.show(); mainWindow.webContents.send('navigate', 'ai-hub') } },
    { label: 'Amazon FBA', click: () => { mainWindow.show(); mainWindow.webContents.send('navigate', 'amazon-fba') } },
    { label: 'Homework', click: () => { mainWindow.show(); mainWindow.webContents.send('navigate', 'homework') } },
    { type: 'separator' },
    {
      label: 'Quit',
      click: () => {
        app.isQuitting = true
        app.quit()
      },
    },
  ])

  tray.setContextMenu(contextMenu)
  tray.on('click', () => mainWindow.show())
}

// ── FBA Scout IPC handlers ──────────────────────────────────────────────────

ipcMain.handle('fba-scout-start', async (event, criteria) => {
  // Dynamically require puppeteer-core — installed separately
  let puppeteer
  try {
    puppeteer = require('puppeteer-core')
  } catch {
    return { error: 'puppeteer-core not installed. Run: npm install puppeteer-core' }
  }

  try {
    // Try to connect to existing Chrome instance first (user's Chrome with extensions)
    // Chrome must be launched with: --remote-debugging-port=9222
    let browser
    try {
      browser = await puppeteer.connect({
        browserURL: 'http://localhost:9222',
        defaultViewport: null,
      })
      mainWindow.webContents.send('fba-scout-log', 'Connected to your Chrome browser with extensions.')
    } catch {
      // Fall back to launching Chrome with user profile
      const chromePaths = [
        'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
        'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
        process.env.CHROME_PATH,
      ].filter(Boolean)

      const chromePath = chromePaths.find(p => {
        try { require('fs').accessSync(p); return true } catch { return false }
      })

      if (!chromePath) {
        mainWindow.webContents.send('fba-scout-log', 'Could not find Chrome. Set CHROME_PATH in .env.')
        return { error: 'Chrome not found' }
      }

      // Use user's Chrome profile so extensions are loaded
      const userDataDir = process.env.CHROME_USER_DATA_DIR ||
        require('path').join(require('os').homedir(), 'AppData\\Local\\Google\\Chrome\\User Data')

      browser = await puppeteer.launch({
        executablePath: chromePath,
        headless: false,
        userDataDir,
        args: [
          '--no-sandbox',
          '--disable-setuid-sandbox',
          '--remote-debugging-port=9222',
        ],
        defaultViewport: null,
      })
      mainWindow.webContents.send('fba-scout-log', 'Chrome launched with your profile & extensions.')
    }

    fbaScoutBrowser = browser

    // Build search URL
    const category = criteria.category !== 'all' ? `&i=${encodeURIComponent(criteria.category)}` : ''
    const query = criteria.searchQuery ? `&field-keywords=${encodeURIComponent(criteria.searchQuery)}` : ''
    const searchUrl = `https://www.amazon.com/s?k=fba+products${query}${category}&s=review-rank`

    const page = await browser.newPage()
    await page.goto(searchUrl, { waitUntil: 'networkidle2', timeout: 30000 })
    mainWindow.webContents.send('fba-scout-log', `Navigating Amazon search: ${searchUrl}`)

    // Collect product ASINs from search results
    await page.waitForSelector('[data-asin]', { timeout: 15000 }).catch(() => {})

    const asins = await page.evaluate(() => {
      const items = document.querySelectorAll('[data-asin]:not([data-asin=""])')
      return Array.from(items).slice(0, 30).map(el => el.getAttribute('data-asin')).filter(Boolean)
    })

    mainWindow.webContents.send('fba-scout-log', `Found ${asins.length} ASINs to evaluate...`)

    let found = 0

    for (const asin of asins) {
      // Check if scout was stopped
      if (!fbaScoutBrowser) break

      try {
        const productUrl = `https://www.amazon.com/dp/${asin}`
        await page.goto(productUrl, { waitUntil: 'domcontentloaded', timeout: 20000 })

        // Wait for Seller Amp to inject its overlay (it runs as a content script)
        await page.waitForSelector('[id*="sas"], [class*="selleramp"], [data-selleramp]', { timeout: 8000 }).catch(() => {})

        // Read Seller Amp data from the DOM
        const sellerAmpData = await page.evaluate(() => {
          // Seller Amp injects data into specific DOM elements
          const getText = (sel) => {
            const el = document.querySelector(sel)
            return el ? el.textContent.trim() : null
          }

          // Try multiple Seller Amp selector patterns
          const profitEl = document.querySelector('[id*="sas-profit"], [class*="sa-profit"], [data-sa="profit"]')
          const roiEl = document.querySelector('[id*="sas-roi"], [class*="sa-roi"], [data-sa="roi"]')
          const costEl = document.querySelector('[id*="sas-cost"], [class*="sa-cost"], [data-sa="cost"]')
          const feesEl = document.querySelector('[id*="sas-fees"], [class*="sa-fees"]')

          // Also try reading from Seller Amp's injected badge/popup
          const saPanel = document.querySelector('#sasBuyboxData, .sas-data-panel, [data-sas]')

          // Extract price from Amazon
          const priceEl = document.querySelector('.a-price .a-offscreen, #priceblock_ourprice, #priceblock_dealprice')
          const price = priceEl ? parseFloat(priceEl.textContent.replace(/[^0-9.]/g, '')) : null

          // Extract BSR
          const bsrEl = document.querySelector('#SalesRank, [id*="bestSeller"] .a-list-item')
          const bsrText = bsrEl ? bsrEl.textContent : ''
          const bsrMatch = bsrText.match(/#([0-9,]+)/)
          const bsr = bsrMatch ? parseInt(bsrMatch[1].replace(/,/g, '')) : null

          // Extract reviews count
          const reviewsEl = document.querySelector('#acrCustomerReviewText, [id*="customerReview"]')
          const reviews = reviewsEl ? parseInt(reviewsEl.textContent.replace(/[^0-9]/g, '')) : 0

          // Extract rating
          const ratingEl = document.querySelector('.a-icon-star .a-icon-alt, #acrPopover .a-icon-alt')
          const ratingText = ratingEl ? ratingEl.textContent : '0'
          const rating = parseFloat(ratingText)

          // Extract title
          const titleEl = document.querySelector('#productTitle')
          const title = titleEl ? titleEl.textContent.trim() : ''

          // Check if Amazon is in the buy box
          const bbEl = document.querySelector('#sellerProfileTriggerId, .tabular-buybox-text')
          const bbText = bbEl ? bbEl.textContent.toLowerCase() : ''
          const amazonInBB = bbText.includes('amazon') || bbText.includes('amazon.com')

          return {
            price,
            bsr,
            reviews,
            rating,
            title,
            amazonInBB,
            // Parse Seller Amp values if available
            profit: profitEl ? parseFloat(profitEl.textContent.replace(/[^0-9.-]/g, '')) : null,
            roi: roiEl ? parseFloat(roiEl.textContent.replace(/[^0-9.]/g, '')) : null,
            totalCost: costEl ? parseFloat(costEl.textContent.replace(/[^0-9.]/g, '')) : price,
            fees: feesEl ? parseFloat(feesEl.textContent.replace(/[^0-9.]/g, '')) : null,
            rawSAPanel: saPanel ? saPanel.textContent.substring(0, 200) : null,
          }
        })

        // Also read Keepa data if available
        const keepaData = await page.evaluate(() => {
          // Keepa injects a chart/data panel
          const keepaEl = document.querySelector('#keepaData, .keepa-data, [data-keepa]')
          if (!keepaEl) return null
          return { monthlySales: null } // Keepa's sales estimate
        })

        // Estimate profit if Seller Amp didn't inject yet (fallback calculation)
        const price = sellerAmpData.price || 0
        const fees = sellerAmpData.fees || (price * 0.15 + 3.0) // rough FBA estimate
        const cogs = price * 0.25 // assume 25% COGS
        const profit = sellerAmpData.profit !== null ? sellerAmpData.profit : (price - fees - cogs)
        const roi = sellerAmpData.roi !== null ? sellerAmpData.roi : (profit / cogs * 100)
        const totalCost = sellerAmpData.totalCost || price

        // Estimate monthly sales from BSR (rough formula)
        const bsr = sellerAmpData.bsr || 999999
        const estimatedSales = keepaData?.monthlySales || Math.max(1, Math.round(1000 / Math.sqrt(bsr / 100)))

        // Apply criteria filters
        const passesFilters = (
          totalCost >= criteria.minTotalCost &&
          profit >= criteria.minProfit &&
          roi >= criteria.minROI &&
          estimatedSales >= criteria.minMonthlySales &&
          (!criteria.excludeAmazonBB || !sellerAmpData.amazonInBB) &&
          sellerAmpData.title.length > 0 &&
          price > 0
        )

        if (passesFilters) {
          const product = {
            id: asin,
            asin,
            title: sellerAmpData.title.substring(0, 80),
            price,
            bsr,
            category: criteria.category !== 'all' ? criteria.category : 'Amazon',
            monthlySales: estimatedSales,
            revenue: Math.round(price * estimatedSales),
            reviews: sellerAmpData.reviews,
            rating: sellerAmpData.rating || 0,
            fbaFees: parseFloat(fees.toFixed(2)),
            profit: parseFloat(profit.toFixed(2)),
            margin: parseFloat(roi.toFixed(1)),
            status: 'researching',
          }

          mainWindow.webContents.send('fba-scout-product', product)
          found++
        } else {
          mainWindow.webContents.send('fba-scout-log',
            `Skip: ${sellerAmpData.title.substring(0, 40)} — Cost:$${totalCost.toFixed(0)} Profit:$${profit.toFixed(2)} ROI:${roi.toFixed(0)}%`)
        }

        // Rate limit
        await new Promise(r => setTimeout(r, 1500))

      } catch (e) {
        mainWindow.webContents.send('fba-scout-log', `Error on ASIN ${asin}: ${e.message}`)
      }
    }

    mainWindow.webContents.send('fba-scout-done', found)
    fbaScoutBrowser = null
    return { success: true, found }

  } catch (e) {
    mainWindow.webContents.send('fba-scout-log', `Scout error: ${e.message}`)
    mainWindow.webContents.send('fba-scout-error', e.message)
    fbaScoutBrowser = null
    return { error: e.message }
  }
})

ipcMain.handle('fba-scout-stop', () => {
  if (fbaScoutBrowser) {
    fbaScoutBrowser.close().catch(() => {})
    fbaScoutBrowser = null
  }
  return { stopped: true }
})

// ── Video Performance Analyzer IPC ─────────────────────────────────────────

// Path to the Python script (relative to project root)
function getScriptPath() {
  const base = app.isPackaged
    ? path.join(process.resourcesPath, 'scripts', 'video-performance-analyzer', 'analyze_video.py')
    : path.join(__dirname, '..', 'scripts', 'video-performance-analyzer', 'analyze_video.py')
  return base
}

// Try to find a Python executable
function findPython() {
  const candidates = [
    process.env.PYTHON_PATH,
    'python',
    'python3',
    'py',
  ].filter(Boolean)
  return candidates[0] // spawn will fail gracefully if not found
}

// Open file picker dialog
ipcMain.handle('video-pick-file', async () => {
  const result = await dialog.showOpenDialog(mainWindow, {
    title: 'Select Video File',
    filters: [{ name: 'Video', extensions: ['mp4', 'mov', 'webm', 'avi', 'mkv'] }],
    properties: ['openFile'],
  })
  return result.canceled ? null : result.filePaths[0]
})

// Run the analysis
ipcMain.handle('video-analyze', async (event, videoInput) => {
  const scriptPath = getScriptPath()
  const python = findPython()

  return new Promise((resolve) => {
    let stdout = ''
    let stderr = ''

    const proc = spawn(python, [scriptPath, videoInput], {
      cwd: path.dirname(path.dirname(path.dirname(scriptPath))), // project root
    })

    proc.stdout.on('data', (chunk) => {
      stdout += chunk.toString()
      // Stream progress lines to renderer
      mainWindow.webContents.send('video-analyze-progress', chunk.toString())
    })

    proc.stderr.on('data', (chunk) => {
      stderr += chunk.toString()
      // Progress/status messages come through stderr
      mainWindow.webContents.send('video-analyze-log', chunk.toString().trim())
    })

    proc.on('close', (code) => {
      if (code === 0 && stdout.length > 0) {
        resolve({ success: true, result: stdout })
      } else {
        // Check for common errors
        if (stderr.includes('not installed') || stderr.includes('ModuleNotFoundError')) {
          resolve({ success: false, error: 'google-genai not installed. Run: pip install google-genai', stderr })
        } else if (stderr.includes('GEMINI_API_KEY')) {
          resolve({ success: false, error: 'Add VITE_GEMINI_API_KEY to your .env file', stderr })
        } else if (stderr.includes('not found') && code !== 0 && stdout === '') {
          resolve({ success: false, error: `Python not found. Install Python 3.9+ and ensure it's in your PATH.`, stderr })
        } else {
          resolve({ success: false, error: stderr || `Process exited with code ${code}`, stderr })
        }
      }
    })

    proc.on('error', (err) => {
      if (err.code === 'ENOENT') {
        resolve({ success: false, error: 'Python not found. Install Python 3.9+ and ensure it\'s in your PATH.' })
      } else {
        resolve({ success: false, error: err.message })
      }
    })
  })
})

// ── App lifecycle ───────────────────────────────────────────────────────────

app.whenReady().then(() => {
  createWindow()
  createTray()
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow()
  else mainWindow.show()
})
