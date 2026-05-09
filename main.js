const { app, BrowserWindow } = require('electron')
const path = require('path')

function createWindow() {
    const win = new BrowserWindow({
        width: 350,
        height: 500,
        titleBarStyle: 'hidden',
        resizable: false,
    })

    win.loadFile('index.html')
    win.webContents.on('did-finish-load', () => {
         win.webContents.setZoomFactor(0.8)
    })
}

app.whenReady().then(() => {
    createWindow()
})