import { useState, useEffect } from 'react'
import { useSearchParams, useNavigate, useLocation } from 'react-router-dom'
import { ButtonS } from '../components/ux/ButtonS.jsx'
import { PreguntasAlternativas } from '../components/FormatoPreguntas/PreguntasAlternativas.jsx'
import { VerdaderoFalso } from '../components/FormatoPreguntas/VerdaderoFalso.jsx'
import { Emparejamiento } from '../components/FormatoPreguntas/Emparejamiento.jsx'
import { CompleteSentence } from '../components/FormatoPreguntas/CompleteSentence.jsx'
import { SequenceOrder } from '../components/FormatoPreguntas/SequenceOrder.jsx'
import { API_BASE_URL } from '../config/api.js'

export const Quiz = () => {
    const [searchParams] = useSearchParams()
    const navigate = useNavigate()
    const location = useLocation()
    const [currentQuestion, setCurrentQuestion] = useState(0)
    const [score, setScore] = useState(0)
    const questionCount = searchParams.get('questions') || '5'

    // Get theme data from navigation state
    const themeData = location.state || {
        tema: "Quiz General",
        materia: "General",
        disciplina: "Conocimiento",
        modulo: "Variado"
    }

    const [preguntas, setPreguntas] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchQuestions = async () => {
            try {
                setLoading(true)
                const response = await fetch(`${API_BASE_URL}/preguntas/azar/${encodeURIComponent(themeData.tema)}?limit=${questionCount}`)
                const result = await response.json()

                if (result.status === 200 && result.data && result.data.length > 0) {
                    const mappedQuestions = result.data.map(db => {
                        const { id, tipo, enunciado, contenido } = db

                        switch (tipo) {
                            case 'alternativa':
                                return {
                                    id,
                                    type: "alternativas",
                                    pregunta: enunciado,
                                    alternativas: contenido.opciones || [],
                                    respuestaCorrecta: (contenido.opciones || []).indexOf(contenido.respuestasCorrectas),
                                    explicacion: contenido.informacionComplementaria
                                }
                            case 'vf':
                                return {
                                    id,
                                    type: "verdaderoFalso",
                                    pregunta: enunciado,
                                    respuestaCorrecta: contenido.respuestaCorrecta ?? contenido.respuesta_correcta,
                                    explicacion: contenido.informacionComplementaria || contenido.informacion_complementaria
                                }
                            case 'emparejamiento':
                                return {
                                    id,
                                    type: "emparejamiento",
                                    pregunta: enunciado,
                                    pares: contenido.pares,
                                    explicacion: contenido.informacionComplementaria || contenido.informacion_complementaria || "Aquí tienes los emparejamientos."
                                }
                            case 'completar':
                                return {
                                    id,
                                    type: "completarOracion",
                                    oracion: contenido.oracion || enunciado,
                                    respuestaCorrecta: contenido.respuestaCorrecta || contenido.respuesta_correcta,
                                    informacionComplementaria: contenido.informacionComplementaria || contenido.informacion_complementaria
                                }
                            case 'ordenar':
                                return {
                                    id,
                                    type: "secuencia",
                                    pregunta: enunciado || contenido.tema,
                                    elementos: contenido.palabras_desordenadas,
                                    ordenCorrecto: contenido.orden_correcto,
                                    informacionComplementaria: contenido.informacion_complementaria || contenido.informacionComplementaria
                                }
                            default:
                                return null
                        }
                    }).filter(Boolean)

                    setPreguntas(mappedQuestions)
                }
            } catch (error) {
                console.error("Error fetching questions:", error)
            } finally {
                setLoading(false)
            }
        }

        fetchQuestions()
    }, [themeData.tema, questionCount])


    const handleBack = () => {
        if (themeData && themeData.materia) {
            navigate(`/materia/${encodeURIComponent(themeData.materia)}`, { replace: true })
        } else {
            navigate('/', { replace: true })
        }
    }

    const handleNextQuestion = () => {
        if (currentQuestion < preguntas.length - 1) {
            setCurrentQuestion(currentQuestion + 1)
        } else {
            // Quiz completed - navigate to results
            navigate('/resultados', {
                state: {
                    score,
                    total: preguntas.length,
                    themeData: themeData
                }
            })
        }
    }

    const handleAnswer = (correctas, total = 1) => {
        setScore(score + correctas)
    }

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans">
                <div className="text-center bg-white p-8 rounded-3xl shadow-xl flex flex-col items-center">
                    <div className="w-16 h-16 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mb-4"></div>
                    <div className="text-xl text-slate-700 font-semibold animate-pulse">Preparando tus preguntas...</div>
                </div>
            </div>
        )
    }

    if (preguntas.length === 0) {
        return (
            <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans">
                <div className="w-full max-w-lg bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] p-10 text-center text-slate-800">
                    <div className="text-6xl mb-4">📭</div>
                    <h2 className="text-3xl font-extrabold mb-4 text-slate-800">No hay preguntas</h2>
                    <p className="mb-8 text-slate-500 text-lg">Al parecer ocurrió un error o aún no hay preguntas registradas para "{themeData.tema}".</p>
                    <ButtonS onClick={handleBack} className="bg-indigo-600 hover:bg-indigo-700 shadow-md text-white px-8 py-3 rounded-full font-bold">
                        Regresar
                    </ButtonS>
                </div>
            </div>
        )
    }

    const currentQData = preguntas[currentQuestion]

    return (
        <div className="h-screen overflow-hidden flex flex-col items-center" style={{ fontFamily: "'Inter', sans-serif" }}>
            {/* Botón de Abandonar Global */}
            <div className="w-11/12 md:w-4/5 max-w-4xl flex justify-end mt-2">
                <ButtonS
                    onClick={handleBack}
                    className="bg-white/80 backdrop-blur hover:bg-rose-50 text-rose-600 border border-rose-200 shadow-sm rounded-full font-bold px-5 py-1.5 transition-all text-sm"
                >
                    ✕ Abandonar
                </ButtonS>
            </div>

            <div className="w-full flex-1 overflow-auto scrollbar-hide">

                {currentQData.type === "alternativas" ? (
                    <PreguntasAlternativas
                        key={currentQData.id}
                        pregunta={currentQData.pregunta}
                        alternativas={currentQData.alternativas}
                        respuestaCorrecta={currentQData.respuestaCorrecta}
                        explicacion={currentQData.explicacion}
                        onAnswer={(isCorrect) => handleAnswer(isCorrect ? 1 : 0, 1)}
                        onNext={handleNextQuestion}
                        questionNumber={currentQuestion + 1}
                        totalQuestions={preguntas.length}
                        score={score}
                        temaTitle={themeData.tema}
                    />
                ) : currentQData.type === "verdaderoFalso" ? (
                    <VerdaderoFalso
                        key={currentQData.id}
                        pregunta={currentQData.pregunta}
                        respuestaCorrecta={currentQData.respuestaCorrecta}
                        explicacion={currentQData.explicacion}
                        onAnswer={(isCorrect) => handleAnswer(isCorrect ? 1 : 0, 1)}
                        onNext={handleNextQuestion}
                        questionNumber={currentQuestion + 1}
                        totalQuestions={preguntas.length}
                        score={score}
                        temaTitle={themeData.tema}
                    />
                ) : currentQData.type === "secuencia" ? (
                    <SequenceOrder
                        key={currentQData.id}
                        pregunta={currentQData.pregunta}
                        elementos={currentQData.elementos}
                        ordenCorrecto={currentQData.ordenCorrecto}
                        informacionComplementaria={currentQData.informacionComplementaria}
                        onAnswer={(isCorrect) => handleAnswer(isCorrect ? 1 : 0, 1)}
                        onNext={handleNextQuestion}
                        questionNumber={currentQuestion + 1}
                        totalQuestions={preguntas.length}
                        score={score}
                        temaTitle={themeData.tema}
                    />
                ) : currentQData.type === "completarOracion" ? (
                    <CompleteSentence
                        key={currentQData.id}
                        oracion={currentQData.oracion}
                        respuestaCorrecta={currentQData.respuestaCorrecta}
                        informacionComplementaria={currentQData.informacionComplementaria}
                        onAnswer={(isCorrect) => handleAnswer(isCorrect ? 1 : 0, 1)}
                        onNext={handleNextQuestion}
                        questionNumber={currentQuestion + 1}
                        totalQuestions={preguntas.length}
                        score={score}
                        temaTitle={themeData.tema}
                    />
                ) : (
                    <Emparejamiento
                        key={currentQData.id}
                        pregunta={currentQData.pregunta}
                        pares={currentQData.pares}
                        explicacion={currentQData.explicacion}
                        onAnswer={handleAnswer}
                        onNext={handleNextQuestion}
                        questionNumber={currentQuestion + 1}
                        totalQuestions={preguntas.length}
                        score={score}
                        temaTitle={themeData.tema}
                    />
                )}
            </div>
        </div>
    )
}
