import { CompletarOracion } from "../components/FormatoPreguntas/CompletarOracion"
import { PreguntasAlternativa } from "../components/FormatoPreguntas/PreguntasAlternativa"


export const Pruebas = () => {
    return (
        <div className="flex gap-3 flex-col items-center">
            <h2 className="text-center  p-4  " >Ejemplos de preguntas</h2>

            <PreguntasAlternativa />
            <CompletarOracion />

        </div>
    )
}