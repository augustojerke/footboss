import { Estatistica } from '@prisma/client';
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
  listarTecnicoPorId: (id: number) => ipcRenderer.invoke("listarTecnicoPorId", id),

  //Jogador
  listarJogadoresPorTimeId: (id_time: number) => ipcRenderer.invoke("listarJogadoresPorTimeId", id_time),
  listarJogadorPorId: (id_jogador: number) => ipcRenderer.invoke("listarJogadorPorId", id_jogador),

  //Time
  listaTimePorId: (id_time: number) => ipcRenderer.invoke("listaTimePorId", id_time),
  listarTimesPorDivisao: (id_divisao: number) => ipcRenderer.invoke("listarTimesPorDivisao", id_divisao),

  //Campeonato
  listarCampeonatosPorId: (id_camp: number) => ipcRenderer.invoke("listarCampeonatosPorId", id_camp),

  //Estatistica
  alterarEstatisticaPorIdJogador: (id_jogador: number, estatistica: Estatistica) => ipcRenderer.invoke("alterarEstatisticaPorIdJogador", id_jogador, estatistica)
});