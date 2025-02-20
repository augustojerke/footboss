import { ipcMain } from "electron";
import { listarTimesPorDivisao, listaTimePorId } from "./Time";

export function timeIPC() {

    ipcMain.handle("listarTimesPorDivisao", async (_, id_divisao: number) => {
        await listarTimesPorDivisao(id_divisao)
    });

    ipcMain.handle("listaTimePorId", async (_, id_time: number) => {
        await listaTimePorId(id_time)
    });

}