import { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  text: string;
  width?: string;
  height?: string;
  top?: string;
  left?: string;
}

export default function BotaoAbrir({ text, width = "110%", height = "90%", top = "45%", left = "46%", ...props }: ButtonProps) {
  return (
    <button
      className={`bg-black text-white absolute transform -translate-x-1/2 -translate-y-1/2 border-2 border-transparent hover:border-white hover:bg-cyan-500 transition duration-300 text-left pl-4`}
      style={{ width, height, top, left }}
      {...props}
    >
      {text}
    </button>
  );
}
