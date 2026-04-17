export const QuestionFeedback = ({ 
    isCorrect, 
    explicacion, 
    imagenExplicacion = null,
    showFeedback = false 
}) => {
    if (!showFeedback) return null

    const getResultMessage = () => {
        if (isCorrect) {
            return {
                text: '¡Correcto!',
                className: 'bg-green-600 text-white'
            }
        } else {
            return {
                text: 'Incorrecto',
                className: 'bg-red-600 text-white'
            }
        }
    }

    const resultMessage = getResultMessage()

    return (
        <div className="w-full max-w-3xl mt-6 mx-auto">
            {/* Result message */}
            <div className="mb-4">
                <p className={`
                    text-center w-2/3 mx-auto rounded-2xl uppercase p-3 
                    font-black text-xl shadow-md
                    ${resultMessage.className}
                `}>
                    {resultMessage.text}
                </p>
            </div>

            {/* Informational box */}
            <div className="bg-white rounded-lg p-6 shadow-md border border-gray-200">
                <h3 className="text-lg font-bold text-gray-800 mb-3">
                    Información adicional:
                </h3>
                <p className="text-gray-700 leading-relaxed">
                    {explicacion}
                </p>
                
                {/* Optional image */}
                {imagenExplicacion && (
                    <div className="mt-4">
                        <img 
                            src={imagenExplicacion} 
                            alt="Imagen explicativa"
                            className="w-full max-w-md mx-auto rounded-lg shadow-sm"
                        />
                    </div>
                )}
            </div>
        </div>
    )
}
