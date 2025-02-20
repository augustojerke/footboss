import { Estatistica } from "@prisma/client";
import { ipcMain } from "electron";
import { alterarEstatisticaPorIdJogador } from "./Estatistica";

export function estatisticaIPC() {

    ipcMain.handle("alterarEstatisticaPorIdJogador", async (_, id_jogador: number, estatistica: Estatistica) => {
        await alterarEstatisticaPorIdJogador(id_jogador, estatistica)
    });

}