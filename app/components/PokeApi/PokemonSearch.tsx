import { useState } from "react";
import axios from "axios";

// Definición del tipo Pokemon basado en la respuesta de la API
type Pokemon = {
  name: string;
  sprites: {
    front_default: string;
  };
  types: {
    type: {
      name: string;
    };
  }[];
};

const PokemonSearch = () => {
  const [search, setSearch] = useState<string>("");
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async () => {
    if (!search) return; // No hacer nada si el campo de búsqueda está vacío

    const pokemonName = search.toLowerCase();
    setLoading(true); // Indicar que la búsqueda está en curso
    setError(null); // Resetear error
    setPokemon(null); // Resetear pokemon

    try {
        // Hacer la solicitud a la API con axios y su funcion get para obtener los datos del pokemon
      const response = await axios.get<Pokemon>(
        `https://pokeapi.co/api/v2/pokemon/${pokemonName}` //se le pasa el nombre del pokemon a buscar
      );

      setPokemon(response.data); // Guardar los datos del Pokémon en el estado
    } catch {
      setError("Pokémon no encontrado"); // Manejar error si el Pokémon no se encuentra
    } finally {
      setLoading(false); // Indicar que la búsqueda ha finalizado
    }
  };

  return (
    <section className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">
        Buscador de Pokémons
      </h2>

      <div className="flex gap-3 mb-6">
        <input
          type="text"
          placeholder="Ej: pikachu"
          value={search}
          onChange={(e) => setSearch(e.target.value)} // Actualizar la busqueda segun el valor del input
          className="px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-400"
        />

        <button
          onClick={handleSearch} // Llamar a la funcion handleSearch al hacer click
          className="px-5 py-2 bg-red-500 text-white font-semibold rounded-lg hover:bg-red-600 transition"
        >
          Buscar
        </button>
      </div>

      {loading && (
        <p className="text-blue-600 font-medium animate-pulse">
          Cargando Pokémon...
        </p>
      )}

      {/* Mensaje de error si no se encuentra el Pokémon*/}
      {error && (
        <p className="text-red-600 font-semibold mt-4">
          {error}
        </p>
      )}

      {/* tarjeta del pokemon buscado */}
      {pokemon && (
        <div className="mt-6 bg-white rounded-xl shadow-lg p-6 w-72 text-center">
          <h3 className="text-2xl font-bold capitalize mb-3">
            {pokemon.name}
          </h3>

          <img
            src={pokemon.sprites.front_default}
            alt={pokemon.name}
            className="mx-auto w-32 h-32"
          />

          <p className="mt-3 text-gray-700">
            <span className="font-semibold">Tipo:</span>{" "}
            {pokemon.types.map((t) => t.type.name).join(", ")}
          </p>
        </div>
      )}
    </section>
  );
};

export default PokemonSearch;
