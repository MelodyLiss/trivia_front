import { Outlet } from 'react-router-dom'

export const AppLayout = () => {
    return (
        <div className="min-h-screen bg-transparent relative w-full overflow-x-hidden">
            {/* Header */}
            <header className='text-center mt-12 mb-8 relative z-10'>
                <div className="inline-block relative">
                    <h1 className='font-caveat font-bold text-6xl text-white transform -rotate-2 drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] tracking-wider'>
                        Trivia de Conocimiento
                    </h1>
                    {/* Chalk underline */}
                    <div className="h-1 w-full mt-2 bg-yellow-200/80 rounded-full transform rotate-1"></div>
                    <div className="text-center mt-4 text-white/90 font-hand text-2xl transform rotate-1 drop-shadow-md">
                        Elije una materia y repasa los temas que sean de tu interés a traves de varias preguntas.
                    </div>
                </div>
            </header>

            {/* Main content */}
            <main className='flex flex-col items-center relative z-10 px-4 pb-12 min-h-[60vh]'>
                <div className="w-full max-w-7xl">
                    <Outlet />
                </div>
            </main>

            {/* Footer - Wooden desk style */}
            <footer className='w-full text-center p-6 bg-[#b08d57] text-[#4a3621] relative z-10 mt-auto border-t-8 border-[#967443] shadow-[inset_0_10px_20px_rgba(0,0,0,0.2)]'>
                {/* Wood texture lines */}
                <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, #4a3621 10px, #4a3621 20px)' }}></div>

                <div className="flex flex-col items-center gap-2 relative z-20">
                    <p className="font-school text-2xl font-bold tracking-wide">Proyecto educativo elaborado por Melody.Dev</p>
                    <p className="text-lg font-hand font-bold opacity-80">2026 - Plataforma de aprendizaje interactivo</p>
                </div>
            </footer>
        </div>
    )
}