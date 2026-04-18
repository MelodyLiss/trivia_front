import { useState, useEffect } from "react"
import { ThemeCard } from "../elements/ThemeCard"
import { API_BASE_URL } from "../../config/api.js"

export const NewThemes = () => {
    const [themes, setThemes] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchRecentThemes = async () => {
            try {
                const response = await fetch(`${API_BASE_URL}/temas?conPreguntas=true`)
                const result = await response.json()
                if (result.status === 200 && Array.isArray(result.data)) {

                    // Tomamos los 3 primeros de la base de datos (ya vienen ordenados de forma descendente)
                    const latestThemes = result.data.slice(0, 3).map(tema => ({
                        id: tema.id,
                        name: tema.nombre,
                        description: tema.descripcion || "Explora más sobre este interesante tema estudiantil",
                        materia: tema.modulo?.disciplina?.materia?.nombre || "General",
                        disciplina: tema.modulo?.disciplina?.nombre || "General",
                        modulo: tema.modulo?.nombre || "General",
                        img: tema.img
                    }))
                    setThemes(latestThemes)
                }
            } catch (error) {
                console.error("Error al obtener últimos temas:", error)
            } finally {
                setLoading(false)
            }
        }
        fetchRecentThemes()
    }, [])

    if (loading) {
        return <div className="text-center font-hand text-2xl text-white opacity-80 mt-10">Revisando apuntes recientes...</div>
    }

    if (themes.length === 0) {
        return null; // Si no hay temas, no se renderiza la sección.
    }

    return (
        <div className="pl-4">
            <h2 className="text-5xl font-school font-bold text-white mb-8 mx-auto w-fit transform -rotate-1 drop-shadow-md">
                Últimos temas agregados
            </h2>
            <div className="grid grid-cols-3 gap-8">
                {themes.map((theme) => (
                    <ThemeCard key={theme.id}
                        tema={theme.name}
                        descripcion={theme.description}
                        materia={theme.materia}
                        disciplina={theme.disciplina}
                        modulo={theme.modulo}
                        imagen={theme.img} />
                ))}
            </div>
        </div>
    )
}