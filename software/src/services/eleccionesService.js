const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

// Cuando tengas el backend listo, descomenta el fetch y borra el return falso

export const getElecciones = async () => {
  // return await fetch(`${BASE_URL}/elecciones`).then(r => r.json());
  return []; // datos falsos por ahora
};

export const crearEleccion = async (data) => {
  // return await fetch(`${BASE_URL}/elecciones`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) }).then(r => r.json());
  return { id: Date.now(), ...data };
};

export const editarEleccion = async (id, data) => {
  // return await fetch(`${BASE_URL}/elecciones/${id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) }).then(r => r.json());
  return { id, ...data };
};

export const eliminarEleccion = async (id) => {
  // return await fetch(`${BASE_URL}/elecciones/${id}`, { method: "DELETE" }).then(r => r.json());
  return { success: true };
};

export const toggleEleccion = async (id, activa) => {
  // return await fetch(`${BASE_URL}/elecciones/${id}/toggle`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ activa }) }).then(r => r.json());
  return { success: true };
};