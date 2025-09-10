import img from '../../../public/cat05.png'

export const PreguntasAlternativa = () => {

    return (
        <div className="flex flex-col items-center justify-center mx-auto mt-20 w-3/6 p-6 pb-10 gap-4 bg-cyan-200 rounded-xl shadow-lg shadow-gray-500">
            <h1 className="text-2xl font-bold mb-4 text-center">¿Preguntas de Alternativa?</h1>

            <div className="grid grid-cols-2 gap-4 bg-">
                <p className="text-gray-700 bg-amber-50 p-2 rounded-lg text-lg font-medium border-2 border-dashed hover:bg-lime-200 cursor-pointer"> Aquí puedes agregar tus preguntas de alternativa.</p>
                <p className="text-gray-700 bg-amber-50 p-2 rounded-lg text-lg font-medium border-2 border-dashed  hover:bg-lime-200 cursor-pointer">Puedes elegir entre varias opciones.</p>
                <p className="text-gray-700 bg-amber-50 p-2 rounded-lg text-lg font-medium border-2 border-dashed  hover:bg-lime-200 cursor-pointer">Selecciona la respuesta correcta.</p>
                <p className="text-gray-700 bg-amber-50 p-2 rounded-lg text-lg font-medium border-2 border-dashed  hover:bg-lime-200 cursor-pointer">Selecciona la respuesta correcta.</p>
            </div>

            <div className='flex p-2 gap-8 items-center justify-center' >
                <img src={img} alt="" className=' bg-amber-50 rounded-lg p-4 mt-4 shadow-2xl shadow-gray-500 rotate-2' />
                <div>
                    <p className='text-center bg-lime-600 w-1/3 mx-auto rounded-2xl uppercase p-2 my-4 font-black text-xl text-amber-50' >Correcto!!</p>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perspiciatis, accusamus vel. Nam placeat doloribus porro repudiandae asperiores ex odit repellat corporis adipisci necessitatibus architecto quam, blanditiis labore excepturi laborum omnis repellendus dolor in provident reiciendis. Mollitia nesciunt laudantium illum dicta, laboriosam optio, voluptates voluptate, exercitationem iste repellendus quos reprehenderit aliquid?</p>
                </div>
            </div>
        </div>

    )

}