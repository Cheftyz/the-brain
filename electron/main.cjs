const { app, BrowserWindow, Tray, Menu, nativeImage } = require('electron')
const path = require('path')

let mainWindow
let tray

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
