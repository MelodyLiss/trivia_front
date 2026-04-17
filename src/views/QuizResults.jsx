import { useNavigate, useLocation } from 'react-router-dom'
import { ButtonS } from '../components/ux/ButtonS.jsx'

export const QuizResults = () => {
    const navigate = useNavigate()
    const location = useLocation()

    // Get quiz data from navigation state
    const quizData = location.state || {
        score: 0,
        total: 3,
        themeData: {
            tema: "Quiz General",
            descripcion: "Descripción del tema",
            materia: "General",
            disciplina: "Conocimiento",
            modulo: "Variado"
        }
    }

    const { score, total, themeData } = quizData
    const percentage = Math.round((score / total) * 100)

    // Determine performance message
    const getPerformanceMessage = () => {
        if (percentage >= 90) return { message: "¡Excelente!", color: "text-green-600" }
        if (percentage >= 70) return { message: "¡Muy bien!", color: "text-blue-600" }
        if (percentage >= 50) return { message: "¡Buen trabajo!", color: "text-yellow-600" }
        return { message: "Sigue practicando", color: "text-red-600" }
    }

    const performance = getPerformanceMessage()

    const handleBackToThemes = () => {
        navigate('/') // Navigate to home page (subjects menu)
    }

    const handleRetakeQuiz = () => {
        navigate(-1) // Go back to quiz
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
            <div className="w-full max-w-4xl">
                <div className="bg-white rounded-2xl shadow-xl p-8">
                    {/* Header with theme information */}
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-bold text-gray-800 mb-4">
                            Resultados del Quiz
                        </h1>

                        {/* Theme information */}
                        <div className="bg-gray-50 rounded-lg p-6 mb-6">
                            <h2 className="text-2xl font-bold text-gray-800 mb-2">
                                {themeData.tema}
                            </h2>
                            <p className="text-gray-600 mb-4">
                                {themeData.descripcion}
                            </p>
                            <div className="flex flex-wrap justify-center gap-2">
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
                    </div>

                    {/* Score and results */}
                    <div className="grid md:grid-cols-2 gap-8 mb-8">
                        {/* Left side - Score */}
                        <div className="text-center">
                            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl p-6 text-white">
                                <div className="text-5xl font-bold mb-2">
                                    {score}/{total}
                                </div>
                                <div className="text-xl mb-4">
                                    {percentage}% de acierto
                                </div>
                                <div className={`text-2xl font-bold ${performance.color.replace('text-', 'text-white')}`}>
                                    {performance.message}
                                </div>
                            </div>

                            {/* Progress circle */}
                            <div className="mt-6 relative w-32 h-32 mx-auto">
                                <svg className="transform -rotate-90 w-32 h-32">
                                    <circle
                                        cx="64"
                                        cy="64"
                                        r="56"
                                        stroke="#e5e7eb"
                                        strokeWidth="12"
                                        fill="none"
                                    />
                                    <circle
                                        cx="64"
                                        cy="64"
                                        r="56"
                                        stroke="#6366f1"
                                        strokeWidth="12"
                                        fill="none"
                                        strokeDasharray={`${2 * Math.PI * 56}`}
                                        strokeDashoffset={`${2 * Math.PI * 56 * (1 - percentage / 100)}`}
                                        className="transition-all duration-500"
                                    />
                                </svg>
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <span className="text-2xl font-bold text-gray-800">
                                        {percentage}%
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Right side - Image and details */}
                        <div className="flex flex-col items-center justify-center">
                            <img
                                src="https://picsum.photos/seed/quiz-results/400/300.jpg"
                                alt="Resultado del quiz"
                                className="w-full max-w-sm rounded-lg shadow-md mb-4"
                            />
                            <div className="text-center">
                                <p className="text-gray-600 mb-2">
                                    Has respondido correctamente <span className="font-bold">{score}</span> de <span className="font-bold">{total}</span> preguntas
                                </p>
                                <p className="text-gray-500 text-sm">
                                    {percentage >= 70
                                        ? "¡Felicidades! Has demostrado un buen conocimiento del tema."
                                        : "Sigue estudiando y practica para mejorar tu puntaje."
                                    }
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Action buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <ButtonS
                            onClick={handleRetakeQuiz}
                            className="bg-blue-600 hover:bg-blue-700 text-white py-3 px-6"
                        >
                            Repetir Quiz
                        </ButtonS>
                        <ButtonS
                            onClick={handleBackToThemes}
                            className="bg-green-600 hover:bg-green-700 text-white py-3 px-6"
                        >
                            Volver a Temas
                        </ButtonS>
                    </div>
                </div>
            </div>
        </div>
    )
}
