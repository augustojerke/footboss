import { Tecnico } from "@prisma/client";

export { };

declare global {
     interface Window {
          electron: {
               //Atualizar Dados
               atualizarDados: () => Promise<void>
               onAtualizarDados: (callback: (valor: number) => void) => void

               //Tecnico
               listarTecnico: () => Promise<Tecnico[]>
               listarTecnicoPorId: (id: number) => Promise<Tecnico>
          };
     }
}
