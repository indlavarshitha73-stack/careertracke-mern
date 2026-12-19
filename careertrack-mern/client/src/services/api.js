import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  timeout: 12000,
  headers: { "Content-Type": "application/json" }
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("careertrack_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
export function readableError(error) {
  return error.response?.data?.message || (error.code === "ECONNABORTED"
    ? "The server took too long to respond."
    : "Could not connect to the server. Check that the backend is running.");
}
export const authApi = {
  register: data => api.post("/auth/register", data),
  login: data => api.post("/auth/login", data),
  profile: () => api.get("/auth/profile"),
  updateProfile: data => api.put("/auth/profile", data)
};
export const applicationApi = {
  list: params => api.get("/applications", { params }),
  get: id => api.get(`/applications/${id}`),
  create: data => api.post("/applications", data),
  update: (id, data) => api.put(`/applications/${id}`, data),
  remove: id => api.delete(`/applications/${id}`),
  stats: () => api.get("/applications/stats/summary")
};
