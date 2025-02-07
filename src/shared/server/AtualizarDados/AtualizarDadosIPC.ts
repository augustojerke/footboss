import { ipcMain } from "electron";
import { atualizarDados } from "./AtualizarDados";

export function atualizarDadosIPC() {
     ipcMain.handle("atualizar-dados", async (event) => {
          try {
               await atualizarDados(event);
          } catch (error) {
               console.error("Erro ao atualizar dados:", error);
               throw error;
          }
     });
}