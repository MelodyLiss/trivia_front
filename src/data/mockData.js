export const subjectsData = {
  "Matemáticas": {
    disciplinas: ["Álgebra", "Geometría", "Cálculo", "Estadística"],
    modulos: {
      "Álgebra": ["Básico", "Intermedio", "Avanzado"],
      "Geometría": ["Plana", "Espacial", "Analítica"],
      "Cálculo": ["Diferencial", "Integral", "Multivariable"],
      "Estadística": ["Descriptiva", "Inferencial", "Bayesiana"]
    },
    temas: [
      { tema: "Ecuaciones Lineales", descripcion: "Resolución de sistemas de ecuaciones lineales", materia: "Matemáticas", disciplina: "Álgebra", modulo: "Básico" },
      { tema: "Teorema de Pitágoras", descripcion: "Aplicaciones del teorema en triángulos", materia: "Matemáticas", disciplina: "Geometría", modulo: "Plana" },
      { tema: "Derivadas", descripcion: "Conceptos fundamentales de derivación", materia: "Matemáticas", disciplina: "Cálculo", modulo: "Diferencial" },
      { tema: "Media y Mediana", descripcion: "Medidas de tendencia central", materia: "Matemáticas", disciplina: "Estadística", modulo: "Descriptiva" }
    ]
  },
  "Ciencias": {
    disciplinas: ["Física", "Química", "Biología", "Astronomía"],
    modulos: {
      "Física": ["Mecánica", "Termodinámica", "Electromagnetismo"],
      "Química": ["Orgánica", "Inorgánica", "Analítica"],
      "Biología": ["Celular", "Molecular", "Evolutiva"],
      "Astronomía": ["Planetaria", "Estelar", "Galáctica"]
    },
    temas: [
      { tema: "Leyes de Newton", descripcion: "Fundamentos de la mecánica clásica", materia: "Ciencias", disciplina: "Física", modulo: "Mecánica" },
      { tema: "Tabla Periódica", descripcion: "Elementos y sus propiedades", materia: "Ciencias", disciplina: "Química", modulo: "Inorgánica" },
      { tema: "Teoría Celular", descripcion: "Estructura y función de las células", materia: "Ciencias", disciplina: "Biología", modulo: "Celular" },
      { tema: "Sistema Solar", descripcion: "Planetas y cuerpos celestes", materia: "Ciencias", disciplina: "Astronomía", modulo: "Planetaria" }
    ]
  },
  "Historia": {
    disciplinas: ["Antigua", "Medieval", "Moderna", "Contemporánea"],
    modulos: {
      "Antigua": ["Egipto", "Grecia", "Roma"],
      "Medieval": ["Alta Edad Media", "Baja Edad Media", "Imperio Bizantino"],
      "Moderna": ["Renacimiento", "Ilustración", "Revoluciones"],
      "Contemporánea": ["Siglo XIX", "Siglo XX", "Siglo XXI"]
    },
    temas: [
      { tema: "Imperio Romano", descripcion: "El auge y caída del Imperio Romano", materia: "Historia", disciplina: "Antigua", modulo: "Roma" },
      { tema: "Feudalismo", descripcion: "Sistema social y económico medieval", materia: "Historia", disciplina: "Medieval", modulo: "Alta Edad Media" },
      { tema: "Revolución Francesa", descripcion: "El fin del Antiguo Régimen", materia: "Historia", disciplina: "Moderna", modulo: "Revoluciones" },
      { tema: "Guerras Mundiales", descripcion: "Conflictos globales del siglo XX", materia: "Historia", disciplina: "Contemporánea", modulo: "Siglo XX" }
    ]
  },
  "Geografía": {
    disciplinas: ["Física", "Humana", "Económica", "Política"],
    modulos: {
      "Física": ["Relieve", "Clima", "Hidrografía"],
      "Humana": ["Demografía", "Urbana", "Rural"],
      "Económica": ["Recursos", "Industria", "Comercio"],
      "Política": ["Fronteras", "Organización", "Conflictos"]
    },
    temas: [
      { tema: "Placas Tectónicas", descripcion: "Movimiento y consecuencias geológicas", materia: "Geografía", disciplina: "Física", modulo: "Relieve" },
      { tema: "Urbanización", descripcion: "Crecimiento de las ciudades", materia: "Geografía", disciplina: "Humana", modulo: "Urbana" },
      { tema: "Recursos Naturales", descripcion: "Distribución y explotación", materia: "Geografía", disciplina: "Económica", modulo: "Recursos" },
      { tema: "Fronteras", descripcion: "Límites territoriales entre países", materia: "Geografía", disciplina: "Política", modulo: "Fronteras" }
    ]
  },
  "Literatura": {
    disciplinas: ["Clásica", "Contemporánea", "Universal", "Latinoamericana"],
    modulos: {
      "Clásica": ["Griega", "Romana", "Medieval"],
      "Contemporánea": ["Novela", "Poesía", "Teatro"],
      "Universal": ["Europea", "Asiática", "Africana"],
      "Latinoamericana": ["Boom", "Post-Boom", "Actualidad"]
    },
    temas: [
      { tema: "La Odisea", descripcion: "Epopeya griega de Homero", materia: "Literatura", disciplina: "Clásica", modulo: "Griega" },
      { tema: "Realismo Mágico", descripcion: "Características y exponentes", materia: "Literatura", disciplina: "Contemporánea", modulo: "Novela" },
      { tema: "Shakespeare", descripcion: "Vida y obra del dramaturgo inglés", materia: "Literatura", disciplina: "Universal", modulo: "Europea" },
      { tema: "Gabriel García Márquez", descripcion: "El maestro del realismo mágico", materia: "Literatura", disciplina: "Latinoamericana", modulo: "Boom" }
    ]
  },
  "Arte": {
    disciplinas: ["Pintura", "Escultura", "Arquitectura", "Música"],
    modulos: {
      "Pintura": ["Renacimiento", "Barroco", "Moderno"],
      "Escultura": ["Clásica", "Renacentista", "Contemporánea"],
      "Arquitectura": ["Gótica", "Renacentista", "Moderna"],
      "Música": ["Clásica", "Romántica", "Contemporánea"]
    },
    temas: [
      { tema: "Da Vinci", descripcion: "El genio del Renacimiento", materia: "Arte", disciplina: "Pintura", modulo: "Renacimiento" },
      { tema: "Miguel Ángel", descripcion: "Maestro del Renacimiento", materia: "Arte", disciplina: "Escultura", modulo: "Renacentista" },
      { tema: "Catedrales Góticas", descripcion: "Arquitectura religiosa medieval", materia: "Arte", disciplina: "Arquitectura", modulo: "Gótica" },
      { tema: "Beethoven", descripcion: "Compositor y pianista clásico", materia: "Arte", disciplina: "Música", modulo: "Clásica" }
    ]
  },
  "Inglés": {
    disciplinas: ["Gramática", "Vocabulario", "Conversación", "Literatura"],
    modulos: {
      "Gramática": ["Verb Tenses", "Prepositions", "Articles"],
      "Vocabulario": ["Basic", "Intermediate", "Advanced"],
      "Conversación": ["Daily Life", "Business", "Academic"],
      "Literatura": ["Poetry", "Fiction", "Drama"]
    },
    temas: [
      { tema: "Present Perfect", descripcion: "Uso y formación del presente perfecto", materia: "Inglés", disciplina: "Gramática", modulo: "Verb Tenses" },
      { tema: "Phrasal Verbs", descripcion: "Verbos compuestos y sus significados", materia: "Inglés", disciplina: "Vocabulario", modulo: "Intermediate" },
      { tema: "Job Interviews", descripcion: "Vocabulario y frases para entrevistas", materia: "Inglés", disciplina: "Conversación", modulo: "Business" },
      { tema: "Shakespearean Sonnets", descripcion: "Análisis de sonetos de Shakespeare", materia: "Inglés", disciplina: "Literatura", modulo: "Poetry" }
    ]
  }
}
