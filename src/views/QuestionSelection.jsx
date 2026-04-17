import { useNavigate, useLocation } from 'react-router-dom'
import { ButtonS } from '../components/ux/ButtonS.jsx'

export const QuestionSelection = () => {
    const navigate = useNavigate()
    const location = useLocation()
    const questionOptions = [5, 15, 25, 50]

    // Get theme data from navigation state or use defaults
    const themeData = location.state || {
        tema: "Tema nuevo",
        materia: "Materia",
        disciplina: "Disciplina",
        modulo: "Módulo"
    }

    const handleStartQuiz = (questionCount) => {
        // Navigate to quiz with the selected question count
        navigate(`/quiz?questions=${questionCount}`)
    }

    const handleBack = () => {
        navigate(-1) // Go back to previous page
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
            <div className="w-full max-w-2xl">
                <div className="bg-white rounded-2xl shadow-xl p-8">
                    {/* Theme Information Header */}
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
                        Selecciona la cantidad de preguntas
                    </h1>
                    <p className="text-center text-gray-600 mb-8">
                        Elige cuántas preguntas quieres responder en este quiz
                    </p>

                    <div className="grid grid-cols-2 gap-4 mb-8">
                        {questionOptions.map((count) => (
                            <div
                                key={count}
                                className="border-2 border-gray-200 rounded-xl p-6 hover:border-indigo-400 hover:shadow-lg transition-all duration-300 cursor-pointer group"
                                onClick={() => handleStartQuiz(count)}
                            >
                                <div className="text-center">
                                    <div className="text-4xl font-bold text-indigo-600 mb-2 group-hover:scale-110 transition-transform">
                                        {count}
                                    </div>
                                    <div className="text-gray-600 font-medium">
                                        {count === 1 ? 'pregunta' : 'preguntas'}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 text-center">
                        <p className="text-gray-500 text-sm">
                            Selecciona una opción para comenzar el quiz
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}
