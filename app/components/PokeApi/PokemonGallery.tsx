//Ejercicio 7: Componente PokemonGallery usando el custom hook useFetch
import useFetch from "../../hooks/useFetch";

//Ejercicio 4: Galeria de Pokemons con promesas en paralelo
import { useEffect, useState } from "react";
import axios from "axios";

// Tipo de datos que usaremos en la galería en cada tarjeta
type PokemonCard = {
  id: number;
  name: string;
  image: string;
};

// Tipo de la respuesta inicial de la API
type PokemonListResponse = {
  results: {
    name: string;
    url: string;
  }[];
};

const PokemonGallery = () => {

  //Ejercicio 7 usando useFetch
  //Primera petición para obtener la lista de Pokémon
  const { data, loading, error } = useFetch<PokemonListResponse>(
    "https://pokeapi.co/api/v2/pokemon?limit=20"
  );
  
  //Mientras carga
  if (loading) {
    return (
      <p className="text-center text-blue-600 font-medium">
        Cargando Pokemons...
      </p>
    );
  }

  //Si hay error
  if (error) {
    return (
      <p className="text-center text-red-600 font-semibold">
        {error}
      </p>
    );
  }

  //Una vez tenemos los datos de la primera petición, hacemos las peticiones en paralelo para obtener los detalles de cada Pokémon
  const pokemons: PokemonCard[] =
    data?.results.map((pokemon, index) => ({
      id: index + 1, // ID aproximado para la card
      name: pokemon.name,
      image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${
        index + 1
      }.png`,
    })) || [];

  //Ejercicio 4
  // Estados, uso de useState
  // const [pokemons, setPokemons] = useState<PokemonCard[]>([]);
  // const [loading, setLoading] = useState<boolean>(true);

  // // useEffect para cargar los datos al montar el componente
  // useEffect(() => {
  //   const fetchPokemons = async () => {
  //     try {
  //       // petición para obtener los primeros 20 Pokemon
  //       const response = await axios.get(
  //         "https://pokeapi.co/api/v2/pokemon?limit=20"
  //       );

  //       const results = response.data.results;

  //       // Segunda petición en paralelo para cada pokemon
  //       const pokemonDetails = await Promise.all(
  //         results.map(async (pokemon: { name: string; url: string }) => {
  //           const res = await axios.get(pokemon.url);

  //           return {
  //             id: res.data.id,
  //             name: res.data.name,
  //             image: res.data.sprites.front_default,
  //           };
  //         })
  //       );

  //       // Guardar en estado
  //       setPokemons(pokemonDetails);
  //     } catch (error) {
  //       console.error("Error al cargar la galería", error);
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   fetchPokemons();
  // }, []);

  return (
    <section className="p-6">
      <h2 className="text-3xl font-bold mb-6 text-center">
        Galería de Pokémon
      </h2>

      {/* {loading && (
        <p className="text-center text-blue-600 font-medium">
          Cargando Pokémon...
        </p>
      )} */}

      {!loading && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {pokemons.map((pokemon) => (
            <div
              key={pokemon.id}
              className="bg-white rounded-lg shadow p-4 text-center"
            >
              <img
                src={pokemon.image}
                alt={pokemon.name}
                className="mx-auto w-24 h-24"
              />

              <h3 className="mt-2 font-semibold capitalize">
                #{pokemon.id} - {pokemon.name}
              </h3>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default PokemonGallery;
