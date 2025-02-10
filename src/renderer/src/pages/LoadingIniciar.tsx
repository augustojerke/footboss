import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { LogoFb25 } from "../components/LogoFb25";
import "../styles/loadingIniciar.css";

export function LoadingIniciar() {
    const [progresso, setProgresso] = useState(0);
    const [mensagem, setMensagem] = useState("Iniciando...");

    const navigate = useNavigate();

    const mensagensCarregamento = [
        "Buscando dados de jogadores...",
        "Atualizando times...",
        "Ajustando jogadores desconhecidos...",
        "Finalizando ajustes..."
    ];

    useEffect(() => {
        window.electron.atualizarDados();
        window.electron.onAtualizarDados((valor) => {
            setProgresso(valor);
            const index = Math.floor((valor / 100) * mensagensCarregamento.length);
            setMensagem(mensagensCarregamento[Math.min(index, mensagensCarregamento.length - 1)]);
        });
    }, []);

    useEffect(() => {
        if (progresso === 100) {
            navigate("/Iniciar");
        }
    }, [progresso]);

    return (
        <div className="iniciar-container">
            <LogoFb25 />
            <div className="progress-container">
                <div className="ball-container">
                    <img src="/src/assets/times/LogoBola.png" alt="Bola girando" className="rotating-ball" />
                </div>
                <div className="progress-wrapper">
                    <progress value={progresso} max={100}></progress>
                    <span className="progress-text">{progresso}%</span>
                </div>
                <p className="loading-message">{mensagem}</p>
            </div>
        </div>
    );
}
