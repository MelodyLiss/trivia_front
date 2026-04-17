import { useState, useEffect } from 'react'
import { QuizLayout } from '../../layouts/QuizLayout.jsx'
import { QuestionFeedback } from './QuestionFeedback.jsx'

export const VerdaderoFalso = ({ 
    pregunta = "La Tierra es plana",
    respuestaCorrecta = false,
    explicacion = "La Tierra es un planeta esférico que gira sobre su eje y orbita alrededor del Sol. Esta forma esférica se debe a la gravedad que atrae la materia hacia el centro de masa, formando una esfera casi perfecta.",
    imagenExplicacion = null,
    onAnswer,
    onNext,
    questionNumber = 1,
    totalQuestions = 3,
    score = 0,
    temaTitle = "Verdadero o Falso"
}) => {
    const [seleccionada, setSeleccionada] = useState(null)
    const [mostrarResultado, setMostrarResultado] = useState(false)

    // Reset state when question changes
    useEffect(() => {
        setSeleccionada(null)
        setMostrarResultado(false)
    }, [pregunta])

    const handleSeleccion = (valor) => {
        if (mostrarResultado) return // Prevenir múltiples selecciones
        
        setSeleccionada(valor)
        setMostrarResultado(true)
        
        // Call onAnswer callback if provided
        if (onAnswer) {
            onAnswer(valor === respuestaCorrecta)
        }
    }

    const getOpcionClassName = (valor) => {
        if (!mostrarResultado) {
            return 'bg-amber-50 hover:bg-lime-200 border-gray-300 cursor-pointer hover:shadow-md'
        }

        if (valor === respuestaCorrecta) {
            return 'bg-green-100 border-green-500 text-green-800'
        }

        if (valor === seleccionada && valor !== respuestaCorrecta) {
            return 'bg-red-100 border-red-500 text-red-800'
        }

        return 'bg-gray-50 border-gray-200 text-gray-500'
    }

    return (
        <QuizLayout
            temaTitle={temaTitle}
            currentQuestion={questionNumber}
            totalQuestions={totalQuestions}
            score={score}
            onNext={onNext}
            showNextButton={mostrarResultado}
            isLastQuestion={questionNumber === totalQuestions}
        >
            <div className="p-6 pb-10 gap-6">
                <h1 className="text-2xl font-bold mb-8 text-center text-gray-800">
                    {pregunta}
                </h1>

                {/* True/False options */}
                <div className="flex justify-center gap-8 mb-8">
                    <div
                        onClick={() => handleSeleccion(true)}
                        className={`
                            px-12 py-6 rounded-xl text-xl font-bold border-2 border-dashed
                            transition-all duration-300 ease-in-out
                            ${getOpcionClassName(true)}
                            ${!mostrarResultado ? 'cursor-pointer' : 'cursor-not-allowed'}
                        `}
                    >
                        ✓ Verdadero
                    </div>
                    <div
                        onClick={() => handleSeleccion(false)}
                        className={`
                            px-12 py-6 rounded-xl text-xl font-bold border-2 border-dashed
                            transition-all duration-300 ease-in-out
                            ${getOpcionClassName(false)}
                            ${!mostrarResultado ? 'cursor-pointer' : 'cursor-not-allowed'}
                        `}
                    >
                        ✗ Falso
                    </div>
                </div>

                {/* Question feedback component */}
                <QuestionFeedback
                    isCorrect={seleccionada === respuestaCorrecta}
                    explicacion={explicacion}
                    imagenExplicacion={imagenExplicacion}
                    showFeedback={mostrarResultado}
                />
            </div>
        </QuizLayout>
    )
}
