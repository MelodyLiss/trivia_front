import { useState, useEffect } from 'react'
import { QuizLayout } from '../../layouts/QuizLayout.jsx'
import { QuestionFeedback } from './QuestionFeedback.jsx'

export const Emparejamiento = ({
    pregunta = "Arrastra las alternativas a los conceptos correspondientes",
    conceptosIzquierda = ["Capital de Francia", "Río más largo", "Planeta rojo"],
    conceptosDerecha = ["París", "Amazonas", "Marte"],
    emparejamientosCorrectos = { "Capital de Francia": "París", "Río más largo": "Amazonas", "Planeta rojo": "Marte" },
    explicacion = "Aquí se muestran los emparejamientos correctos entre los conceptos y sus alternativas.",
    onAnswer,
    onNext,
    questionNumber = 1,
    totalQuestions = 3,
    score = 0,
    temaTitle = "Emparejamiento"
}) => {
    const [emparejamientos, setEmparejamientos] = useState({})
    const [draggedItem, setDraggedItem] = useState(null)
    const [mostrarResultado, setMostrarResultado] = useState(false)

    // Reset state when question changes
    useEffect(() => {
        setEmparejamientos({})
        setMostrarResultado(false)
        setDraggedItem(null)
    }, [pregunta])

    const handleDragStart = (item) => {
        if (mostrarResultado) return
        setDraggedItem(item)
    }

    const handleDragOver = (e) => {
        e.preventDefault()
    }

    const handleDrop = (conceptoIzquierda) => {
        if (mostrarResultado || !draggedItem) return

        // Remove existing pairing for this dragged item
        const nuevosEmparejamientos = { ...emparejamientos }
        Object.keys(nuevosEmparejamientos).forEach(key => {
            if (nuevosEmparejamientos[key] === draggedItem) {
                delete nuevosEmparejamientos[key]
            }
        })

        // Add new pairing
        nuevosEmparejamientos[conceptoIzquierda] = draggedItem
        setEmparejamientos(nuevosEmparejamientos)
        setDraggedItem(null)
    }

    const handleSubmit = () => {
        if (Object.keys(emparejamientos).length === conceptosIzquierda.length) {
            setMostrarResultado(true)

            // Calculate correct matches
            const correctas = Object.keys(emparejamientos).filter(
                izquierda => emparejamientos[izquierda] === emparejamientosCorrectos[izquierda]
            ).length

            if (onAnswer) {
                onAnswer(correctas, conceptosIzquierda.length)
            }
        }
    }

    const getConceptoClassName = (concepto) => {
        const isDragged = draggedItem === concepto
        const isUsed = Object.values(emparejamientos).includes(concepto)

        if (isDragged) return 'opacity-50 scale-105'
        if (isUsed) return 'opacity-40 cursor-not-allowed'
        return 'cursor-move hover:scale-105'
    }

    const getDropZoneClassName = (conceptoIzquierda) => {
        const emparejado = emparejamientos[conceptoIzquierda]
        const esCorrecto = emparejamientosCorrectos[conceptoIzquierda] === emparejado
        const isDragOver = draggedItem !== null

        if (!mostrarResultado) {
            return `
                p-6 rounded-xl border-3 border-dashed
                transition-all duration-300
                ${isDragOver ? 'border-blue-400 bg-blue-50 scale-105' : 'border-gray-300 bg-gray-50'}
                ${emparejado ? 'border-blue-500 bg-blue-100' : ''}
            `
        }

        if (emparejado) {
            return esCorrecto
                ? 'p-6 rounded-xl border-3 border-green-500 bg-green-100'
                : 'p-6 rounded-xl border-3 border-red-500 bg-red-100'
        }

        return 'p-6 rounded-xl border-3 border-gray-200 bg-gray-50'
    }

    const getCorrectMatchesCount = () => {
        if (!mostrarResultado) return 0

        return Object.keys(emparejamientos).filter(
            izquierda => emparejamientos[izquierda] === emparejamientosCorrectos[izquierda]
        ).length
    }

    const canSubmit = Object.keys(emparejamientos).length === conceptosIzquierda.length && !mostrarResultado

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

                {/* Concepts on top */}
                <div className="mb-8">
                    <h3 className="text-lg font-semibold text-gray-700 mb-4 text-center">Conceptos</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {conceptosIzquierda.map((concepto, index) => (
                            <div
                                key={index}
                                onDragOver={handleDragOver}
                                onDrop={() => handleDrop(concepto)}
                                className={`
                                    ${getDropZoneClassName(concepto)}
                                    text-center font-medium text-gray-800
                                    flex items-center justify-center min-h-[80px]
                                `}
                            >
                                {emparejamientos[concepto] || (
                                    <span className="text-gray-400">
                                        Arrastra aquí
                                    </span>
                                )}

                                {/* Always show the concept */}
                                <div className="mt-1 text-sm text-gray-600">
                                    {concepto}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Alternatives below */}
                <div className="mb-8">
                    <h3 className="text-lg font-semibold text-gray-700 mb-4 text-center">Alternativas</h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {conceptosDerecha.map((concepto, index) => (
                            <div
                                key={index}
                                draggable
                                onDragStart={() => handleDragStart(concepto)}
                                className={`
                                    p-4 rounded-lg border-2 border-gray-300 bg-white
                                    transition-all duration-300 shadow-md hover:shadow-lg
                                    ${getConceptoClassName(concepto)}
                                `}
                            >
                                <div className="flex items-center justify-center">
                                    <span className="mr-2">📋</span>
                                    {concepto}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Submit button */}
                {!mostrarResultado && (
                    <div className="text-center mb-6">
                        <button
                            onClick={handleSubmit}
                            disabled={!canSubmit}
                            className={`
                                px-8 py-3 rounded-full font-bold text-lg
                                transition-all duration-300
                                ${canSubmit
                                    ? 'bg-green-600 hover:bg-green-700 text-white cursor-pointer shadow-lg hover:shadow-xl transform hover:scale-105'
                                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                }
                            `}
                        >
                            Verificar Emparejamientos
                        </button>
                    </div>
                )}

                {/* Results display */}
                {mostrarResultado && (
                    <div className="text-center mb-6">
                        <div className="inline-block bg-indigo-100 rounded-lg p-4">
                            <p className="text-lg font-semibold text-indigo-800">
                                Emparejamientos correctos: <span className="text-2xl font-bold">{getCorrectMatchesCount()}</span> de {conceptosIzquierda.length}
                            </p>
                        </div>
                    </div>
                )}

                {/* Question feedback component */}
                <QuestionFeedback
                    isCorrect={getCorrectMatchesCount() === conceptosIzquierda.length}
                    explicacion={explicacion}
                    imagenExplicacion={null}
                    showFeedback={mostrarResultado}
                />
            </div>
        </QuizLayout>
    )
}
