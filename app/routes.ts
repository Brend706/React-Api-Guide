import { type RouteConfig } from "@react-router/dev/routes";

export default [
    
    {
    path: "/",
    file: "./layout/MainLayout.tsx",
    children: [
      {
        path: "dogs/random",
        file: "./components/DogApi/RandomDog.tsx",
      },
      {
        path: "dogs/breeds",
        file: "./components/DogApi/DogBreeds.tsx",
      },
      {
        path: "dogs/breedsfilter",
        file: "./components/DogApi/DogBreedFilter.tsx",
      },
      {
        path: "pokemon/search",
        file: "./components/PokeApi/PokemonSearch.tsx",
      },
      {
        path: "pokemon/gallery",
        file: "./components/PokeApi/PokemonGallery.tsx",
      },
      {
        path: "pokemon/list",
        file: "./components/PokeApi/PokemonList.tsx",
      },
      {
        path: "pokemon/team",
        file: "./components/PokeApi/TeamPokemon.tsx",
      }
    ],
  },
] satisfies RouteConfig;
