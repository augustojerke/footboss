import { useEffect, useState } from "react";
import { LogoFb25 } from "../components/LogoFb25";
import "../styles/loadingIniciar.css";

export function LoadingIniciar() {

    const [progresso, setProgresso] = useState(0);

    useEffect(() => {
        window.electron.atualizarDados();
        window.electron.onAtualizarDados((valor) => {
            setProgresso(valor);
        });
    }, [])

    return (
        <div className="iniciar-container">
            <LogoFb25 />
            <div>
                <progress value={progresso} max={100}></progress>
                <span>{progresso}%</span>
            </div>
        </div>
    );
}
