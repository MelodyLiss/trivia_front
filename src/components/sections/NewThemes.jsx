

import { ThemeCard } from "../elements/ThemeCard"

export const NewThemes = () => {

    const themes = [
        { id: 1, name: "La celula", description: "Conoce los diferentes tipos de células y sus funciones", materia: "Ciencias", disciplina: "Biología", modulo: "Biología celular" },
        { id: 2, name: "La Revolución Francesa", description: "Aprende sobre los eventos y personajes clave de la Revolución Francesa", materia: "Historia", disciplina: "Historia", modulo: "Historia moderna" },
        { id: 3, name: "Las leyes de Newton", description: "Descubre las leyes del movimiento y la gravedad", materia: "Ciencia", disciplina: "Física", modulo: "Movimiento" },
    ]

    return (
        <div>
            <h2 className="text-4xl font-bold mb-4 mx-auto w-fit">Ultimos temas agregados</h2>
            <div className="grid grid-cols-3 gap-4">

                {themes.map((theme) => (

                    <ThemeCard key={theme.id}
                        tema={theme.name}
                        descripcion={theme.description}
                        materia={theme.materia}
                        disciplina={theme.disciplina}
                        modulo={theme.modulo} />
                ))}
            </div>
        </div>
    )
}       