import BotaoAbrir from "@renderer/components/BotaoAbrir";

export function Nacionalidade() {
  return (
    <div
      style={{
        backgroundImage: "url('../src/assets/times/EstadioFundo.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        height: "100vh",
        width: "100%",
      }}
    >
      {/* Imagem de fundo do logo FB */}
      <div
        style={{
          position: "absolute",
          backgroundImage: "url('../src/assets/times/FB.png')",
          backgroundSize: "contain",
          top: "-65px",
          backgroundRepeat: "no-repeat",
          height: "320px", // Altura do ícone
          width: "320px",  // Largura do ícone
        }}
      ></div>

      {/* Retângulo preto transparente centralizado */}
      <div
        style={{
          position: "absolute",
          top: "50%", // Centraliza verticalmente
          left: "50%", // Centraliza horizontalmente
          width: "80%",
          height: "70%",
          backgroundColor: "rgba(0, 0, 0, 0.5)", // 70% de transparência
          transform: "translate(-50%, -50%)", // Ajuste para garantir o verdadeiro centro
        }}
      ></div>

      {/* Botão centralizado na parte inferior */}
      <div
        style={{
          position: "absolute",
          bottom: "125px", // Ajuste a distância do fundo
          left: "50%",
          transform: "translateX(-50%)", // Centraliza horizontalmente
        }}
      >
        <BotaoAbrir text="SELECIONAR" size="large" />
      </div>
    </div>
  );
}
