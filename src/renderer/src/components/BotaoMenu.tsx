import { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  text: string;
  width?: string;
  height?: string;
  top?: string;
  left?: string;
}

export default function BotaoAbrir({
  text,
  width = "110%",
  height = "90%",
  top = "45%",
  left = "46%",
  ...props
}: ButtonProps) {
  return (
    <button
      className={`bg-black text-white border-4 border-transparent hover:border-white hover:bg-cyan-500 transition duration-100 pt-5 relative text-4xl font-semibold`}
      style={{
        width,
        height,
        top,
        left,
        transform: "translate(-50%, -50%)",
        textAlign: "left", 
      }}
      {...props}
    >
      <span
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          paddingLeft: "30px", // Ajusta o espaçamento do texto à esquerda
          paddingTop: "10px",   // Ajusta o espaçamento do texto ao topo
        }}
      >
        {text}
      </span>
    </button>
  );
}


