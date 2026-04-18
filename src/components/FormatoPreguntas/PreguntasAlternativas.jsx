import { useState, useEffect } from 'react'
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
            return 'bg-white hover:bg-indigo-50 border-slate-200 cursor-pointer shadow-sm hover:shadow hover:border-indigo-300 transform transition-transform hover:-translate-y-1'
        }

        if (esCorrecta(index)) {
            return 'bg-emerald-50 border-emerald-500 text-emerald-800 font-bold shadow-md ring-2 ring-emerald-200'
        }

        if (esSeleccionada(index) && !esCorrecta(index)) {
            return 'bg-rose-50 border-rose-500 text-rose-800 font-bold shadow-inner opacity-80'
        }

        return 'bg-slate-50 border-slate-200 text-slate-400 opacity-50 cursor-not-allowed'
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
            <div className="p-5 pb-6">
                <h1 className="text-xl font-bold mb-5 text-center text-slate-800 leading-relaxed">
                    {pregunta}
                </h1>

                {/* Alternatives grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 w-full max-w-2xl mx-auto">
                    {alternativas.map((alternativa, index) => (
                        <div
                            key={index}
                            onClick={() => handleSeleccion(index)}
                            className={`
                                p-3.5 rounded-xl text-base border-2 
                                transition-all duration-300 ease-in-out flex items-center justify-center text-center
                                ${getAlternativaClassName(index)}
                                ${mostrarResultado ? 'cursor-not-allowed' : ''}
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
