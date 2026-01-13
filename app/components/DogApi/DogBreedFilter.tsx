import { useEffect, useState } from "react";
import axios from "axios";

const DogBreedFilter = () => {
  const [breeds, setBreeds] = useState<string[]>([]);
  const [selectedBreed, setSelectedBreed] = useState<string>("");
  const [image, setImage] = useState<string | null>(null);

  // Obtener lista de razas
  useEffect(() => {
    const fetchBreeds = async () => {
      const response = await axios.get(
        "https://dog.ceo/api/breeds/list/all"
      );

      const breedList = Object.keys(response.data.message);
      setBreeds(breedList);
      setSelectedBreed(breedList[0]);
    };

    fetchBreeds();
  }, []);

  // Obtener imagen según la raza seleccionada
  useEffect(() => {
    if (!selectedBreed) return;

    const fetchImage = async () => {
      const response = await axios.get(
        `https://dog.ceo/api/breed/${selectedBreed}/images/random`
      );

      setImage(response.data.message);
    };

    fetchImage();
  }, [selectedBreed]);

  //retornar los que se a mostrara en pantalla
  return (
    <section className="p-6 max-w-md mx-auto text-center">
      <h2 className="text-2xl font-bold mb-4">
        Filtro de Perros por Raza
      </h2>

      <select
        value={selectedBreed}
        onChange={(e) => setSelectedBreed(e.target.value)}
        className="w-full p-2 border rounded mb-4"
      >
        {breeds.map((breed) => (
          <option key={breed} value={breed}>
            {breed}
          </option>
        ))}
      </select>

      {image && (
        <img
          src={image}
          alt={selectedBreed}
          className="mx-auto rounded-lg shadow w-64 h-64 object-cover"
        />
      )}
    </section>
  );
};

export default DogBreedFilter;
