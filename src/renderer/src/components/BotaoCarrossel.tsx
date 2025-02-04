import { ChevronLeft, ChevronRight } from "lucide-react"; // Ícones para navegação
import { ButtonHTMLAttributes } from "react";

interface CarouselButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  direction: "left" | "right"; // Direção do botão
  onClick: () => void; // Ação ao clicar no botão
}

export default function CarouselButton({ direction, onClick, ...props }: CarouselButtonProps) {
  const icon = direction === "left" ? <ChevronLeft size={250} /> : <ChevronRight size={250} />;
  
  return (
    <button
      onClick={onClick}
      className={'text-white p-3 rounded-full hover:text-[#01532c] transition duration-300 flex items-center justify-center'}
      {...props}
    >
      {icon}
    </button>
  );
}
