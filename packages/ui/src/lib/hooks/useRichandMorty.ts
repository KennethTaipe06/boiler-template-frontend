import { useEffect, useState } from "react";
import { type Character } from "../types";

export const useRickAndMortyCharacters = () => {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const fetchCharacters = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("https://rickandmortyapi.com/api/character");
      if (!response.ok) {
        throw new Error(`Error: ${response.status}`);
      }
      const data = await response.json();
      setCharacters(data.results);
    } catch (err: any) {
      setError(err.message || "Error al obtener los personajes");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchCharacters();
  }, []);

  return { characters, loading, error, fetchCharacters };
};
