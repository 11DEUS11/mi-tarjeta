import perfil from './assets/img/perfilr.png'; 

function Tarjeta() {
  const nombre = "Amadeus Esparza";
  const profesion = "Desarrollador Web Fullstack"; 
  const mensaje = "¡Bienvenido a mi tarjeta de presentación!";


  return (

    <div className="flex flex-col items-center bg-white p-6 rounded-xl shadow-2xl max-w-2xl mx-auto">         
      
      {/* 3. Centrar el contenido horizontalmente en cualquier tamaño de pantalla (sm:items-center no es necesario con el cambio abajo) */}
      <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-center sm:gap-10"> 
        
        {/* IMAGEN */}
        <img 
          // 4. Aumentar el tamaño de la imagen: 'h-24 w-24' a 'h-40 w-40'
          className="mx-auto block h-40 w-40 rounded-full sm:mx-0 sm:shrink-0" 
          src={perfil} 
          alt={nombre} 
        />
        
        {/* INFORMACIÓN */}
        {/* 5. Centrar el texto en todas las vistas: Cambiamos sm:text-left a text-center */}
        <div className="space-y-3 text-center"> 

          {/* Título: Aumentar texto de 'text-lg' a 'text-2xl' */}
          <p className="text-xl font-bold text-gray-800">{mensaje}</p>
          
          {/* Nombre: Aumentar texto de 'text-lg' a 'text-3xl' */}
          <p className="text-3xl font-extrabold text-black">{nombre}</p>
          
          {/* Profesión: Aumentar texto de 'font-medium' a 'text-xl' */}
          <p className="text-xl font-medium text-gray-500">{profesion}</p>

        </div>
      </div>
    </div>
  );
}

export default Tarjeta;