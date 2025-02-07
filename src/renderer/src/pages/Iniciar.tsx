import { musicas } from "@renderer/assets/nacionalidadesAssests";
import { useEffect, useRef, useState } from "react";
import { FaPause, FaPlay, FaStepBackward, FaStepForward } from "react-icons/fa";
import "../styles/iniciar.css";

export function Iniciar() {
  const [musicaAtual, setMusicaAtual] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const audioRef = useRef<HTMLAudioElement>(null);
  const buttonSoundRef = useRef<HTMLAudioElement>(null);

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
  
  return (
    <div className="iniciar-container">
      <div className="retangulo-escuro">
        <div className="retangulo-verde"></div>
        <div className="retangulo-verdeInfo"></div>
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
    </div>
  );
}
