export const ButtonS = ({ children, className = "", onClick }) => {
    return (
        <button
            className={`
                font-semibold px-6 py-3 rounded-xl 
                transition-all duration-300 ease-in-out
                transform hover:scale-105 active:scale-95
                shadow-md hover:shadow-lg
                focus:outline-none focus:ring-2 focus:ring-offset-2
                ${className}
            `}
            onClick={onClick}
        >
            {children}
        </button>
    )
}