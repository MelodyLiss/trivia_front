import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AppLayout } from './layouts/appLayout.jsx'
import { Pruebas } from './views/pruebas.jsx'


export const Router = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<AppLayout />} >
                    <Route index element={<Pruebas />} />
                </Route>
            </Routes>
        </BrowserRouter>
    )
}