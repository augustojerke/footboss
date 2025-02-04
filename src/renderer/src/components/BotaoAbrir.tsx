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
    ? "px-6 py-3 text-xl" 
    : "px-5 py-2.5 text-lg"; 

  return (
    <button
      className={`bg-black text-white rounded-2xl font-extrabold ${sizeClass} hover:bg-[#01532c] font-black transition duration-400 text-3xl`}
      {...props}
    >
      {text}
    </button>
  );
}
