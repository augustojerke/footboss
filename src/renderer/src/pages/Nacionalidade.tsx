import BotaoAbrir from "@renderer/components/BotaoAbrir";
import BotaoCarrossel from "@renderer/components/BotaoCarrossel";
import { useState } from "react";
import "../styles/nacionalidade.css";

export function Nacionalidade() {
  // Array de URLs ou caminhos das imagens
  const slides = [
"/src/assets/times_car/Gremio_car.png",
"/src/assets/times_car/Atlético Mineiro.png",
"/src/assets/times_car/Cruzeiro.png"
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="nacionalidade-container">
      {/* Retângulo preto transparente centralizado */}
      <div className="retangulo-transparente">
        {/* Carrossel de imagens */}
        <div className="carrossel-container">
          <div className="carrossel">
            {/* Botão para slide anterior */}
            <BotaoCarrossel direction="left" onClick={handlePrev} />
            
            {/* Imagem atual */}
            <div className="carrossel-slide">
              <img
                src={slides[currentSlide]}
                alt={`Slide ${currentSlide + 1}`}
                className="carrossel-imagem"
              />
            </div>
            
            {/* Botão para próximo slide */}
            <BotaoCarrossel direction="right" onClick={handleNext} />
          </div>
        </div>

        {/* Botão centralizado na parte inferior */}
        <div className="botao-centralizado">
          <BotaoAbrir text="SELECIONAR" size="large" />
        </div>
      </div>

      {/* Imagem de fundo do logo FB */}
      <div className="logo-fb"></div>

      {/* Imagem de fundo do logo FB25 */}
      <div className="logo-fb25"></div>
    </div>
  );
}
