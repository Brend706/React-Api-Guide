import { useEffect, useState } from "react";
import axios from "axios";

type Pokemon = {
  name: string;
  url: string;
};

// Componente de lista de Pokémon con paginación
const PokemonList = () => {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [offset, setOffset] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchPokemons = async () => {
      setLoading(true);

      try {
        const response = await axios.get(
          `https://pokeapi.co/api/v2/pokemon?offset=${offset}&limit=20`
        );

        setPokemons(response.data.results);
      } catch (error) {
        console.error("Error al cargar Pokémon", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPokemons();
  }, [offset]);

  return (
    <section className="p-6 max-w-xl mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-center">
        Lista de Pokémons
      </h2>

      {loading && (
        <p className="text-center text-blue-600">
          Cargando Pokémon...
        </p>
      )}

      <ul className="space-y-2 mb-6">
        {pokemons.map((pokemon) => (
          <li
            key={pokemon.name}
            className="p-2 bg-white rounded shadow capitalize"
          >
            {pokemon.name}
          </li>
        ))}
      </ul>

        {/* Botones de paginación, usan datos de offset para navegar
            offset aumenta o disminuye en 20, su valor cambia segun el botón que se presione
            y el useEffect se encarga de actualizar la lista de pokemons
        */}
      <div className="flex justify-between">
        <button
          onClick={() => setOffset(offset - 20)}
        //   si el offset es 0 deshabilitar el boton de anterior
          disabled={offset === 0}
          className={`px-4 py-2 rounded ${
            offset === 0
              ? "bg-gray-300 cursor-not-allowed"
              : "bg-blue-500 text-white hover:bg-blue-600"
          }`}
        >
          Anterior
        </button>

        <button
          onClick={() => setOffset(offset + 20)}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Siguiente
        </button>
      </div>
    </section>
  );
};

export default PokemonList;
