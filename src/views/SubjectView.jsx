import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ButtonS } from '../components/ux/ButtonS'
import { ThemeCard } from '../components/elements/ThemeCard'
import { API_BASE_URL } from '../config/api.js'

export const SubjectView = () => {
    const { materia } = useParams()
    const navigate = useNavigate()
    const [selectedDisciplina, setSelectedDisciplina] = useState('')
    const [selectedModulo, setSelectedModulo] = useState('')

    // Estados para los datos consumidos
    const [subjectData, setSubjectData] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchMateriaData = async () => {
            setLoading(true)
            try {
                const response = await fetch(`${API_BASE_URL}/materias/nombre/${encodeURIComponent(materia)}`)
                const result = await response.json()
                if (result.status === 200 && result.data) {
                    const data = result.data

                    // Normalizar los datos relacionales para que encajen en la vista de materias
                    const disciplinasNombres = []
                    const modulosDict = {}
                    const temasFlat = []

                    data.disciplinas?.forEach(d => {
                        disciplinasNombres.push(d.nombre)
                        modulosDict[d.nombre] = d.modulos?.map(m => m.nombre) || []

                        d.modulos?.forEach(m => {
                            m.temas?.forEach(t => {
                                temasFlat.push({
                                    tema: t.nombre,
                                    descripcion: t.descripcion,
                                    materia: data.nombre,
                                    disciplina: d.nombre,
                                    modulo: m.nombre,
                                    imagen: t.img,
                                })
                            })
                        })
                    })

                    setSubjectData({
                        disciplinas: disciplinasNombres,
                        modulos: modulosDict,
                        temas: temasFlat
                    })
                }
            } catch (error) {
                console.error("Error al obtener los datos de la materia:", error)
            } finally {
                setLoading(false)
            }
        }
        if (materia) {
            fetchMateriaData()
        }
    }, [materia])

    if (loading) {
        return <div className="text-center text-2xl mt-12 font-hand animate-pulse text-gray-700">Cargando material de estudio...</div>
    }

    if (!subjectData) {
        return (
            <div className="container mx-auto px-4 py-8">
                <ButtonS children="<- Volver al Home" className="mb-6 bg-gray-500 text-white" onClick={() => navigate('/')} />
                <div className="text-center text-2xl mt-8 font-hand text-gray-700">Materia no encontrada</div>
            </div>
        )
    }

    const filteredTemas = subjectData.temas.filter(tema => {
        const disciplinaMatch = !selectedDisciplina || tema.disciplina === selectedDisciplina
        const moduloMatch = !selectedModulo || tema.modulo === selectedModulo
        return disciplinaMatch && moduloMatch
    })

    return (
        <div className="container mx-auto px-4 py-8">
            {/* Botón para volver al inicio */}
            <div className="mb-6">
                <ButtonS
                    children="<- Volver al Home"
                    className="bg-[#d2b48c] hover:bg-[#b89f7a] text-gray-800 font-school shadow-lg border-2 border-[#8b6539]"
                    onClick={() => navigate('/')}
                />
            </div>

            {/* Título de la materia */}
            <div className="text-center mb-10">
                <h1 className="text-7xl font-bold font-school text-white drop-shadow-md mb-2 transform -rotate-2">
                    {materia}
                </h1>
                <p className="text-gray-100 text-2xl font-caveat opacity-90">Explora los diferentes temas y módulos disponibles</p>
            </div>

            {/* Barra de navegación de disciplinas */}
            <div className="mb-10 bg-[#f4f1ea] rounded-xl p-6 shadow-md border-2 border-[#d0c8b0]">
                <h2 className="text-3xl font-bold text-gray-800 font-school mb-6 flex items-center">
                    <span className="mr-2">📚</span> Disciplinas
                </h2>
                <div className="flex flex-wrap gap-3">
                    <ButtonS
                        children="Todas"
                        className={`font-hand text-xl bg-gray-300 hover:bg-gray-400 text-gray-800 shadow-sm ${!selectedDisciplina ? 'ring-2 ring-red-400 ring-offset-2' : ''}`}
                        onClick={() => {
                            setSelectedDisciplina('')
                            setSelectedModulo('')
                        }}
                    />
                    {subjectData.disciplinas.map((disciplina) => (
                        <ButtonS
                            key={disciplina}
                            children={disciplina}
                            className={`font-hand text-xl shadow-sm ${selectedDisciplina === disciplina ? 'ring-2 ring-red-400 ring-offset-2 bg-yellow-200' : 'bg-yellow-100 hover:bg-yellow-200 text-gray-800'}`}
                            onClick={() => {
                                setSelectedDisciplina(disciplina)
                                setSelectedModulo('')
                            }}
                        />
                    ))}
                </div>
            </div>

            {/* Lista de módulos disponibles */}
            {selectedDisciplina && subjectData.modulos[selectedDisciplina]?.length > 0 && (
                <div className="mb-10 bg-[#f4f1ea] rounded-xl p-6 shadow-md border-2 border-[#d0c8b0]">
                    <h2 className="text-3xl font-bold font-school text-gray-800 mb-6 flex items-center">
                        <span className="mr-2">📖</span> Módulos de {selectedDisciplina}
                    </h2>
                    <div className="flex flex-wrap gap-3">
                        <ButtonS
                            children="Todos"
                            className={`font-hand text-xl bg-gray-300 hover:bg-gray-400 text-gray-800 shadow-sm ${!selectedModulo ? 'ring-2 ring-red-400 ring-offset-2' : ''}`}
                            onClick={() => setSelectedModulo('')}
                        />
                        {subjectData.modulos[selectedDisciplina].map((modulo) => (
                            <ButtonS
                                key={modulo}
                                children={modulo}
                                className={`font-hand text-xl shadow-sm ${selectedModulo === modulo ? 'ring-2 ring-red-400 ring-offset-2 bg-blue-200' : 'bg-blue-100 hover:bg-blue-200 text-gray-800'}`}
                                onClick={() => setSelectedModulo(modulo)}
                            />
                        ))}
                    </div>
                </div>
            )}

            {/* Tarjetas de temas (ThemeCards) filtradas */}
            <div className="bg-[#f4f1ea] rounded-xl p-6 shadow-md border-2 border-[#d0c8b0]">
                <h2 className="text-3xl font-bold font-school text-gray-800 mb-6 flex items-center">
                    <span className="mr-2">📝</span>
                    Temas disponibles {selectedDisciplina && `- ${selectedDisciplina}`} {selectedModulo && `- ${selectedModulo}`}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredTemas.length > 0 ? (
                        filteredTemas.map((tema, index) => (
                            <ThemeCard
                                key={index}
                                tema={tema.tema}
                                descripcion={tema.descripcion}
                                materia={tema.materia}
                                disciplina={tema.disciplina}
                                modulo={tema.modulo}
                                imagen={tema.imagen}
                            />
                        ))
                    ) : (
                        <div className="col-span-full text-center py-12">
                            <div className="inline-block border-2 border-dashed border-gray-400 rounded-2xl p-8">
                                <div className="text-6xl mb-4">📭</div>
                                <p className="text-2xl text-gray-800 font-school">
                                    No hay temas disponibles
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
