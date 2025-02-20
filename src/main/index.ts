import { electronApp, is, optimizer } from '@electron-toolkit/utils';
import { atualizarDadosIPC } from '@shared/server/AtualizarDados/AtualizarDadosIPC';
import { campeonatoIPC } from '@shared/server/Campeonato/CampeonatoIPC';
import { estatisticaIPC } from '@shared/server/Estatistica/EstatisticaIPC';
import { jogadorIPC } from '@shared/server/Jogador/JogadorIPC';
import { tecnicoIPC } from '@shared/server/Tecnico/TecnicoIPC';
import { timeIPC } from '@shared/server/Time/TimeIPC';
import { app, BrowserWindow, shell } from 'electron';
import { join } from 'path';
import icon from '../../resources/icon.png?asset';

function createWindow(): void {
  const mainWindow = new BrowserWindow({
    show: false,
    autoHideMenuBar: true,
    fullscreenable: true,
    ...(process.platform === 'linux' ? { icon } : {}),
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      sandbox: true,
      contextIsolation: true
    }
  });

  mainWindow.setBounds({
    x: 0,
    y: 0,
    width: require('electron').screen.getPrimaryDisplay().bounds.width,
    height: require('electron').screen.getPrimaryDisplay().bounds.height
  });

  mainWindow.on('ready-to-show', () => {
    mainWindow.show();
  });

  mainWindow.webContents.setWindowOpenHandler((details) => {
    shell.openExternal(details.url);
    return { action: 'deny' };
  });

  if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
    mainWindow.loadURL(process.env['ELECTRON_RENDERER_URL']);
  } else {
    mainWindow.loadFile(join(__dirname, '../renderer/index.html'));
  }
}

app.whenReady().then(() => {
  electronApp.setAppUserModelId('com.electron')

  app.on('browser-window-created', (_, window) => {
    optimizer.watchWindowShortcuts(window)
  })

  atualizarDadosIPC();
  tecnicoIPC();
  jogadorIPC();
  timeIPC();
  campeonatoIPC();
  estatisticaIPC();

  createWindow();

  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})
