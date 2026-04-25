import { useState, useEffect, useCallback } from "react";
import axios from "axios";

// Requests go to Vite's dev-server proxy (/api/...) which forwards to
// rickandmortyapi.com server-side — no CORS headers needed in the browser.
const BASE_URL = "/api/character";

/**
 * Custom hook to fetch & manage Rick and Morty characters.
 * Handles pagination, status filter, and name filter.
 */
export function useCharacters({ page, status, name }) {
  const [characters, setCharacters] = useState([]);
  const [info, setInfo] = useState(null); // { count, pages, next, prev }
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  //  search by name
  const activeName = name.length === 0 || name.length >= 2 ? name : "";

  const fetchCharacters = useCallback(async () => {
    setLoading(true);
    setError(null);

    const params = { page };
    if (status) params.status = status;
    if (activeName.trim()) params.name = activeName.trim();

    try {
      const { data } = await axios.get(BASE_URL, { params });
      setCharacters(data.results);
      setInfo(data.info);
    } catch (err) {
      if (err.response?.status === 404) {
        // API returns 404 when no characters match — treat as empty result
        setCharacters([]);
        setInfo(null);
      } else {
        setError(err.message || "Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  }, [page, status, activeName]);

  useEffect(() => {
    fetchCharacters();
  }, [fetchCharacters]);

  return { characters, info, loading, error };
}
