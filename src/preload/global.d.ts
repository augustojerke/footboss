import { Campeonato, Estatistica, Jogador, Tecnico, Time } from "@prisma/client";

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

               //Jogador
               listarJogadoresPorTimeId: (id_time: number) => Promise<Jogador[]>
               listarJogadorPorId: (id_jogador: number) => Promise<Jogador>

               //Time
               listaTimePorId: (id_time: number) => Promise<Time>
               listarTimesPorDivisao: (id_divisao: number) => Promise<Time[]>

               //Campeonato
               listarCampeonatosPorId: (id_camp: number) => Promise<Campeonato>

               //Estatistica
               alterarEstatisticaPorIdJogador: (id_jogador: number, estatistica: Estatistica) => Promise<void>
          };
     }
}
