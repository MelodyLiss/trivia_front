import { ButtonS } from '../components/ux/ButtonS.jsx'

export const QuizLayout = ({
    children,
    temaTitle = "Tema del Quiz",
    currentQuestion = 1,
    totalQuestions = 10,
    score = 0,
    onNext,
    showNextButton = false,
    isLastQuestion = false
}) => {
    return (
        <div className="relative w-4/5 max-w-4xl mx-auto my-10">
            {/* Header with question counter and theme title */}
            <div className="flex justify-between items-start mb-4">
                {/* Theme title */}
                <div className="flex-1">
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">
                        {temaTitle}
                    </h2>
                    <div className="flex items-center gap-4">
                        <span className="bg-amber-100 px-3 py-1 rounded-full text-sm font-medium text-gray-700">
                            Pregunta {currentQuestion}/{totalQuestions}
                        </span>
                        <span className="bg-blue-100 px-3 py-1 rounded-full text-sm font-medium text-gray-700">
                            Progreso: {Math.round((currentQuestion / totalQuestions) * 100)}%
                        </span>
                    </div>
                </div>
            </div>

            {/* Main content area */}
            <div className="relative z-10 bg-cyan-50 rounded-xl shadow-lg shadow-gray-500 overflow-hidden">
                {children}
            </div>

            {/* Bottom navigation bar */}
            <div className="flex items-center justify-between bg-orange-300 p-4 rounded-b-xl shadow-lg shadow-gray-500">
                <div className="flex items-center gap-4">
                    <p className="text-gray-800 font-medium">
                        Puntaje: <span className='font-bold text-lg'>{score}</span>
                    </p>
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                        <div
                            className="bg-green-500 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${(score / (currentQuestion * 10)) * 100}%` }}
                        />
                    </div>
                </div>

                {showNextButton && (
                    <ButtonS
                        className="bg-cyan-600 hover:bg-cyan-700 text-white py-2 px-6 rounded-full flex items-center gap-2 font-medium"
                        onClick={onNext}
                    >
                        {isLastQuestion ? 'Finalizar Quiz' : 'Siguiente →'}
                    </ButtonS>
                )}
            </div>
        </div>
    )
}
