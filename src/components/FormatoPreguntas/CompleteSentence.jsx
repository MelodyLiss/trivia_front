import { useState, useEffect } from 'react'
import { ButtonS } from '../ux/ButtonS.jsx'
import { QuizLayout } from '../../layouts/QuizLayout.jsx'
import { QuestionFeedback } from './QuestionFeedback.jsx'

export const CompleteSentence = ({
    oracion = "El proceso de evolución humana se conoce como ___.",
    respuestaCorrecta = "hominización",
    informacionComplementaria = "La hominización es el proceso evolutivo que llevó a los primates a convertirse en seres humanos modernos.",
    onAnswer,
    onNext,
    questionNumber = 1,
    totalQuestions = 3,
    score = 0,
    temaTitle = "Complete la Oración"
}) => {
    const [respuestaUsuario, setRespuestaUsuario] = useState('')
    const [mostrarResultado, setMostrarResultado] = useState(false)

    // Reset state when question changes
    useEffect(() => {
        setRespuestaUsuario('')
        setMostrarResultado(false)
    }, [oracion])

    const handleSubmit = () => {
        if (respuestaUsuario.trim() === '') return
        if (mostrarResultado) return // Prevenir múltiples envíos

        setMostrarResultado(true)

        // Call onAnswer callback if provided
        if (onAnswer) {
            onAnswer(esCorrecta())
        }
    }

    const esCorrecta = () => {
        return respuestaUsuario.trim().toLowerCase() === respuestaCorrecta.toLowerCase()
    }

    const handleInputChange = (e) => {
        if (mostrarResultado) return // Prevenir edición después de responder
        setRespuestaUsuario(e.target.value)
    }

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !mostrarResultado) {
            handleSubmit()
        }
    }

    const getInputClassName = () => {
        if (!mostrarResultado) {
            return 'border-2 border-gray-300 focus:border-blue-500 bg-white'
        }

        if (esCorrecta()) {
            return 'border-2 border-green-500 bg-green-50'
        }

        return 'border-2 border-red-500 bg-red-50'
    }

    const renderOracionConInput = () => {
        const partes = oracion.split('___')
        
        return (
            <div className="text-xl font-medium text-gray-800 leading-relaxed">
                {partes.map((parte, index) => (
                    <span key={index}>
                        {parte}
                        {index < partes.length - 1 && (
                            <input
                                type="text"
                                value={respuestaUsuario}
                                onChange={handleInputChange}
                                onKeyPress={handleKeyPress}
                                disabled={mostrarResultado}
                                className={`
                                    mx-2 px-3 py-1 rounded-lg border-2 transition-all duration-300
                                    focus:outline-none focus:ring-2 focus:ring-blue-300
                                    ${getInputClassName()}
                                    ${mostrarResultado ? 'cursor-not-allowed' : 'cursor-text'}
                                `}
                                placeholder="Respuesta"
                                style={{ minWidth: '150px' }}
                            />
                        )}
                    </span>
                ))}
            </div>
        )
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
                <div className="w-full max-w-3xl mx-auto">
                    {/* Sentence with input field */}
                    <div className="mb-5 text-center">
                        {renderOracionConInput()}
                    </div>

                    {/* Submit button */}
                    {!mostrarResultado && (
                        <div className="flex justify-center mb-6">
                            <ButtonS
                                onClick={handleSubmit}
                                disabled={respuestaUsuario.trim() === ''}
                                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
                            >
                                Verificar Respuesta
                            </ButtonS>
                        </div>
                    )}

                    {/* Show correct answer if wrong */}
                    {mostrarResultado && !esCorrecta() && (
                        <div className="text-center mb-6">
                            <p className="text-lg text-gray-700">
                                La respuesta correcta es: 
                                <span className="font-bold text-green-600 ml-2">
                                    {respuestaCorrecta}
                                </span>
                            </p>
                        </div>
                    )}

                    {/* Question feedback component */}
                    <QuestionFeedback
                        isCorrect={esCorrecta()}
                        explicacion={informacionComplementaria}
                        showFeedback={mostrarResultado}
                    />
                </div>
            </div>
        </QuizLayout>
    )
}
