export const QuestionFeedback = ({ 
    isCorrect, 
    explicacion, 
    imagenExplicacion = null,
    showFeedback = false 
}) => {
    if (!showFeedback) return null

    return (
        <div className="w-full max-w-2xl mx-auto mt-4 animate-[fadeIn_0.3s_ease-out]">
            {/* Compact result badge */}
            <div className={`
                inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-bold mb-3
                ${isCorrect 
                    ? 'bg-emerald-100 text-emerald-700 border border-emerald-200' 
                    : 'bg-rose-100 text-rose-700 border border-rose-200'}
            `}>
                {isCorrect ? '✓ ¡Correcto!' : '✗ Incorrecto'}
            </div>

            {/* Compact info box */}
            <div className="bg-slate-50 rounded-lg p-3 border border-slate-200 text-sm">
                <p className="text-slate-600 leading-relaxed">
                    <span className="font-semibold text-slate-700">💡 </span>
                    {explicacion}
                </p>
                
                {/* Optional image */}
                {imagenExplicacion && (
                    <div className="mt-2">
                        <img 
                            src={imagenExplicacion} 
                            alt="Imagen explicativa"
                            className="w-full max-w-xs mx-auto rounded-lg shadow-sm"
                        />
                    </div>
                )}
            </div>
        </div>
    )
}
