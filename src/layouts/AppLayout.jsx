
import { Outlet } from 'react-router-dom'
export const AppLayout = () => {
    return (
        <>
            <header className='text-center mt-5 uppercase text-2xl'>
                <h1 className='font-bold bg-amber-600 p-3 text-amber-50 w-xl mx-auto rounded-xl' >Trivia de Conocimiento</h1>
            </header>
            <main>
                <Outlet />
            </main>
            <footer className='text-center p-4 bg-orange-500 mt-10'>
                <p>Proyecto educativo elaborado por Melody.Dev 🍊</p>
            </footer>
        </>
    )
}