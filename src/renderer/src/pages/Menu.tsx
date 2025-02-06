import { musicas } from "@renderer/assets/nacionalidadesAssests";
import { useEffect, useRef, useState } from "react";
import { FaPause, FaPlay, FaStepBackward, FaStepForward } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "../styles/menu.css";

export function Menu() {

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

    return (
        <div className="menu-container">
            <div className="retangulo-inicio"></div>
            <div className="retangulo-carregar"></div>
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