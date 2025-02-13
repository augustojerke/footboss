import { ipcMain } from "electron";
import { listarTecnicoPorId, listarTecnicos } from "./Tecnico";

export function tecnicoIPC() {

    ipcMain.handle("listarTecnicos", async () => {
        await listarTecnicos()
    });

    ipcMain.handle("listarTecnicoPorId", async (_, id: number) => {
        await listarTecnicoPorId(id)
    });

}