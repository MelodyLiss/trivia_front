import img from "../../assets/img/tema_nuevo.avif"
import { ButtonS } from "../ux/ButtonS"
import { useNavigate } from "react-router-dom"

export const ThemeCard = ({ tema, descripcion, materia, disciplina, modulo, imagen }) => {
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

    // Fondos de papel claros
    const paperColors = [
        'bg-[#fdfbf7]', 'bg-[#f4f8fe]', 'bg-[#fff5f5]', 'bg-[#f8fcf5]'
    ]
    const tapeColors = [
        'bg-pink-300/70', 'bg-blue-300/70', 'bg-yellow-300/70', 'bg-green-300/70'
    ]
    const buttonColors = [
        'bg-orange-200 hover:bg-orange-300',
        'bg-blue-200 hover:bg-blue-300',
        'bg-green-200 hover:bg-green-300',
        'bg-pink-200 hover:bg-pink-300'
    ]

    const colorIndex = temaName.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) % 4

    return (
        <div className={`relative ${paperColors[colorIndex]} p-6 rounded-r-xl shadow-[5px_5px_15px_rgba(0,0,0,0.2)] flex flex-col items-center border border-gray-300 ml-4`}>

            {/* Anillos de encuadernación en espiral */}
            <div className="absolute -left-1 top-4 bottom-4 flex flex-col justify-between py-2 pointer-events-none z-20">
                {[...Array(8)].map((_, i) => (
                    <div key={i} className="flex items-center">
                        <div className="w-4 h-1.5 bg-gray-300 rounded-[2px] -mr-1.5 border border-gray-400 shadow-sm transform -rotate-12 z-10"></div>
                        <div className="w-3 h-3 bg-[#314d3e] rounded-full border border-gray-600 shadow-inner relative z-0"></div>
                    </div>
                ))}
            </div>

            {/* Efecto de líneas de cuaderno */}
            <div className="absolute inset-0 rounded-r-xl overflow-hidden pointer-events-none">
                <div className="h-full w-full mt-10">
                    {[...Array(15)].map((_, i) => (
                        <div
                            key={i}
                            className="absolute w-full border-b border-blue-200/60"
                            style={{ top: `${(i + 1) * 2}rem` }}
                        />
                    ))}
                </div>
                {/* Línea de margen roja */}
                <div className="absolute left-8 top-0 bottom-0 w-[2px] bg-red-300/50"></div>
            </div>

            {/* Imagen con efecto de cinta washi */}
            <div className="relative mb-6 mt-4 z-10">
                <img
                    src={imagen || img}
                    alt={temaName}
                    className="w-72 h-44 object-cover border-4 border-white shadow-md transform rotate-1"
                />
                {/* Trozos de cinta washi */}
                <div className={`absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-6 ${tapeColors[colorIndex]} transform -rotate-2 shadow-sm`}></div>
            </div>

            {/* Contenido */}
            <div className="relative z-10 text-center pl-4">
                <h2 className="text-3xl font-caveat font-bold text-gray-800 mb-2">{temaName}</h2>
                <p className="text-gray-700 text-lg font-hand mb-4">{temaDescription}</p>

                <div className="flex flex-wrap justify-center gap-3 mb-6">
                    <div className="px-3 py-1 font-school text-sm bg-yellow-100 text-gray-800 transform -rotate-2 shadow-sm border border-yellow-200 cursor-default">
                        {materia}
                    </div>
                    <div className="px-3 py-1 font-school text-sm bg-blue-100 text-gray-800 transform rotate-1 shadow-sm border border-blue-200 cursor-default">
                        {disciplina}
                    </div>
                    <div className="px-3 py-1 font-school text-sm bg-pink-100 text-gray-800 transform -rotate-1 shadow-sm border border-pink-200 cursor-default">
                        {modulo}
                    </div>
                </div>

                <ButtonS
                    className={`font-school font-bold text-xl ${buttonColors[colorIndex]} text-gray-800 border border-gray-300 shadow-md transform hover:-translate-y-1 transition-transform`}
                    onClick={handleStudyClick}
                >
                    Comenzar
                </ButtonS>
            </div>
        </div>
    )
}