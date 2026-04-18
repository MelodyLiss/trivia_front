import { NewThemes } from "../components/sections/NewThemes"
import { MateriasD } from "../components/sections/MateriasD"

export const Home = () => {
    return (
        <div className="flex flex-col gap-16 justify-center items-center py-10 px-4 max-w-6xl mx-auto">

            {/* Materias */}
            <div className="w-full">
                <MateriasD />
            </div>

            {/* Últimos temas agregados */}
            <div className="w-full mt-4">
                <NewThemes />
            </div>

        </div>
    )
}
