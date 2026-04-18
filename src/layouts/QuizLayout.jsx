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
        <div className="relative w-11/12 md:w-4/5 max-w-4xl mx-auto my-2" style={{ fontFamily: "'Inter', sans-serif" }}>
            {/* Header — notebook tab style */}
            <div className="flex items-center justify-between mb-0">
                <div className="bg-amber-100 border-2 border-b-0 border-amber-300 rounded-t-xl px-6 py-2.5 shadow-sm">
                    <h2 className="text-lg font-bold text-amber-900 tracking-tight capitalize">
                        📖 {temaTitle}
                    </h2>
                </div>
                <span className="bg-white/80 border border-slate-200 px-4 py-1.5 rounded-full text-sm font-semibold text-slate-600 shadow-sm">
                    Pregunta {currentQuestion} de {totalQuestions}
                </span>
            </div>

            {/* Main content — notebook page */}
            <div
                className="relative z-10 bg-[#fffef7] border-2 border-amber-200 rounded-b-2xl rounded-tr-2xl shadow-[4px_4px_15px_rgba(0,0,0,0.08)] overflow-hidden"
                style={{
                    backgroundImage: `
                        repeating-linear-gradient(
                            transparent,
                            transparent 31px,
                            #e8dcc8 31px,
                            #e8dcc8 32px
                        )
                    `,
                    backgroundPosition: '0 16px'
                }}
            >
                {/* Red margin line */}
                <div className="absolute top-0 bottom-0 left-[52px] w-[2px] bg-rose-300/60 z-0" />

                {/* Notebook holes */}
                <div className="absolute top-4 left-[18px] w-5 h-5 rounded-full border-2 border-slate-300 bg-white z-10" />
                <div className="absolute top-[120px] left-[18px] w-5 h-5 rounded-full border-2 border-slate-300 bg-white z-10" />
                <div className="absolute bottom-[120px] left-[18px] w-5 h-5 rounded-full border-2 border-slate-300 bg-white z-10" />

                {/* Content pushed past the margin */}
                <div className="relative z-5 ml-[68px] mr-4">
                    {children}
                </div>
            </div>

            {/* Bottom bar — footer of the notebook */}
            <div className="flex items-center justify-between bg-amber-50 border-2 border-t-0 border-amber-200 p-4 rounded-b-2xl -mt-[2px]">
                <div className="flex items-center gap-3">
                    <p className="text-slate-600 font-semibold">
                        Puntaje: <span className="font-extrabold text-xl text-indigo-600">{score}</span>
                    </p>
                </div>

                {showNextButton && (
                    <ButtonS
                        className="bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-7 rounded-full flex items-center gap-2 font-bold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all text-sm"
                        onClick={onNext}
                    >
                        {isLastQuestion ? 'Finalizar Quiz ✨' : 'Siguiente ➔'}
                    </ButtonS>
                )}
            </div>
        </div>
    )
}
