import BotaoAbrir from "@renderer/components/BotaoAbrir";
import BotaoCarrossel from "@renderer/components/BotaoCarrossel";
import { useEffect, useRef, useState } from "react";
import "../styles/nacionalidade.css";

export function Nacionalidade() {
  const slides = [
    "/src/assets/times_car/AtleticoMineiro.png",
    "/src/assets/times_car/Gremio.png",
    "/src/assets/times_car/Inter.png",
    "/src/assets/times_car/Palmeiras.png",
    "/src/assets/times_car/Santos.png",
    "/src/assets/times_car/SaoPaulo.png"
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null); // referência do áudio
  const autoPlayButtonRef = useRef<HTMLButtonElement>(null); // referência do botão invisível

  // Função para simular um clique no botão invisível
  useEffect(() => {
    // Garante que a música seja tocada assim que o componente for montado
    if (audioRef.current) {
      audioRef.current.play().catch((error) => {
        console.error("Erro ao tentar tocar a música:", error);
      });
    }
    
    // Simula um clique no botão invisível para garantir que o áudio toque
    if (autoPlayButtonRef.current) {
      autoPlayButtonRef.current.click();
    }
  }, []); // O array vazio faz com que o efeito execute apenas uma vez, na montagem

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="nacionalidade-container">
      <div className="retangulo-transparente">
        <h1>ESCOLHA SEU CLUBE DO CORAÇÃO</h1>
        <div className="carrossel-container">
          <div className="carrossel">
            <BotaoCarrossel direction="left" onClick={handlePrev} />
            <div className="carrossel-slide">
              <img
                src={slides[currentSlide]}
                alt={`Slide ${currentSlide + 1}`}
                className="carrossel-imagem"
              />
            </div>
            <BotaoCarrossel direction="right" onClick={handleNext} />
          </div>
        </div>

        <div className="botao-centralizado">
          <BotaoAbrir text="ESCOLHER" size="large" />
        </div>
      </div>

      <div className="logo-fb"></div>
      <div className="logo-fb25"></div>

      {/* Música de fundo */}
      <audio ref={audioRef} loop>
        <source src="/src/assets/Msc/Glass Animals - Heat Waves.mp3" type="audio/mp3" />
        Seu navegador não suporta a tag de áudio.
      </audio>

      {/* Botão invisível para contornar o autoplay no Electron */}
      <button ref={autoPlayButtonRef} style={{ display: "none" }} />
    </div>
  );
}
