import { ipcMain } from "electron";
import { listarCampeonatosPorId } from "./Campeonato";

export function campeonatoIPC() {

    ipcMain.handle("listarCampeonatosPorId", async (_, id_camp: number) => {
        await listarCampeonatosPorId(id_camp)
    });

}