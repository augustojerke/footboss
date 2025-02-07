import { musicas } from "@renderer/assets/nacionalidadesAssests";
import BotaoMenu from "@renderer/components/BotaoMenu";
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
            <div className="retangulo-inicio">
                <BotaoMenu text="INICIAR" width="110%" height="110%" top="52%" left="50%" 
                    onClick={() => {
                        navigate("/Iniciar"); // Navegar para a próxima página
                    }}/>
            </div>
            <div className="retangulo-carregar">
                <BotaoMenu text="CARREGAR" width="110%" height="100%" top="55%" left="50%" />
            </div>

            <div className="retangulo-1">
                <BotaoMenu text="1" width="110%" height="102%" top="47%" left="59%" />
            </div>
            <div className="retangulo-2">
                <BotaoMenu text="2" width="110%" height="102%" top="51%" left="59%" />
            </div>
            <div className="retangulo-3">
                <BotaoMenu text="3" width="110%" height="102%" top="55.5%" left="59%" />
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