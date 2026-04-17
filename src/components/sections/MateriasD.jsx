
import { ButtonS } from "../ux/ButtonS"
import { useNavigate } from "react-router-dom"

export const MateriasD = () => {
    const navigate = useNavigate()

    const materias = [
        "Matemáticas",
        "Ciencias",
        "Historia",
        "Geografía",
        "Literatura",
        "Arte",
        "Inglés"
    ]

    const handleMateriaClick = (materia) => {
        navigate(`/materia/${encodeURIComponent(materia)}`)
    }

    return (
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/50">
            <div className="text-center mb-8">
                <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                    Estudia por materias
                </h2>
                <p className="text-gray-600 text-lg">
                    Elige tu área de interés y comienza a explorar
                </p>
            </div>

            <div className="flex flex-wrap gap-4 justify-center">
                {materias.map((materia, index) => (
                    <ButtonS
                        key={index}
                        children={materia}
                        className={`bg-gradient-to-r hover:shadow-lg text-white font-medium ${index === 0 ? 'from-blue-400 to-blue-500 hover:from-blue-500 hover:to-blue-600' :
                                index === 1 ? 'from-green-400 to-green-500 hover:from-green-500 hover:to-green-600' :
                                    index === 2 ? 'from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600' :
                                        index === 3 ? 'from-red-400 to-red-500 hover:from-red-500 hover:to-red-600' :
                                            index === 4 ? 'from-purple-400 to-purple-500 hover:from-purple-500 hover:to-purple-600' :
                                                index === 5 ? 'from-pink-400 to-pink-500 hover:from-pink-500 hover:to-pink-600' :
                                                    'from-indigo-400 to-indigo-500 hover:from-indigo-500 hover:to-indigo-600'
                            }`}
                        onClick={() => handleMateriaClick(materia)}
                    />
                ))}
            </div>
        </div>
    )
}
