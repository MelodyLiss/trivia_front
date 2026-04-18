import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { ButtonS } from '../components/ux/ButtonS.jsx'
import { API_BASE_URL } from '../config/api.js'

export const QuestionSelection = () => {
    const navigate = useNavigate()
    const location = useLocation()
    const questionOptions = [5, 15, 25, 50]

    // Obtener datos del tema desde el estado de navegación o usar valores por defecto
    const themeData = location.state || {
        tema: "Tema nuevo",
        materia: "Materia",
        disciplina: "Disciplina",
        modulo: "Módulo"
    }

    const [availableCount, setAvailableCount] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchCount = async () => {
            try {
                const res = await fetch(`${API_BASE_URL}/preguntas/count/${encodeURIComponent(themeData.tema)}`)
                const result = await res.json()
                if (result.status === 200) {
                    setAvailableCount(result.data.count)
                } else {
                    setAvailableCount(0)
                }
            } catch (error) {
                console.error("Error al obtener cantidad:", error)
                setAvailableCount(0)
            } finally {
                setLoading(false)
            }
        }
        fetchCount()
    }, [themeData.tema])

    const handleStartQuiz = (questionCount) => {
        if (availableCount && questionCount <= availableCount) {
            // Pasamos el state para que Quiz.jsx sepa de qué tema va a bucar las preguntas
            navigate(`/quiz?questions=${questionCount}`, { state: themeData })
        }
    }

    const handleBack = () => {
        if (themeData && themeData.materia) {
            navigate(`/materia/${encodeURIComponent(themeData.materia)}`, { replace: true })
        } else {
            navigate('/', { replace: true })
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
            <div className="w-full max-w-2xl">
                <div className="bg-white rounded-2xl shadow-xl p-8">
                    {/* Encabezado con información del tema */}
                    <div className="mb-6 pb-6 border-b border-gray-200">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h2 className="text-2xl font-bold text-gray-800 mb-2">
                                    {themeData.tema}
                                </h2>
                                <div className="flex flex-wrap gap-2">
                                    <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                                        {themeData.materia}
                                    </span>
                                    <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                                        {themeData.disciplina}
                                    </span>
                                    <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm font-medium">
                                        {themeData.modulo}
                                    </span>
                                </div>
                            </div>
                            <ButtonS
                                onClick={handleBack}
                                className="bg-gray-300 hover:bg-gray-400 text-gray-800"
                            >
                                Volver
                            </ButtonS>
                        </div>
                    </div>

                    <h1 className="text-3xl font-bold text-center text-gray-800 mb-4">
                        Selección de cantidad de preguntas
                    </h1>
                    <p className="text-center text-gray-600 mb-2">
                        ¿Cuántas preguntas deseas responder?
                    </p>

                    <div className="text-center mb-8 h-6">
                        {loading ? (
                            <span className="text-indigo-500 font-medium animate-pulse">Calculando preguntas disponibles...</span>
                        ) : (
                            <span className={`font-bold ${availableCount > 0 ? 'text-green-600' : 'text-red-500'}`}>
                                {availableCount} preguntas disponibles para este tema
                            </span>
                        )}
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-8">
                        {questionOptions.map((count) => {
                            const isAvailable = !loading && availableCount >= count;

                            return (
                                <div
                                    key={count}
                                    className={`border-2 rounded-xl p-6 transition-all duration-300 group
                                        ${isAvailable
                                            ? 'border-gray-200 hover:border-indigo-400 hover:shadow-lg cursor-pointer'
                                            : 'border-gray-100 bg-gray-50 opacity-60 cursor-not-allowed'}`}
                                    onClick={() => handleStartQuiz(count)}
                                    title={!isAvailable && !loading ? `No hay suficientes preguntas (${availableCount})` : ''}
                                >
                                    <div className="text-center">
                                        <div className={`text-4xl font-bold mb-2 transition-transform 
                                            ${isAvailable ? 'text-indigo-600 group-hover:scale-110' : 'text-gray-400'}`}>
                                            {count}
                                        </div>
                                        <div className={`font-medium ${isAvailable ? 'text-gray-600' : 'text-gray-400'}`}>
                                            {count === 1 ? 'pregunta' : 'preguntas'}
                                        </div>
                                    </div>
                                </div>
                            )
                        })}
                    </div>

                    {availableCount === 0 && !loading && (
                        <div className="mt-4 p-4 bg-yellow-50 rounded-lg text-yellow-800 text-center text-sm border border-yellow-200">
                            No hay preguntas disponibles para este tema. ¡Vuelve más tarde!
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
