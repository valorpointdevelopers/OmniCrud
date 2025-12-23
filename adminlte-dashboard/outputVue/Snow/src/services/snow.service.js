import axios from "axios";

const api = axios.create({
   baseURL: import.meta.env.VITE_API_BASE || "http://localhost:8080",
  timeout: 30000,
});

const basePath = "/api/snow";

export default {
  list() { return api.get(`${basePath}/listarsnow`); },
  get(id) { return api.get(`${basePath}/obtenersnow/${id}`); },
  create(data) { return api.post(`${basePath}/crearsnow`, data); },
  update(id, data) { return api.put(`${basePath}/actualizarsnow/${id}`, data); },
  delete(id) { return api.delete(`${basePath}/eliminarsnow/${id}`); }
};