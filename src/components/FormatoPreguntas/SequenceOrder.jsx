import { useState, useEffect } from 'react'
import { QuizLayout } from '../../layouts/QuizLayout.jsx'
import { QuestionFeedback } from './QuestionFeedback.jsx'

export const SequenceOrder = ({
    pregunta = "Ordena los siguientes eventos cronológicamente",
    elementos = ["Primero", "Segundo", "Tercero", "Cuarto"],
    ordenCorrecto = ["Primero", "Segundo", "Tercero", "Cuarto"],
    informacionComplementaria = "Esta es la secuencia correcta de los eventos.",
    onAnswer,
    onNext,
    questionNumber = 1,
    totalQuestions = 3,
    score = 0,
    temaTitle = "Ordenar Secuencia"
}) => {
    const [elementosOrdenados, setElementosOrdenados] = useState([...elementos])
    const [draggedItem, setDraggedItem] = useState(null)
    const [draggedIndex, setDraggedIndex] = useState(null)
    const [mostrarResultado, setMostrarResultado] = useState(false)

    // Reset state when question changes
    useEffect(() => {
        setElementosOrdenados([...elementos])
        setMostrarResultado(false)
        setDraggedItem(null)
        setDraggedIndex(null)
    }, [pregunta])

    const handleDragStart = (item, index) => {
        if (mostrarResultado) return
        setDraggedItem(item)
        setDraggedIndex(index)
    }

    const handleDragOver = (e) => {
        e.preventDefault()
    }

    const handleDrop = (e, dropIndex) => {
        e.preventDefault()
        if (mostrarResultado || draggedIndex === null) return

        const nuevosElementos = [...elementosOrdenados]
        const itemArrastrado = nuevosElementos[draggedIndex]
        
        // Remove item from original position
        nuevosElementos.splice(draggedIndex, 1)
        
        // Insert item at new position
        nuevosElementos.splice(dropIndex, 0, itemArrastrado)
        
        setElementosOrdenados(nuevosElementos)
        setDraggedItem(null)
        setDraggedIndex(null)
    }

    const handleDragEnd = () => {
        setDraggedItem(null)
        setDraggedIndex(null)
    }

    const verificarOrden = () => {
        const esCorrecto = JSON.stringify(elementosOrdenados) === JSON.stringify(ordenCorrecto)
        setMostrarResultado(true)
        
        if (onAnswer) {
            onAnswer(esCorrecto)
        }
    }

    const getElementoClassName = (index) => {
        const esCorrecto = elementosOrdenados[index] === ordenCorrecto[index]
        
        if (!mostrarResultado) {
            return 'bg-amber-50 hover:bg-lime-200 border-gray-300 cursor-move'
        }

        if (esCorrecto) {
            return 'bg-green-100 border-green-500 text-green-800'
        }

        return 'bg-red-100 border-red-500 text-red-800'
    }

    const getElementoIcon = (index) => {
        if (!mostrarResultado) {
            return <span className="text-gray-400 mr-3">☰</span>
        }

        const esCorrecto = elementosOrdenados[index] === ordenCorrecto[index]
        return esCorrecto ? 
            <span className="text-green-600 mr-3">✓</span> : 
            <span className="text-red-600 mr-3">✗</span>
    }

    const getSecuenciaCorrecta = () => {
        return ordenCorrecto.map((elemento, index) => (
            <div key={index} className="flex items-center text-green-700">
                <span className="font-bold mr-2">{index + 1}.</span>
                {elemento}
            </div>
        ))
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
            <div className="p-5 pb-6">
                <h1 className="text-xl font-bold mb-5 text-center text-slate-800 leading-relaxed">
                    {pregunta}
                </h1>

                {/* Elements to order */}
                <div className="w-full max-w-2xl mx-auto mb-4">
                    <div className="space-y-3">
                        {elementosOrdenados.map((elemento, index) => (
                            <div
                                key={index}
                                draggable={!mostrarResultado}
                                onDragStart={() => handleDragStart(elemento, index)}
                                onDragOver={handleDragOver}
                                onDrop={(e) => handleDrop(e, index)}
                                onDragEnd={handleDragEnd}
                                className={`
                                    p-3 rounded-lg text-base font-medium border-2 border-dashed
                                    transition-all duration-300 ease-in-out flex items-center
                                    ${getElementoClassName(index)}
                                    ${!mostrarResultado ? 'cursor-move hover:shadow-md' : 'cursor-not-allowed'}
                                `}
                            >
                                {getElementoIcon(index)}
                                <span className="flex-1">{elemento}</span>
                                {!mostrarResultado && (
                                    <span className="text-gray-400 text-sm">
                                        Posición {index + 1}
                                    </span>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Submit button */}
                {!mostrarResultado && (
                    <div className="flex justify-center mb-6">
                        <button
                            onClick={verificarOrden}
                            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition-colors duration-200"
                        >
                            Verificar Orden
                        </button>
                    </div>
                )}

                {/* Show correct sequence if wrong */}
                {mostrarResultado && JSON.stringify(elementosOrdenados) !== JSON.stringify(ordenCorrecto) && (
                    <div className="text-center mb-6">
                        <div className="bg-yellow-50 border-2 border-yellow-300 rounded-lg p-4 max-w-md mx-auto">
                            <p className="text-lg font-semibold text-yellow-800 mb-2">
                                La secuencia correcta es:
                            </p>
                            <div className="space-y-1">
                                {getSecuenciaCorrecta()}
                            </div>
                        </div>
                    </div>
                )}

                {/* Question feedback component */}
                <QuestionFeedback
                    isCorrect={JSON.stringify(elementosOrdenados) === JSON.stringify(ordenCorrecto)}
                    explicacion={informacionComplementaria}
                    showFeedback={mostrarResultado}
                />
            </div>
        </QuizLayout>
    )
}
