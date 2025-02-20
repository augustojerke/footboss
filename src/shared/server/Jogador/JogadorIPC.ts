import { ipcMain } from "electron";
import { listarJogadoresPorTimeId, listarJogadorPorId } from "./Jogador";

export function jogadorIPC() {

    ipcMain.handle("listarJogadorPorId", async (_, id_time: number) => {
        await listarJogadorPorId(id_time)
    });

    ipcMain.handle("listarJogadoresPorTimeId", async (_, id_jogador: number) => {
        await listarJogadoresPorTimeId(id_jogador)
    });

}