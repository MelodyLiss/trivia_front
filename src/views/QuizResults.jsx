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
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans text-slate-800">
            <div className="w-full max-w-4xl relative">
                <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] p-10 border border-slate-100">
                    {/* Header with theme information */}
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-bold text-gray-800 mb-4">
                            Resultados del Quiz
                        </h1>

                        {/* Theme information */}
                        <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 mb-6 shadow-sm">
                            <h2 className="text-2xl font-extrabold text-slate-800 mb-2 tracking-tight">
                                {themeData.tema}
                            </h2>
                            <p className="text-slate-500 font-medium mb-5">
                                {themeData.descripcion}
                            </p>
                            <div className="flex flex-wrap justify-center gap-2">
                                <span className="px-4 py-1.5 bg-indigo-100 text-indigo-700 rounded-full text-sm font-bold shadow-sm">
                                    {themeData.materia}
                                </span>
                                <span className="px-4 py-1.5 bg-emerald-100 text-emerald-700 rounded-full text-sm font-bold shadow-sm">
                                    {themeData.disciplina}
                                </span>
                                <span className="px-4 py-1.5 bg-sky-100 text-sky-700 rounded-full text-sm font-bold shadow-sm">
                                    {themeData.modulo}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Score and results */}
                    <div className="grid md:grid-cols-2 gap-10 mb-10">
                        {/* Left side - Score */}
                        <div className="text-center">
                            <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-3xl p-8 text-white shadow-xl flex flex-col justify-center items-center h-[260px] relative overflow-hidden">
                                <div className="absolute top-0 right-0 -mt-8 -mr-8 w-32 h-32 bg-white opacity-10 rounded-full blur-2xl"></div>
                                <div className="absolute bottom-0 left-0 -mb-8 -ml-8 w-32 h-32 bg-white opacity-10 rounded-full blur-2xl"></div>
                                <div className="text-6xl font-extrabold mb-2 drop-shadow-md z-10">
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
                                src={`https://picsum.photos/seed/${themeData.tema}/400/300.jpg`}
                                alt="Resultado del quiz"
                                className="w-full max-w-sm rounded-2xl shadow-lg mb-6 border-4 border-white"
                            />
                            <div className="text-center">
                                <p className="text-slate-600 mb-2 text-lg">
                                    Has respondido <span className="font-extrabold text-indigo-600 px-1">{score}</span> de <span className="font-extrabold text-slate-800 px-1">{total}</span> preguntas bien
                                </p>
                                <p className="text-slate-500 text-sm font-medium">
                                    {percentage >= 70
                                        ? "¡Felicidades! Has demostrado un dominio notable de este tema. Sigue así."
                                        : "Toda experta empezó intentándolo varias veces. ¡Repasa el contenido y vuelve a probar!"
                                    }
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Action buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
                        <ButtonS
                            onClick={handleRetakeQuiz}
                            className="bg-indigo-600 hover:bg-indigo-700 shadow-md hover:shadow-lg text-white py-3.5 px-8 font-bold transition-all hover:-translate-y-0.5 rounded-full"
                        >
                            ↺ Repetir Quiz
                        </ButtonS>
                        <ButtonS
                            onClick={handleBackToThemes}
                            className="bg-white border-2 border-slate-200 hover:border-slate-300 hover:bg-slate-50 shadow-sm text-slate-700 py-3.5 px-8 font-bold transition-all rounded-full"
                        >
                            📚 Volver a Temas
                        </ButtonS>
                    </div>
                </div>
            </div>
        </div>
    )
}
