import { useState, useEffect } from 'react'
import { QuizLayout } from '../../layouts/QuizLayout.jsx'
import { QuestionFeedback } from './QuestionFeedback.jsx'

export const VerdaderoFalso = ({
    pregunta = "La Tierra es plana",
    respuestaCorrecta = false,
    explicacion = "La Tierra es un planeta esférico que gira sobre su eje y orbita alrededor del Sol.",
    imagenExplicacion = null,
    onAnswer,
    onNext,
    questionNumber = 1,
    totalQuestions = 3,
    score = 0,
    temaTitle = "Verdadero o Falso"
}) => {
    const [selected, setSelected] = useState(null)
    const [showResult, setShowResult] = useState(false)

    // Reset state when question changes
    useEffect(() => {
        setSelected(null)
        setShowResult(false)
    }, [pregunta])

    const handleSelect = (valor) => {
        if (showResult) return
        setSelected(valor)
    }

    const handleSubmit = () => {
        if (selected === null) return
        setShowResult(true)
        if (onAnswer) {
            onAnswer(selected === respuestaCorrecta)
        }
    }

    const getButtonClassName = (isTrue) => {
        const isSelected = selected === isTrue

        if (!showResult) {
            return `bg-white hover:bg-slate-50 border-slate-200 text-slate-700 shadow-sm hover:shadow hover:border-indigo-300 cursor-pointer font-bold
                   ${isSelected ? 'ring-2 ring-indigo-400 bg-indigo-50 border-indigo-400' : ''}`
        }

        if (isTrue === respuestaCorrecta) {
            return 'bg-emerald-50 border-emerald-500 text-emerald-800 font-bold ring-2 ring-emerald-200'
        }

        if (isSelected && isTrue !== respuestaCorrecta) {
            return 'bg-rose-50 border-rose-500 text-rose-800 font-bold'
        }

        return 'bg-slate-50 border-slate-200 text-slate-400 opacity-50 cursor-not-allowed'
    }

    return (
        <QuizLayout
            temaTitle={temaTitle}
            currentQuestion={questionNumber}
            totalQuestions={totalQuestions}
            score={score}
            onNext={onNext}
            showNextButton={showResult}
            isLastQuestion={questionNumber === totalQuestions}
        >
            <div className="p-5 pb-6">
                <h1 className="text-xl font-bold mb-6 text-center text-slate-800 leading-relaxed">
                    {pregunta}
                </h1>

                {/* True/False buttons */}
                <div className="flex justify-center gap-5 w-full max-w-md mx-auto mb-5">
                    <button
                        onClick={() => handleSelect(true)}
                        disabled={showResult}
                        className={`
                            flex-1 py-4 px-6 flex items-center justify-center rounded-xl border-2
                            transition-all duration-300 text-xl
                            ${getButtonClassName(true)}
                        `}
                    >
                        ✓ Verdadero
                    </button>

                    <button
                        onClick={() => handleSelect(false)}
                        disabled={showResult}
                        className={`
                            flex-1 py-4 px-6 flex items-center justify-center rounded-xl border-2
                            transition-all duration-300 text-xl
                            ${getButtonClassName(false)}
                        `}
                    >
                        ✗ Falso
                    </button>
                </div>

                {/* Submit button */}
                {!showResult && (
                    <div className="flex justify-center mb-4">
                        <button
                            onClick={handleSubmit}
                            disabled={selected === null}
                            className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-8 rounded-full shadow-md disabled:bg-slate-300 disabled:cursor-not-allowed transition-all text-sm"
                        >
                            Verificar Respuesta
                        </button>
                    </div>
                )}

                {/* Question feedback component */}
                <QuestionFeedback
                    isCorrect={selected === respuestaCorrecta}
                    explicacion={explicacion}
                    imagenExplicacion={imagenExplicacion}
                    showFeedback={showResult}
                />
            </div>
        </QuizLayout>
    )
}
