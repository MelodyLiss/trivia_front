import img from "../../assets/img/tema_nuevo.avif"
import { ButtonS } from "../ux/ButtonS"
import { useNavigate } from "react-router-dom"

export const ThemeCard = ({ tema, descripcion, materia, disciplina, modulo }) => {
    const navigate = useNavigate()
    const temaName = tema || "Tema nuevo"
    const temaDescription = descripcion || "Descripción del tema"

    const handleStudyClick = () => {
        navigate('/seleccionar-preguntas', {
            state: {
                tema: temaName,
                materia: materia,
                disciplina: disciplina,
                modulo: modulo
            }
        })
    }

    // Define pastel colors for variety
    const pastelColors = [
        'bg-orange-100', 'bg-green-100', 'bg-sky-100', 'bg-yellow-100'
    ]
    const pastelButtonColors = [
        'bg-orange-300 hover:bg-orange-400',
        'bg-green-300 hover:bg-green-400',
        'bg-sky-300 hover:bg-sky-400',
        'bg-yellow-300 hover:bg-yellow-400'
    ]
    const pastelStudyButton = [
        'bg-orange-400 hover:bg-orange-500',
        'bg-green-400 hover:bg-green-500',
        'bg-sky-400 hover:bg-sky-500',
        'bg-yellow-400 hover:bg-yellow-500'
    ]

    // Select color based on theme name hash for consistency
    const colorIndex = temaName.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) % 4

    return (
        <div className={`relative ${pastelColors[colorIndex]} p-6 rounded-lg shadow-lg flex flex-col items-center border-2 border-gray-300`}>
            {/* Binder holes */}
            <div className="absolute left-4 top-0 bottom-0 flex flex-col justify-between py-6 pointer-events-none">
                {[...Array(6)].map((_, i) => (
                    <div
                        key={i}
                        className="w-4 h-4 bg-white rounded-full border-2 border-gray-400 shadow-inner"
                    />
                ))}
            </div>

            {/* Notebook lines effect */}
            <div className="absolute inset-0 rounded-lg overflow-hidden pointer-events-none">
                <div className="h-full w-full">
                    {[...Array(20)].map((_, i) => (
                        <div
                            key={i}
                            className="absolute w-full border-b border-blue-200 opacity-30"
                            style={{ top: `${(i + 1) * 12.5}%` }}
                        />
                    ))}
                </div>
                {/* Left margin line (adjusted for binder holes) */}
                <div className="absolute left-12 top-0 bottom-0 w-0.5 bg-red-300 opacity-40"></div>
            </div>

            {/* Image with washi tape effect */}
            <div className="relative mb-4">
                <img
                    src={img}
                    alt="Tema nuevo"
                    className="w-72 h-44 object-cover rounded-lg shadow-md"
                />
                {/* Washi tape pieces */}
                <div className="absolute -top-2 -left-2 w-16 h-8 bg-pink-200 opacity-80 transform -rotate-12 shadow-sm"></div>
                <div className="absolute -top-1 -right-3 w-12 h-6 bg-blue-200 opacity-80 transform rotate-6 shadow-sm"></div>
                <div className="absolute -bottom-2 left-4 w-14 h-7 bg-yellow-200 opacity-80 transform rotate-3 shadow-sm"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 text-center">
                <h2 className="text-xl font-bold text-gray-800 mb-2">{temaName}</h2>
                <p className="text-gray-700 text-sm mb-4">{temaDescription}</p>

                <div className="flex flex-wrap justify-center gap-2 mb-4">
                    <div className={`px-4 py-2 rounded-lg ${pastelButtonColors[colorIndex]} text-gray-800 font-medium opacity-75 cursor-default`}>
                        {materia}
                    </div>
                    <div className={`px-4 py-2 rounded-lg ${pastelButtonColors[colorIndex]} text-gray-800 font-medium opacity-75 cursor-default`}>
                        {disciplina}
                    </div>
                    <div className={`px-4 py-2 rounded-lg ${pastelButtonColors[colorIndex]} text-gray-800 font-medium opacity-75 cursor-default`}>
                        {modulo}
                    </div>
                </div>

                <ButtonS
                    className={`font-bold text-lg ${pastelStudyButton[colorIndex]} text-white shadow-md`}
                    onClick={handleStudyClick}
                >
                    Estudiar
                </ButtonS>
            </div>
        </div>
    )
}