const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

export const getResultados = async (eleccionId) => {
  // return await fetch(`${BASE_URL}/resultados/${eleccionId}`).then(r => r.json());
  return [];
};