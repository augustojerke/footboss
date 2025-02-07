export { };

declare global {
     interface Window {
          electron: {
               //Atualizar Dados
               atualizarDados: () => Promise<void>
               onAtualizarDados: (callback: (valor: number) => void) => void;
          };
     }
}
