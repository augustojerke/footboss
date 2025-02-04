import { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  text: string; // O texto a ser exibido no botão
  size?: "small" | "medium" | "large"; // Tamanhos opcionais
}

export default function BotaoAbrir({ text, size = "small", ...props }: ButtonProps) {
  const sizeClass =
  size === "small"
    ? "px-4 py-2 text-base" 
    : size === "large"
    ? "px-10 py-3 text-2xl" 
    : "px-10 py-3 text-2xl"; 

  return (
    <button
      className={`bg-black text-white rounded-2xl font-extrabold ${sizeClass} hover:bg-[#01532c] transition duration-400 text-2xl`}
      {...props}
    >
      {text}
    </button>
  );
}
