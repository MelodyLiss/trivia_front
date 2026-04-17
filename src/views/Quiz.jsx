import { useState } from 'react'
import { useSearchParams, useNavigate, useLocation } from 'react-router-dom'
import { ButtonS } from '../components/ux/ButtonS.jsx'
import { PreguntasAlternativas } from '../components/FormatoPreguntas/PreguntasAlternativas.jsx'
import { VerdaderoFalso } from '../components/FormatoPreguntas/VerdaderoFalso.jsx'
import { Emparejamiento } from '../components/FormatoPreguntas/Emparejamiento.jsx'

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

    // Test questions data
    const preguntas = [
        {
            type: "alternativas",
            pregunta: "¿Cuál es la capital de Francia?",
            alternativas: ["Londres", "Berlín", "París", "Madrid"],
            respuestaCorrecta: 2,
            explicacion: "París es la capital de Francia desde el año 508, cuando Clodoveo I la estableció como capital del Reino Franco. Es conocida mundialmente por la Torre Eiffel, el Museo del Louvre, la Catedral de Notre-Dame y por ser un centro importante de arte, cultura y gastronomía."
        },
        {
            type: "emparejamiento",
            pregunta: "Arrastra y suelta para emparejar los conceptos geográficos",
            conceptosIzquierda: ["Capital de Francia", "Río más largo", "Planeta rojo"],
            conceptosDerecha: ["París", "Amazonas", "Marte"],
            emparejamientosCorrectos: { "Capital de Francia": "París", "Río más largo": "Amazonas", "Planeta rojo": "Marte" },
            explicacion: "Emparejamientos correctos: Capital de Francia ↔ París, Río más largo ↔ Amazonas, Planeta rojo ↔ Marte. Estos conceptos representan conocimientos básicos de geografía y astronomía."
        },
        {
            type: "verdaderoFalso",
            pregunta: "La Tierra es plana",
            respuestaCorrecta: false,
            explicacion: "La Tierra es un planeta esférico que gira sobre su eje y orbita alrededor del Sol. Esta forma esférica se debe a la gravedad que atrae la materia hacia el centro de masa, formando una esfera casi perfecta. Las evidencias incluyen fotografías desde el espacio, el horizonte curvo y los patrones de navegación."
        },
        {
            type: "emparejamiento",
            pregunta: "Empareja los inventos con sus inventores",
            conceptosIzquierda: ["Bombilla", "Teléfono", "Teoría de la relatividad"],
            conceptosDerecha: ["Thomas Edison", "Alexander Graham Bell", "Albert Einstein"],
            emparejamientosCorrectos: { "Bombilla": "Thomas Edison", "Teléfono": "Alexander Graham Bell", "Teoría de la relatividad": "Albert Einstein" },
            explicacion: "Emparejamientos correctos: Bombilla ↔ Thomas Edison, Teléfono ↔ Alexander Graham Bell, Teoría de la relatividad ↔ Albert Einstein. Estos inventos revolucionaron la tecnología y la ciencia moderna."
        }
    ]

    const handleBack = () => {
        navigate('/seleccionar-preguntas')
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

    const handleAnswer = (correctas, total) => {
        setScore(score + correctas)
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
            <div className="w-full max-w-4xl">
                <div className="bg-white rounded-2xl shadow-xl p-8">
                    <div className="flex justify-between items-center mb-6">
                        <h1 className="text-3xl font-bold text-gray-800">
                            Quiz - {questionCount} preguntas
                        </h1>
                        <ButtonS
                            onClick={handleBack}
                            className="bg-gray-300 hover:bg-gray-400 text-gray-800"
                        >
                            Volver
                        </ButtonS>
                    </div>

                    {preguntas[currentQuestion].type === "alternativas" ? (
                        <PreguntasAlternativas
                            pregunta={preguntas[currentQuestion].pregunta}
                            alternativas={preguntas[currentQuestion].alternativas}
                            respuestaCorrecta={preguntas[currentQuestion].respuestaCorrecta}
                            explicacion={preguntas[currentQuestion].explicacion}
                            onAnswer={(isCorrect) => handleAnswer(isCorrect ? 1 : 0, 1)}
                            onNext={handleNextQuestion}
                            questionNumber={currentQuestion + 1}
                            totalQuestions={preguntas.length}
                            score={score}
                            temaTitle={themeData.tema}
                        />
                    ) : preguntas[currentQuestion].type === "verdaderoFalso" ? (
                        <VerdaderoFalso
                            pregunta={preguntas[currentQuestion].pregunta}
                            respuestaCorrecta={preguntas[currentQuestion].respuestaCorrecta}
                            explicacion={preguntas[currentQuestion].explicacion}
                            onAnswer={(isCorrect) => handleAnswer(isCorrect ? 1 : 0, 1)}
                            onNext={handleNextQuestion}
                            questionNumber={currentQuestion + 1}
                            totalQuestions={preguntas.length}
                            score={score}
                            temaTitle={themeData.tema}
                        />
                    ) : (
                        <Emparejamiento
                            pregunta={preguntas[currentQuestion].pregunta}
                            conceptosIzquierda={preguntas[currentQuestion].conceptosIzquierda}
                            conceptosDerecha={preguntas[currentQuestion].conceptosDerecha}
                            emparejamientosCorrectos={preguntas[currentQuestion].emparejamientosCorrectos}
                            explicacion={preguntas[currentQuestion].explicacion}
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
        </div>
    )
}
