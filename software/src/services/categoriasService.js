const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

export const getCategorias = async () => {
  // return await fetch(`${BASE_URL}/categorias`).then(r => r.json());
  return [];
};

export const crearCategoria = async (data) => {
  // return await fetch(`${BASE_URL}/categorias`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) }).then(r => r.json());
  return { id: Date.now(), ...data };
};

export const editarCategoria = async (id, data) => {
  // return await fetch(`${BASE_URL}/categorias/${id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) }).then(r => r.json());
  return { id, ...data };
};

export const eliminarCategoria = async (id) => {
  // return await fetch(`${BASE_URL}/categorias/${id}`, { method: "DELETE" }).then(r => r.json());
  return { success: true };
};