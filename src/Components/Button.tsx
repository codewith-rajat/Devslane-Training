import { type FC, memo, type MouseEvent, type ReactNode } from "react"

type ButtonProps = {
    children: ReactNode;
    onClick?: (event:MouseEvent<HTMLButtonElement>) => void;
    className?: string
};

const Button: FC<ButtonProps> = ({ children, onClick, className }) => {
    return (
        <button
            onClick={onClick}
            className={"px-3 py-2 text-sm font-medium border shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500 mt-5 " + className}
            type="button"
        >
            {children}
        </button>
    );
};

export default memo(Button);