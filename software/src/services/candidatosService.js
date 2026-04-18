const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

export const getCandidatos = async () => {
  // return await fetch(`${BASE_URL}/candidatos`).then(r => r.json());
  return [];
};

export const crearCandidato = async (data) => {
  // const formData = new FormData();
  // Object.entries(data).forEach(([k, v]) => formData.append(k, v));
  // return await fetch(`${BASE_URL}/candidatos`, { method: "POST", body: formData }).then(r => r.json());
  return { id: Date.now(), ...data };
};

export const editarCandidato = async (id, data) => {
  // const formData = new FormData();
  // Object.entries(data).forEach(([k, v]) => formData.append(k, v));
  // return await fetch(`${BASE_URL}/candidatos/${id}`, { method: "PUT", body: formData }).then(r => r.json());
  return { id, ...data };
};

export const eliminarCandidato = async (id) => {
  // return await fetch(`${BASE_URL}/candidatos/${id}`, { method: "DELETE" }).then(r => r.json());
  return { success: true };
};