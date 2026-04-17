import { Outlet } from 'react-router-dom'

export const AppLayout = () => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
            {/* Decorative background elements */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-20 left-10 w-32 h-32 bg-yellow-200 rounded-full opacity-20 blur-xl"></div>
                <div className="absolute top-40 right-20 w-40 h-40 bg-pink-200 rounded-full opacity-20 blur-xl"></div>
                <div className="absolute bottom-20 left-1/4 w-36 h-36 bg-blue-200 rounded-full opacity-20 blur-xl"></div>
                <div className="absolute bottom-40 right-1/3 w-28 h-28 bg-green-200 rounded-full opacity-20 blur-xl"></div>
            </div>

            {/* Header */}
            <header className='text-center mt-8 mb-8 relative z-10'>
                <div className="inline-block">
                    <h1 className='font-bold text-4xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent p-6 px-12 rounded-2xl shadow-xl border border-white/50 backdrop-blur-sm bg-white/30'>
                        Trivia de Conocimiento
                    </h1>
                    <div className="text-center mt-2 text-gray-600 font-medium">
                        Aprende y diviértete mientras exploras nuevos temas
                    </div>
                </div>
            </header>

            {/* Main content */}
            <main className='flex flex-col items-center relative z-10 px-4 pb-8'>
                <div className="w-full max-w-7xl">
                    <Outlet />
                </div>
            </main>

            {/* Footer */}
            <footer className='text-center p-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white relative z-10 mt-12'>
                <div className="flex flex-col items-center gap-2">
                    <p className="font-medium">Proyecto educativo elaborado por Melody.Dev </p>
                    <p className="text-sm opacity-80"> 2024 - Plataforma de aprendizaje interactivo</p>
                </div>
            </footer>
        </div>
    )
}