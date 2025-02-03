import { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {

}

export default function InputText(props: ButtonProps) {
    return (
        <button className="bg-teal-100" {...props} />
    );
}