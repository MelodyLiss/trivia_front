import { useState } from 'react'
import { SequenceOrder } from '../components/FormatoPreguntas/SequenceOrder.jsx'

export const SequenceOrderTest = () => {
    const testData = [
        {
            pregunta: "Ordena las etapas de la evolución humana cronológicamente",
            elementos: ["Homo sapiens", "Australopithecus", "Homo habilis", "Homo erectus"],
            ordenCorrecto: ["Australopithecus", "Homo habilis", "Homo erectus", "Homo sapiens"],
            informacionComplementaria: "La evolución humana siguió este orden: Australopithecus (aprox. 4-2 millones de años), Homo habilis (aprox. 2.4-1.4 millones de años), Homo erectus (aprox. 1.9 millones - 110,000 años), y finalmente Homo sapiens (aprox. 300,000 años hasta el presente)."
        },
        {
            pregunta: "Ordena las eras geológicas de la más antigua a la más reciente",
            elementos: ["Era Cenozoica", "Era Paleozoica", "Era Mesozoica", "Era Precámbrica"],
            ordenCorrecto: ["Era Precámbrica", "Era Paleozoica", "Era Mesozoica", "Era Cenozoica"],
            informacionComplementaria: "Las eras geológicas en orden cronológico son: Precámbrica (4,600-541 millones de años), Paleozoica (541-252 millones de años), Mesozoica (252-66 millones de años), y Cenozoica (66 millones de años hasta el presente)."
        },
        {
            pregunta: "Ordena los planetas del sistema solar desde el más cercano al Sol",
            elementos: ["Marte", "Tierra", "Venus", "Mercurio"],
            ordenCorrecto: ["Mercurio", "Venus", "Tierra", "Marte"],
            informacionComplementaria: "Los planetas interiores del sistema solar en orden desde el Sol son: Mercurio (57.9 millones de km), Venus (108.2 millones de km), Tierra (149.6 millones de km), y Marte (227.9 millones de km)."
        }
    ]

    const [currentQuestion, setCurrentQuestion] = useState(0)
    const [score, setScore] = useState(0)

    const handleAnswer = (isCorrect) => {
        if (isCorrect) {
            setScore(score + 1)
        }
    }

    const handleNext = () => {
        if (currentQuestion < testData.length - 1) {
            setCurrentQuestion(currentQuestion + 1)
        } else {
            alert(`Quiz completado! Puntuación: ${score + 1}/${testData.length}`)
            setCurrentQuestion(0)
            setScore(0)
        }
    }

    return (
        <SequenceOrder
            pregunta={testData[currentQuestion].pregunta}
            elementos={testData[currentQuestion].elementos}
            ordenCorrecto={testData[currentQuestion].ordenCorrecto}
            informacionComplementaria={testData[currentQuestion].informacionComplementaria}
            onAnswer={handleAnswer}
            onNext={handleNext}
            questionNumber={currentQuestion + 1}
            totalQuestions={testData.length}
            score={score}
            temaTitle="Ordenar Secuencia - Test"
        />
    )
}
