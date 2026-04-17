import { useState, useEffect } from 'react'
import { ButtonS } from '../ux/ButtonS.jsx'
import { QuizLayout } from '../../layouts/QuizLayout.jsx'
import { QuestionFeedback } from './QuestionFeedback.jsx'

export const PreguntasAlternativas = ({
    pregunta = "¿Cuál es la capital de Francia?",
    alternativas = ["Londres", "Berlín", "París", "Madrid"],
    respuestaCorrecta = 2,
    explicacion = "París es la capital de Francia desde el año 508, cuando Clodoveo I la estableció como capital del Reino Franco. Es conocida por la Torre Eiffel, el Louvre y ser un centro cultural importante.",
    imagenExplicacion = null,
    onAnswer,
    onNext,
    questionNumber = 1,
    totalQuestions = 3,
    score = 0,
    temaTitle = "Preguntas de Alternativa"
}) => {
    const [seleccionada, setSeleccionada] = useState(null)
    const [mostrarResultado, setMostrarResultado] = useState(false)

    // Reset state when question changes
    useEffect(() => {
        setSeleccionada(null)
        setMostrarResultado(false)
    }, [pregunta])

    const handleSeleccion = (index) => {
        if (mostrarResultado) return // Prevenir múltiples selecciones

        setSeleccionada(index)
        setMostrarResultado(true)

        // Call onAnswer callback if provided
        if (onAnswer) {
            onAnswer(esCorrecta(index))
        }
    }

    const esCorrecta = (index) => index === respuestaCorrecta
    const esSeleccionada = (index) => index === seleccionada

    const getAlternativaClassName = (index) => {
        if (!mostrarResultado) {
            return 'bg-amber-50 hover:bg-lime-200 border-gray-300 cursor-pointer'
        }

        if (esCorrecta(index)) {
            return 'bg-green-100 border-green-500 text-green-800'
        }

        if (esSeleccionada(index) && !esCorrecta(index)) {
            return 'bg-red-100 border-red-500 text-red-800'
        }

        return 'bg-gray-50 border-gray-200 text-gray-500'
    }

    const getResultMessage = () => {
        if (!mostrarResultado) return null

        if (esCorrecta(seleccionada)) {
            return {
                text: '¡Correcto!',
                className: 'bg-green-600 text-white'
            }
        } else {
            return {
                text: 'Incorrecto',
                className: 'bg-red-600 text-white'
            }
        }
    }

    const resultMessage = getResultMessage()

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
                <h1 className="text-2xl font-bold mb-4 text-center text-gray-800">
                    {pregunta}
                </h1>

                {/* Alternatives grid */}
                <div className="grid grid-cols-2 gap-4 w-full max-w-2xl mx-auto">
                    {alternativas.map((alternativa, index) => (
                        <div
                            key={index}
                            onClick={() => handleSeleccion(index)}
                            className={`
                                p-4 rounded-lg text-lg font-medium border-2 border-dashed
                                transition-all duration-300 ease-in-out
                                ${getAlternativaClassName(index)}
                                ${!mostrarResultado ? 'cursor-pointer hover:shadow-md' : 'cursor-not-allowed'}
                            `}
                        >
                            {alternativa}
                        </div>
                    ))}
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
