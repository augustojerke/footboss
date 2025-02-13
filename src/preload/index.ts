import { contextBridge, ipcRenderer } from 'electron';

if (!process.contextIsolated) {
  throw new Error('contextIsolation must be enabled in the BrowserWindow')
}

contextBridge.exposeInMainWorld('electron', {
  //Atualizar Dados
  atualizarDados: () => ipcRenderer.invoke('atualizar-dados'),
  onAtualizarDados: (callback) => ipcRenderer.on("onAtualizarDados", (_, valor) => callback(valor)),

  //Tecnico
  listarTecnicos: () => ipcRenderer.invoke("listarTecnicos"),
  listarTecnicoPorId: (id: number) => ipcRenderer.invoke("listarTecnicoPorId", id)
});