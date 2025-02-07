import { musicas, slidesSelecoes, slidesTimes } from "@renderer/assets/nacionalidadesAssests";
import BotaoAbrir from "@renderer/components/BotaoAbrir";
import BotaoCarrossel from "@renderer/components/BotaoCarrossel";
import { useEffect, useRef, useState } from "react";
import { FaPause, FaPlay, FaStepBackward, FaStepForward } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "../styles/nacionalidade.css";

export function Nacionalidade() {
  const slides1 = slidesSelecoes;
  const slides2 = slidesTimes;

  const [musicaAtual, setMusicaAtual] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const audioRef = useRef<HTMLAudioElement>(null);
  const buttonSoundRef = useRef<HTMLAudioElement>(null);

  const navigate = useNavigate();

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.src = musicas[musicaAtual].src;
      if (isPlaying) {
        audioRef.current.play().catch((error) => console.error("Erro ao tentar tocar a música:", error));
      }
    }
  }, [musicaAtual, isPlaying]);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch((error) => console.error("Erro ao tentar tocar a música:", error));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const nextMusic = () => {
    setMusicaAtual((prev) => (prev + 1) % musicas.length);
    setIsPlaying(true);
  };

  const prevMusic = () => {
    setMusicaAtual((prev) => (prev - 1 + musicas.length) % musicas.length);
    setIsPlaying(true);
  };

  const playButtonSound = () => {
    if (buttonSoundRef.current) {
      buttonSoundRef.current.currentTime = 0;
      buttonSoundRef.current.play().catch((error) => console.error("Erro ao tocar som do botão:", error));
    }
  };

  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentCarousel, setCurrentCarousel] = useState(1);

  const handleNext = () => {
    playButtonSound();
    const slides = currentCarousel === 1 ? slides1 : slides2;
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const handlePrev = () => {
    playButtonSound();
    const slides = currentCarousel === 1 ? slides1 : slides2;
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleSelect = () => {
    playButtonSound();
    if (currentSlide === 0) {
      setCurrentCarousel(2);
      setCurrentSlide(0);
    }
  };

  const handleBack = () => {
    playButtonSound();
    if (currentCarousel === 2) {
      setCurrentCarousel(1);
      setCurrentSlide(0);
    }
  };

  const slides = currentCarousel === 1 ? slides1 : slides2;

  return (
    <div className="nacionalidade-container">
      <div className="retangulo-transparente">
        <h1>{currentCarousel === 1 ? "ESCOLHA O PAÍS DO SEU CLUBE FAVORITO" : "TIMES DO BRASIL"}</h1>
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

        <div className="botao-avancar">
          {currentCarousel === 1 ? (
            <BotaoAbrir text="ESCOLHER" size="large" onClick={handleSelect} />
          ) : (
            <BotaoAbrir
              text="ESCOLHER"
              size="large"
              onClick={() => {
                navigate("/menu"); // Navegar para a próxima página
              }}
            />
          )}
        </div>

        <div className="botao-retornar">
          {currentCarousel === 2 ? (
            <BotaoAbrir text="RETORNAR" size="large" onClick={handleBack} />
          ) : (
            <BotaoAbrir text="RETORNAR" size="large" />
          )}
        </div>
      </div>

      <div className="logo-fb"></div>
      <div className="logo-fb25"></div>

      {/* Player de Música */}
      <div className="player-musica">
        <div className="player-text">
          <p>{musicas[musicaAtual].nome}</p>
        </div>
        <div className="player-buttons">
          <button onClick={prevMusic}>
            <FaStepBackward size={24} color="white" />
          </button>
          <button onClick={toggleMusic}>
            {isPlaying ? (
              <FaPause size={24} color="white" />
            ) : (
              <FaPlay size={24} color="white" />
            )}
          </button>
          <button onClick={nextMusic}>
            <FaStepForward size={24} color="white" />
          </button>
        </div>
      </div>

      {/* Áudio da Música */}
      <audio ref={audioRef}>
        <source src={musicas[musicaAtual].src} type="audio/mp3" />
      </audio>

      {/* Som do botão Carrossel*/}
      <audio ref={buttonSoundRef}>
        <source src="/src/assets/Msc/botaoCar.mp3" type="audio/mp3" />
      </audio>
    </div>
  );
}
