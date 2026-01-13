//Ejercicio 7 de Custom Hooks - useFetch
import { useEffect, useState } from "react";
import axios from "axios";

const useFetch = <T,>(url: string) => {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await axios.get(url, {
          signal: controller.signal,
        });

        setData(response.data);
      } catch (err: any) {
        if (err.name !== "CanceledError") {
          setError("Error al obtener los datos");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    // limpieza del efecto para la cancelación de la petición
    return () => {
      controller.abort();
    };
  }, [url]);

  return { data, loading, error };
};

export default useFetch;
