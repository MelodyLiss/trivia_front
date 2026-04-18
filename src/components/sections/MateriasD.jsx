import { useState, useEffect } from "react"
import { ButtonS } from "../ux/ButtonS"
import { useNavigate } from "react-router-dom"
import { API_BASE_URL } from "../../config/api.js"

export const MateriasD = () => {
    const navigate = useNavigate()
    const [materias, setMaterias] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchMaterias = async () => {
            try {
                const response = await fetch(`${API_BASE_URL}/materias`)
                const result = await response.json()
                if (result.status === 200 && Array.isArray(result.data)) {
                    setMaterias(result.data) // Guardamos el objeto completo { nombre, color, etc }
                }
            } catch (error) {
                console.error("Error al obtener las materias del servidor:", error)
            } finally {
                setLoading(false)
            }
        }
        fetchMaterias()
    }, [])

    const handleMateriaClick = (materiaNombre) => {
        navigate(`/materia/${encodeURIComponent(materiaNombre)}`)
    }

    const pastelColors = [
        "bg-yellow-200 text-gray-800 hover:bg-yellow-300",
        "bg-green-200 text-gray-800 hover:bg-green-300",
        "bg-pink-200 text-gray-800 hover:bg-pink-300",
        "bg-blue-200 text-gray-800 hover:bg-blue-300",
        "bg-orange-200 text-gray-800 hover:bg-orange-300",
        "bg-teal-200 text-gray-800 hover:bg-teal-300",
        "bg-red-200 text-gray-800 hover:bg-red-300"
    ]

    return (
        <div className="bg-[#f4f1ea] rounded-xl p-8 shadow-[10px_10px_15px_rgba(0,0,0,0.3)] border-2 border-[#d0c8b0] relative transform -rotate-1">
            {/* Tape effect on top */}
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-24 h-8 bg-gray-200 opacity-60 rotate-2 shadow-sm"></div>

            <div className="text-center mb-8">
                <h2 className="text-5xl font-caveat font-bold text-gray-800 mb-2">
                    Materias disponibles
                </h2>
                {/* <p className="text-gray-600 text-xl font-hand">
                    Elige tu área de interés y comienza a explorar
                </p> */}
            </div>

            <div className="flex flex-wrap gap-4 justify-center min-h-[60px] items-center">
                {loading ? (
                    <p className="text-gray-600 font-hand text-2xl font-bold italic animate-pulse">Cargando materias desde la base de datos...</p>
                ) : materias.length > 0 ? (
                    materias.map((materia, index) => {
                        const btnColorInfo = materia.color ? materia.color : pastelColors[index % pastelColors.length];
                        return (
                            <ButtonS
                                key={materia.id || index}
                                children={materia.nombre}
                                className={`font-school text-xl shadow-md transform rotate-${index % 2 === 0 ? '2' : '-1'} ${btnColorInfo} transition-transform hover:scale-105`}
                                onClick={() => handleMateriaClick(materia.nombre)}
                            />
                        )
                    })
                ) : (
                    <p className="text-gray-600 font-hand text-2xl font-bold italic">No hay materias disponibles</p>
                )}
            </div>
        </div>
    )
}
