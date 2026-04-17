import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AppLayout } from './layouts/AppLayout.jsx'
import { Home } from './views/Home.jsx'
import { SubjectView } from './views/SubjectView.jsx'
import { QuestionSelection } from './views/QuestionSelection.jsx'
import { Quiz } from './views/Quiz.jsx'
import { QuizResults } from './views/QuizResults.jsx'

export const Router = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<AppLayout />} >
                    <Route index element={<Home />} />
                    <Route path="materia/:materia" element={<SubjectView />} />
                    <Route path="seleccionar-preguntas" element={<QuestionSelection />} />
                    <Route path="quiz" element={<Quiz />} />
                    <Route path="resultados" element={<QuizResults />} />
                </Route>
            </Routes>
        </BrowserRouter>
    )
}