import axios from "axios";
import { demoAdapter } from "./demoBackend";

// Mode démo (par défaut) : aucun serveur nécessaire. Pour utiliser le vrai back-end Laravel,
// définissez VITE_API_URL (ex. http://localhost:8000/api) dans un fichier .env.local.
const API_URL = import.meta.env.VITE_API_URL;

const api = axios.create({
  baseURL: API_URL || "/api",
  ...(API_URL ? {} : { adapter: demoAdapter }),
  headers: { "Content-Type": "application/json", Accept: "application/json" },
  withCredentials: Boolean(API_URL),
});

api.interceptors.request.use(
  (config) => {
    const token = window.localStorage.getItem("token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error),
);

const unwrapCollection = (payload) => {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.data)) return payload.data;
  return [];
};

export const login = async (credentials) => (await api.post("/login", credentials)).data;
export const signup = async (userData) => (await api.post("/signup", userData)).data;
export const getRooms = async () => unwrapCollection((await api.get("/rooms")).data);
export const createReservation = async (reservationData) => (await api.post("/reservations", reservationData)).data;
export const confirmReservation = async (id, paymentDetails) =>
  (await api.post(`/reservations/${id}/confirm`, paymentDetails)).data;
export const getAdminSummary = async () => {
  const data = (await api.get("/admin/summary")).data;
  return data?.data ?? data;
};
export const getAllReservations = async () => unwrapCollection((await api.get("/admin/reservations")).data);
export const getAdminUsers = async () => unwrapCollection((await api.get("/admin/users")).data);
export const updateReservationStatus = async (id, newStatus) =>
  (await api.patch(`/admin/reservations/${id}/status`, { status: newStatus })).data;

export default api;
