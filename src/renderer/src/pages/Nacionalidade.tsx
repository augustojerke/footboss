import BotaoAbrir from "@renderer/components/BotaoAbrir";
import "../styles/nacionalidade.css";

export function Nacionalidade() {
  return (
    <div className="nacionalidade-container">
      {/* Retângulo preto transparente centralizado */}
      <div className="retangulo-transparente">         
          {/* Botão centralizado na parte inferior */}
          <div className="botao-centralizado"><BotaoAbrir text="SELECIONAR" size="large" /></div>
      </div>

      {/* Imagem de fundo do logo FB */}
      <div className="logo-fb"></div>

      {/* Imagem de fundo do logo FB25 */}
      <div className="logo-fb25"></div>
    </div>
  );
}
