import { useState } from 'react'
import { CompleteSentence } from '../components/FormatoPreguntas/CompleteSentence.jsx'
import { PreguntasAlternativas } from '../components/FormatoPreguntas/PreguntasAlternativas.jsx'
import { VerdaderoFalso } from '../components/FormatoPreguntas/VerdaderoFalso.jsx'
import { Emparejamiento } from '../components/FormatoPreguntas/Emparejamiento.jsx'
import { SequenceOrder } from '../components/FormatoPreguntas/SequenceOrder.jsx'

export const MixedQuizTest = () => {
    const [currentQuestion, setCurrentQuestion] = useState(0)
    const [score, setScore] = useState(0)

    const questions = [
        {
            type: 'complete-sentence',
            component: CompleteSentence,
            props: {
                oracion: "El proceso de evolución humana se conoce como ___.",
                respuestaCorrecta: "hominización",
                informacionComplementaria: "La hominización es el proceso evolutivo que llevó a los primates a convertirse en seres humanos modernos.",
                temaTitle: "Complete la Oración"
            }
        },
        {
            type: 'multiple-choice',
            component: PreguntasAlternativas,
            props: {
                pregunta: "¿Cuál es la capital de Francia?",
                alternativas: ["Londres", "Berlín", "París", "Madrid"],
                respuestaCorrecta: 2,
                explicacion: "París es la capital de Francia desde el año 508, cuando Clodoveo I la estableció como capital del Reino Franco.",
                temaTitle: "Preguntas de Alternativa"
            }
        },
        {
            type: 'true-false',
            component: VerdaderoFalso,
            props: {
                pregunta: "La Tierra es plana",
                respuestaCorrecta: false,
                explicacion: "La Tierra es un planeta esférico que gira sobre su eje y orbita alrededor del Sol. Esta forma esférica se debe a la gravedad.",
                temaTitle: "Verdadero o Falso"
            }
        },
        {
            type: 'matching',
            component: Emparejamiento,
            props: {
                pregunta: "Arrastra las alternativas a los conceptos correspondientes",
                conceptosIzquierda: ["Capital de Francia", "Río más largo", "Planeta rojo"],
                conceptosDerecha: ["París", "Amazonas", "Marte"],
                emparejamientosCorrectos: { "Capital de Francia": "París", "Río más largo": "Amazonas", "Planeta rojo": "Marte" },
                explicacion: "Aquí se muestran los emparejamientos correctos entre los conceptos y sus alternativas.",
                temaTitle: "Emparejamiento"
            }
        },
        {
            type: 'sequence',
            component: SequenceOrder,
            props: {
                pregunta: "Ordena los planetas del sistema solar desde el más cercano al Sol",
                elementos: ["Marte", "Tierra", "Venus", "Mercurio"],
                ordenCorrecto: ["Mercurio", "Venus", "Tierra", "Marte"],
                informacionComplementaria: "Los planetas interiores del sistema solar en orden desde el Sol son: Mercurio (57.9 millones de km), Venus (108.2 millones de km), Tierra (149.6 millones de km), y Marte (227.9 millones de km).",
                temaTitle: "Ordenar Secuencia"
            }
        }
    ]

    const handleAnswer = (isCorrect) => {
        if (isCorrect) {
            setScore(score + 1)
        }
    }

    const handleNext = () => {
        if (currentQuestion < questions.length - 1) {
            setCurrentQuestion(currentQuestion + 1)
        } else {
            alert(`Quiz completado! Puntuación: ${score + 1}/${questions.length}`)
            // Reset quiz
            setCurrentQuestion(0)
            setScore(0)
        }
    }

    const currentQuestionData = questions[currentQuestion]
    const CurrentComponent = currentQuestionData.component

    return (
        <CurrentComponent
            {...currentQuestionData.props}
            onAnswer={handleAnswer}
            onNext={handleNext}
            questionNumber={currentQuestion + 1}
            totalQuestions={questions.length}
            score={score}
        />
    )
}
