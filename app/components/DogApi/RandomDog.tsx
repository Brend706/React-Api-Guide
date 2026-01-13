//Ejercicio 7: Componente de Perrito Aleatorio usando el Custom Hook useFetch
import useFetch from "../../hooks/useFetch";

type DogResponse = {
  message: string;
};

const RandomDog = () => {
  const { data, loading, error } = useFetch<DogResponse>(
    "https://dog.ceo/api/breeds/image/random"
  );

  if (loading) return <p>Cargando...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="p-6 max-w-md mx-auto text-center bg-white rounded shadow cursor-pointer hover:shadow-lg transition-shadow">
    <div className="flex flex-col items-center">
      <h2 className="text-xl font-bold">Perrito Aleatorio</h2>
      <img src={data?.message} alt="Perro" width={300} />
    </div>
    </div>
  );
};

//Ejericio 1: Perrito Aleatorio con useEffect y State
//importacion de hooks de react
// import { useEffect, useState } from "react";

// const RandomDog = () => {
//     //definicion de estados para la imagen y el estado de carga
//     const [image, setImage] = useState<string | null>(null); //inicialmente no hay imagen
//     const [loading, setLoading] = useState<boolean>(true); //true mientras se carga la imagen 

//     //carga la imagen al cargar el componente
//     useEffect(() => {
//         //funcion asincrona para obtener la imagen del perro
//         const fetchDogImage = async () => {
//         try {
//             //se hace la peticion a la API, usando fetch y por defecto el metodo GET
//             const response = await fetch(
//             "https://dog.ceo/api/breeds/image/random"
//             );

//             //se convierte la respuesta a formato JSON
//             const data = await response.json();
//             //se actualiza el estado de la imagen con la URL obtenida
//             setImage(data.message);

//         } catch (error) {
//             console.error("Error al cargar la imagen", error);
//         } finally {
//             setLoading(false); //se indica que la carga ha terminado
//         }
//         };

//         //se llama a la funcion para cargar la imagen
//         fetchDogImage();

//     }, []); //el array vacio indica que se ejecuta solo una vez al montar el componente

//     //lo que renderiza el componente despues de la carga de la imagen en el useEffect
//     return (
//         <div>
//             <h2>Tu perrito aleatorio...</h2>

//             {/*muestra "Cargando..." mientras loading es true*/}
//             {loading && 
//                 <p className="text-gray-500 text-center">
//                     Cargando...
//                 </p>
//             } 

//             {/* si loading es false y hay una imagen, muestra la imagen */}
//             {!loading && image && (
//                 <img src={image} alt="Perro aleatorio" width={300} />
//             )}
//         </div>
//     );
// };

export default RandomDog; //exportacion del componente
