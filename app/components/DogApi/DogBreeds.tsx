import { useEffect, useState } from "react"; //importamos los hooks de React
import "./DogBreedsStyle.css"; //importamos el archivo de estilos

//
const DogBreeds = () => {
  const [breeds, setBreeds] = useState<string[]>([]); 
  const [loading, setLoading] = useState<boolean>(true);

  //se ejecuta cuando el componente aparece en pantalla
  useEffect(() => {

    //funcion para obtener las razas de perros
    const fetchBreeds = async () => {
      try {
        const response = await fetch(
          "https://dog.ceo/api/breeds/list/all"
        );
        const data = await response.json(); //convertimos la respuesta a JSON

        // Obtenemos las llaves del objeto message que son las razas
        const breedsList = Object.keys(data.message); //se convierte el objeto data en un array de strings
        setBreeds(breedsList); //actualizamos el estado con las razas obtenidas osea la variable breedsList se asigna a breeds
      } catch (error) {
        console.error("Error al obtener las razas", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBreeds(); //llamamos a la funcion para obtener las razas
  }, []); 

  //lo que se muestra en pantalla
  return (
    <section>
        <h2 className="text-2xl font-bold text-center">Lista de Razas de Perros</h2>
        <hr />

        {loading ? (
            <p className="message-loading">Cargando razas...</p>
        ) : (
            <ul className="breeds-list">
                {/* Map se usa para recorrer el array de razas y crear elementos li para cada raza */}
                {breeds.map((breed) => ( 
                    // key se usa para que React identifique cada elemento de la lista de manera unica
                    <li key={breed}>{breed}</li> 
                ))}
            </ul>
        )}
    </section>
  );
};

export default DogBreeds;
