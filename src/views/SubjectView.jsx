import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ButtonS } from '../components/ux/ButtonS'
import { ThemeCard } from '../components/elements/ThemeCard'
import { subjectsData } from '../data/mockData'

export const SubjectView = () => {
  const { materia } = useParams()
  const navigate = useNavigate()
  const [selectedDisciplina, setSelectedDisciplina] = useState('')
  const [selectedModulo, setSelectedModulo] = useState('')

  const subjectData = subjectsData[materia]

  if (!subjectData) {
    return <div className="text-center text-2xl mt-8">Materia no encontrada</div>
  }

  const filteredTemas = subjectData.temas.filter(tema => {
    const disciplinaMatch = !selectedDisciplina || tema.disciplina === selectedDisciplina
    const moduloMatch = !selectedModulo || tema.modulo === selectedModulo
    return disciplinaMatch && moduloMatch
  })

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Botón para volver al home */}
      <div className="mb-6">
        <ButtonS
          children="<- Volver al Home"
          className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white shadow-lg"
          onClick={() => navigate('/')}
        />
      </div>

      {/* Título de la materia */}
      <div className="text-center mb-10">
        <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
          {materia}
        </h1>
        <p className="text-gray-600 text-lg">Explora los diferentes temas y módulos disponibles</p>
      </div>

      {/* Barra de navegación de disciplinas */}
      <div className="mb-10 bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
          <span className="mr-2">  </span> Disciplinas
        </h2>
        <div className="flex flex-wrap gap-3">
          <ButtonS
            children="Todas"
            className={`bg-gradient-to-r from-gray-400 to-gray-500 hover:from-gray-500 hover:to-gray-600 text-white ${!selectedDisciplina ? 'ring-2 ring-blue-400 ring-offset-2' : ''}`}
            onClick={() => {
              setSelectedDisciplina('')
              setSelectedModulo('')
            }}
          />
          {subjectData.disciplinas.map((disciplina) => (
            <ButtonS
              key={disciplina}
              children={disciplina}
              className={`bg-gradient-to-r from-green-400 to-green-500 hover:from-green-500 hover:to-green-600 text-white ${selectedDisciplina === disciplina ? 'ring-2 ring-green-400 ring-offset-2' : ''}`}
              onClick={() => {
                setSelectedDisciplina(disciplina)
                setSelectedModulo('')
              }}
            />
          ))}
        </div>
      </div>

      {/* Lista de módulos disponibles */}
      {selectedDisciplina && (
        <div className="mb-10 bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
            <span className="mr-2">  </span> Módulos de {selectedDisciplina}
          </h2>
          <div className="flex flex-wrap gap-3">
            <ButtonS
              children="Todos"
              className={`bg-gradient-to-r from-gray-400 to-gray-500 hover:from-gray-500 hover:to-gray-600 text-white ${!selectedModulo ? 'ring-2 ring-blue-400 ring-offset-2' : ''}`}
              onClick={() => setSelectedModulo('')}
            />
            {subjectData.modulos[selectedDisciplina].map((modulo) => (
              <ButtonS
                key={modulo}
                children={modulo}
                className={`bg-gradient-to-r from-purple-400 to-purple-500 hover:from-purple-500 hover:to-purple-600 text-white ${selectedModulo === modulo ? 'ring-2 ring-purple-400 ring-offset-2' : ''}`}
                onClick={() => setSelectedModulo(modulo)}
              />
            ))}
          </div>
        </div>
      )}

      {/* ThemeCards filtradas */}
      <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
          <span className="mr-2">  </span>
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
              />
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <div className="inline-block bg-gray-100 rounded-2xl p-8">
                <div className="text-6xl mb-4">  </div>
                <p className="text-xl text-gray-600 font-medium">
                  No se encontraron temas para los filtros seleccionados
                </p>
                <p className="text-gray-500 mt-2">
                  Intenta seleccionar otras disciplinas o módulos
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
