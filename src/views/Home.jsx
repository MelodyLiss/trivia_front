import { NewThemes } from "../components/sections/NewThemes"
import { MateriasD } from "../components/sections/MateriasD"

export const Home = () => {
    return (
        <div className="flex flex-col gap-12 justify-center items-center py-8">

            {/* Welcome message */}
            <div className="text-center">
                <div className="inline-block bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50">
                    <h2 className="text-3xl font-bold text-gray-800 mb-2">
                        ¡Bienvenido a tu aventura de aprendizaje!
                    </h2>
                    <p className="text-gray-600 text-lg">
                        Explora diferentes materias y pon a prueba tus conocimientos
                    </p>
                </div>
            </div>

            {/* materias */}
            <div className="w-full">
                <MateriasD />
            </div>

            {/* ultimos temas agregados */}
            <div className="w-full">
                <NewThemes />
            </div>

        </div>
    )
}
