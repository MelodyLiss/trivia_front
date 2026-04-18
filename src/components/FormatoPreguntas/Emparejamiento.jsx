import { useState, useEffect } from 'react'
import { QuizLayout } from '../../layouts/QuizLayout.jsx'

export const Emparejamiento = ({
    pregunta = "Arrastra las alternativas a los conceptos correspondientes",
    pares = null,
    conceptosIzquierda: propsIzquierda = ["Capital de Francia", "Río más largo", "Planeta rojo"],
    conceptosDerecha: propsDerecha = ["París", "Amazonas", "Marte"],
    emparejamientosCorrectos: propsCorrectos = { "Capital de Francia": "París", "Río más largo": "Amazonas", "Planeta rojo": "Marte" },
    explicacion = "Aquí se muestran los emparejamientos correctos entre los conceptos y sus alternativas.",
    onAnswer,
    onNext,
    questionNumber = 1,
    totalQuestions = 3,
    score = 0,
    temaTitle = "Emparejamiento"
}) => {
    // Derivar estados a partir de 'pares' (formato JSON de SQL) si existe
    const [conceptosIzquierda, setConceptosIzquierda] = useState(propsIzquierda)
    const [conceptosDerecha, setConceptosDerecha] = useState(propsDerecha)
    const [emparejamientosCorrectos, setEmparejamientosCorrectos] = useState(propsCorrectos)

    const [emparejamientos, setEmparejamientos] = useState({})
    const [draggedItem, setDraggedItem] = useState(null)
    const [mostrarResultado, setMostrarResultado] = useState(false)

    // Setup arrays form 'pares'
    useEffect(() => {
        if (pares && pares.length > 0) {
            // Izquierda: Descripciones largas (drop zone)
            const izq = pares.map(p => p.respuesta);
            // Derecha: Conceptos cortos (draggables) y barajarlos
            const der = [...pares.map(p => p.concepto)].sort(() => Math.random() - 0.5);
            // Mapeo correcto (izquierda -> derecha)
            const corr = {};
            pares.forEach(p => {
                corr[p.respuesta] = p.concepto;
            });

            setConceptosIzquierda(izq);
            setConceptosDerecha(der);
            setEmparejamientosCorrectos(corr);
        } else {
            setConceptosIzquierda(propsIzquierda);
            setConceptosDerecha(propsDerecha);
            setEmparejamientosCorrectos(propsCorrectos);
        }

        // Reset game state
        setEmparejamientos({})
        setMostrarResultado(false)
        setDraggedItem(null)
    }, [pregunta, pares])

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
                p-6 rounded-xl border-2 border-dashed
                transition-all duration-300
                ${isDragOver ? 'border-indigo-400 bg-indigo-50 shadow-md scale-105' : 'border-slate-300 bg-slate-50'}
                ${emparejado ? 'border-indigo-500 bg-indigo-100 shadow-sm' : ''}
            `
        }

        if (emparejado) {
            return esCorrecto
                ? 'p-6 rounded-xl border-2 border-emerald-500 bg-emerald-50 font-bold shadow-md'
                : 'p-6 rounded-xl border-2 border-rose-500 bg-rose-50 font-bold shadow-inner opacity-80'
        }

        return 'p-6 rounded-xl border-2 border-slate-200 bg-slate-50 opacity-60'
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
            <div className="p-5 pb-6">
                <h1 className="text-xl font-bold mb-5 text-center text-slate-800 leading-relaxed">
                    {pregunta}
                </h1>

                {/* Concepts on top */}
                <div className="mb-5">
                    <div className={`grid gap-4 ${
                        conceptosIzquierda.length <= 2 ? 'grid-cols-2' 
                        : conceptosIzquierda.length <= 3 ? 'grid-cols-3' 
                        : conceptosIzquierda.length <= 4 ? 'grid-cols-2' 
                        : conceptosIzquierda.length <= 6 ? 'grid-cols-3' 
                        : 'grid-cols-4'
                    }`}>
                        {conceptosIzquierda.map((concepto, index) => (
                            <div
                                key={index}
                                onDragOver={handleDragOver}
                                onDrop={() => handleDrop(concepto)}
                                className={`
                                    ${getDropZoneClassName(concepto)}
                                    text-center font-medium text-slate-800
                                    flex flex-col items-center justify-center min-h-[100px]
                                `}
                            >
                                {emparejamientos[concepto] || (
                                    <span className="text-slate-400 text-sm mb-2 rounded border border-dashed border-slate-300 px-4 py-2 w-full max-w-[200px]">
                                        Arrastra aquí
                                    </span>
                                )}

                                {/* Always show the concept */}
                                <div className="mt-3 text-sm font-semibold text-slate-600 bg-white/70 px-3 py-1 rounded w-full">
                                    {concepto}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Alternatives below */}
                <div className="mb-5 bg-slate-100/50 p-4 rounded-2xl border border-slate-100">
                    <h3 className="text-lg font-bold text-slate-700 mb-4 text-center">Alternativas</h3>
                    <div className="flex flex-wrap justify-center gap-4">
                        {conceptosDerecha.map((concepto, index) => (
                            <div
                                key={index}
                                draggable
                                onDragStart={() => handleDragStart(concepto)}
                                className={`
                                    py-3 px-5 rounded-xl border border-slate-200 bg-white
                                    transition-all duration-300 shadow-sm hover:shadow
                                    ${getConceptoClassName(concepto)}
                                `}
                            >
                                <div className="flex items-center justify-center font-semibold text-indigo-700">
                                    <span className="mr-2 opacity-50 cursor-grab active:cursor-grabbing">✥</span>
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
                    <div className="mb-4">
                        <div className="text-center mb-3">
                            <span className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-bold
                                ${getCorrectMatchesCount() === conceptosIzquierda.length
                                    ? 'bg-emerald-100 text-emerald-700 border border-emerald-200'
                                    : 'bg-rose-100 text-rose-700 border border-rose-200'}
                            `}>
                                Emparejamientos correctos: {getCorrectMatchesCount()} de {conceptosIzquierda.length}
                            </span>
                        </div>

                        {/* Correct pairings list */}
                        <div className="bg-slate-50 rounded-lg p-3 border border-slate-200 text-sm max-w-lg mx-auto">
                            <p className="font-semibold text-slate-700 mb-2">📋 Orden correcto:</p>
                            <div className="space-y-1.5">
                                {Object.entries(emparejamientosCorrectos).map(([izq, der], i) => (
                                    <div key={i} className="flex items-center gap-2 text-slate-600">
                                        <span className="font-medium text-slate-800">{der}</span>
                                        <span className="text-slate-400">→</span>
                                        <span className="text-slate-500">{izq}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

            </div>
        </QuizLayout>
    )
}
