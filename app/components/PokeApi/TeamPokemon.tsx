import { useEffect, useState } from "react";
import useFetch from "../../hooks/useFetch";

type PokemonCard = {
    id: number;
    name: string;
    image: string;
};

type PokemonListResponse = {
    results: {
        name: string;
        url: string;
    }[];
};

const TeamPokemon = () => {
    // Estado de paginación
    const [offset, setOffset] = useState<number>(0);
    // Equipo Pokémon
    const [team, setTeam] = useState<PokemonCard[]>([]);
    const [message, setMessage] = useState<string>("");

    //Fetch que depende del offset
    const { data, loading, error } = useFetch<PokemonListResponse>(
        `https://pokeapi.co/api/v2/pokemon?offset=${offset}&limit=${20}`
    );

    // Limpia el mensaje después de 3 segundos
    useEffect(() => {
        if (!message) return;
        const timer = setTimeout(() => setMessage(""), 3000);
        return () => clearTimeout(timer);
    }, [message]);

    // Cargar equipo desde localStorage
    useEffect(() => {
        const storedTeam = localStorage.getItem("pokemon-team");
        if (storedTeam) {
            setTeam(JSON.parse(storedTeam));
        }
    }, []);

    // Guarda el equipo en localStorage
    useEffect(() => {
        //JSON stringify convierte el array en string para guardarlo en localStorage
        localStorage.setItem("pokemon-team", JSON.stringify(team));
    }, [team]);

    // Captura el Pokémon
    const handleCapture = (pokemon: PokemonCard) => {
        if (team.length >= 6) {
            setMessage("¡Tu equipo ya está completo!");
            return;
        }
        // Evita duplicados en el equipo
        if (team.some((p) => p.id === pokemon.id)) {
            setMessage("¡Ya tienes este Pokémon en tu equipo!");
            return;
        }

        // Añade el Pokémon al equipo
        setTeam([...team, pokemon]);
        setMessage(`¡Has capturado a ${pokemon.name}!`);
    };

    if (loading) {
        return <p className="text-center">Cargando Pokémon...</p>;
    }

    if (error) {
        return <p className="text-center text-red-600">{error}</p>;
    }

    // Mapea los datos para crear las tarjetas de Pokémon
    const pokemons: PokemonCard[] =
        data?.results.map((pokemon, index) => {
            const id = offset + index + 1; // ID del Pokémon, basado en el offset y el índice actual del mapeo

            // Construye la URL de la imagen usando el ID
            return {
                id,
                name: pokemon.name,
                image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`,
            };
        }) || [];

    return (
        <section className="p-6 space-y-10">
            {/* EQUIPO */}
            <div>
                <h2 className="text-2xl font-bold mb-4">
                    Mi Equipo Pokémon ({team.length}/6)
                </h2>

                {team.length === 0 && (
                    <p className="text-gray-600">Aún no has capturado Pokémon.</p>
                )}

                <div className="flex gap-4 flex-wrap">
                    {team.map((pokemon) => (
                        <div
                            key={pokemon.id}
                            className="bg-blue-100 p-3 rounded text-center"
                        >
                            <img
                                src={pokemon.image}
                                alt={pokemon.name}
                                className="w-16 h-16 mx-auto"
                            />
                            <p className="capitalize text-sm font-medium">{pokemon.name}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* MENSAJE */}
            {message && (
                <div className="mb-4 text-center">
                    <p className="inline-block px-4 py-2 bg-green-100 text-green-700 rounded">
                        {message}
                    </p>
                </div>
            )}

            {/* GALERÍA */}
            <div>
                <h2 className="text-3xl font-bold mb-4 text-center">
                    Galería de Pokémon
                </h2>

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

                            <h3 className="capitalize font-semibold mt-2">
                                #{pokemon.id} {pokemon.name}
                            </h3>

                            <button
                                onClick={() => handleCapture(pokemon)}
                                disabled={team.length >= 6}
                                className="mt-3 px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600 disabled:bg-gray-400"
                            >
                                Capturar
                            </button>
                        </div>
                    ))}
                </div>

                {/* PAGINACIÓN */}
                <div className="flex justify-between mt-6">
                    <button
                        onClick={() => setOffset(offset - 20)}
                        disabled={offset === 0}
                        className={`px-4 py-2 rounded ${offset === 0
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
            </div>
        </section>
    );
};

export default TeamPokemon;
