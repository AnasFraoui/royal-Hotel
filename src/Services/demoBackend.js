/**
 * FAUX BACK-END DE DÉMONSTRATION
 * ------------------------------
 * Remplace l'API Laravel : toutes les « requêtes » sont traitées dans le navigateur
 * et les données sont conservées dans le localStorage du visiteur (jamais envoyées
 * sur Internet). Toutes les données sont FICTIVES.
 * Les mots de passe ci-dessous n'existent que pour la démo.
 */
import { AxiosError } from "axios";

const DB_KEY = "royal_demo_db_v1";
const img = (n) => `${import.meta.env.BASE_URL}images/room${n}.jpg`;

const ROOMS = [
  { id: 1, title: "Suite Royale", image: img(1), price: 1999, type: "suite", capacity: 4, features: ["Vue panoramique", "Jacuzzi privé", "Salon séparé"] },
  { id: 2, title: "Chambre Supérieure", image: img(2), price: 1299, type: "superior", capacity: 2, features: ["Lit king size", "Vue sur le jardin", "Petit-déjeuner"] },
  { id: 3, title: "Chambre Familiale", image: img(3), price: 1599, type: "family", capacity: 4, features: ["Deux grands lits", "Espace salon", "Wi-Fi gratuit"] },
  { id: 4, title: "Chambre Standard", image: img(4), price: 799, type: "standard", capacity: 2, features: ["Lit double", "Climatisation", "Wi-Fi gratuit"] },
  { id: 5, title: "Chambre Économique", image: img(5), price: 499, type: "economy", capacity: 2, features: ["Lit double", "Salle de bain privée", "Wi-Fi gratuit"] },
  { id: 6, title: "Suite Junior", image: img(6), price: 1699, type: "suite", capacity: 3, features: ["Coin salon", "Balcon", "Minibar"] },
  { id: 7, title: "Villa Oasis", image: img(7), price: 3499, type: "villa", capacity: 6, features: ["Piscine privée", "Jardin", "Cuisine équipée"] },
  { id: 8, title: "Chambre Supérieure Vue Atlas", image: img(8), price: 1399, type: "superior", capacity: 2, features: ["Vue sur l'Atlas", "Lit king size", "Machine à café"] },
  { id: 9, title: "Chambre Standard Twin", image: img(9), price: 849, type: "standard", capacity: 2, features: ["Deux lits simples", "Climatisation", "Bureau"] },
];

const USERS = [
  { id: 1, name: "Administrateur Démo", email: "admin@demo.com", password: "admin123", role: "admin" },
  { id: 2, name: "Client Démo", email: "client@demo.com", password: "client123", role: "client" },
  { id: 3, name: "Salma Benali", email: "salma@demo.com", password: "demo1234", role: "client" },
  { id: 4, name: "Youssef Amrani", email: "youssef@demo.com", password: "demo1234", role: "client" },
];

const day = (offset) => new Date(Date.now() + offset * 86400000).toISOString().slice(0, 10);

const RESERVATIONS = [
  { id: 1, room_id: 1, guest_name: "Salma Benali", guest_email: "salma@demo.com", guest_phone: "0600000001", check_in: day(3), check_out: day(6), adults: 2, children: 1, total_price: 5997, status: "confirmed", payment_method: "demo" },
  { id: 2, room_id: 4, guest_name: "Youssef Amrani", guest_email: "youssef@demo.com", guest_phone: "0600000002", check_in: day(8), check_out: day(10), adults: 2, children: 0, total_price: 1598, status: "pending", payment_method: "cash" },
  { id: 3, room_id: 7, guest_name: "Client Démo", guest_email: "client@demo.com", guest_phone: "0600000003", check_in: day(-6), check_out: day(-3), adults: 4, children: 2, total_price: 10497, status: "completed", payment_method: "demo" },
  { id: 4, room_id: 2, guest_name: "Salma Benali", guest_email: "salma@demo.com", guest_phone: "0600000001", check_in: day(14), check_out: day(16), adults: 2, children: 0, total_price: 2598, status: "cancelled", payment_method: "cash" },
];

const load = () => {
  try {
    const db = JSON.parse(localStorage.getItem(DB_KEY));
    if (db?.users && db?.reservations) return db;
  } catch { /* données corrompues : on repart de zéro */ }
  return { users: USERS, reservations: RESERVATIONS };
};
const save = (db) => localStorage.setItem(DB_KEY, JSON.stringify(db));

/** Réinitialise toutes les données de démo (bouton « Réinitialiser » de l'admin). */
export const resetDemoData = () => localStorage.removeItem(DB_KEY);

const publicUser = ({ password: _p, ...user }) => user; // eslint-disable-line no-unused-vars
const withRoom = (r) => ({ ...r, room: ROOMS.find((room) => room.id === r.room_id) ?? null });

class HttpError extends Error {
  constructor(status, message, errors) {
    super(message);
    this.status = status;
    this.body = { message, ...(errors ? { errors } : {}) };
  }
}

const currentUser = (config, db) => {
  const header = config.headers?.Authorization ?? config.headers?.get?.("Authorization") ?? "";
  const id = Number(String(header).replace("Bearer demo-token-", ""));
  return db.users.find((u) => u.id === id) ?? null;
};
const requireUser = (config, db, role) => {
  const user = currentUser(config, db);
  if (!user) throw new HttpError(401, "Session expirée. Veuillez vous reconnecter.");
  if (role && user.role !== role) throw new HttpError(403, "Accès réservé à l'administrateur.");
  return user;
};

const ROUTES = [
  ["POST", /^\/login$/, ({ body, db }) => {
    const user = db.users.find((u) => u.email.toLowerCase() === String(body.email ?? "").trim().toLowerCase());
    if (!user || user.password !== body.password) throw new HttpError(401, "Email ou mot de passe incorrect.");
    return { token: `demo-token-${user.id}`, user: publicUser(user) };
  }],
  ["POST", /^\/signup$/, ({ body, db }) => {
    const email = String(body.email ?? "").trim().toLowerCase();
    if (!body.name || !email || !body.password) throw new HttpError(422, "Veuillez remplir tous les champs.");
    if (String(body.password).length < 6) throw new HttpError(422, "Le mot de passe doit contenir au moins 6 caractères.");
    if (db.users.some((u) => u.email.toLowerCase() === email)) throw new HttpError(422, "Cet email est déjà utilisé.");
    const user = { id: Math.max(...db.users.map((u) => u.id)) + 1, name: String(body.name).trim(), email, password: body.password, role: "client" };
    db.users.push(user);
    return { token: `demo-token-${user.id}`, user: publicUser(user), __save: true };
  }],
  ["GET", /^\/rooms$/, () => ROOMS],
  ["POST", /^\/reservations$/, ({ body, db, config }) => {
    requireUser(config, db);
    const room = ROOMS.find((r) => r.id === Number(body.room_id));
    if (!room) throw new HttpError(404, "Chambre introuvable.");
    if (!body.check_in || !body.check_out || body.check_out <= body.check_in) throw new HttpError(422, "Dates invalides.");
    const overlap = db.reservations.some((r) => r.room_id === room.id && ["pending", "confirmed"].includes(r.status) && r.check_in < body.check_out && r.check_out > body.check_in);
    if (overlap) throw new HttpError(422, "Cette chambre est déjà réservée pour ces dates.");
    const reservation = { ...body, id: Math.max(0, ...db.reservations.map((r) => r.id)) + 1, room_id: room.id, status: "pending" };
    db.reservations.push(reservation);
    return { message: "Réservation créée.", reservation, __save: true };
  }],
  ["POST", /^\/reservations\/(\d+)\/confirm$/, ({ match, body, db, config }) => {
    requireUser(config, db);
    const reservation = db.reservations.find((r) => r.id === Number(match[1]));
    if (!reservation) throw new HttpError(404, "Réservation introuvable.");
    Object.assign(reservation, { status: "confirmed", payment_method: body.payment_method ?? "demo", payment_id: body.payment_id ?? "DEMO" });
    return { message: "Réservation confirmée.", reservation, __save: true };
  }],
  ["GET", /^\/admin\/summary$/, ({ db, config }) => {
    requireUser(config, db, "admin");
    const today = day(0);
    const reserved = new Set(db.reservations.filter((r) => ["pending", "confirmed"].includes(r.status) && r.check_in <= today && r.check_out > today).map((r) => r.room_id));
    return { totalRooms: ROOMS.length, reservedRooms: reserved.size, availableRooms: ROOMS.length - reserved.size };
  }],
  ["GET", /^\/admin\/reservations$/, ({ db, config }) => {
    requireUser(config, db, "admin");
    return [...db.reservations].sort((a, b) => b.id - a.id).map(withRoom);
  }],
  ["PATCH", /^\/admin\/reservations\/(\d+)\/status$/, ({ match, body, db, config }) => {
    requireUser(config, db, "admin");
    if (!["pending", "confirmed", "cancelled", "completed"].includes(body.status)) throw new HttpError(422, "Statut invalide.");
    const reservation = db.reservations.find((r) => r.id === Number(match[1]));
    if (!reservation) throw new HttpError(404, "Réservation introuvable.");
    reservation.status = body.status;
    return { message: "Statut mis à jour.", reservation: withRoom(reservation), __save: true };
  }],
  ["GET", /^\/admin\/users$/, ({ db, config }) => {
    requireUser(config, db, "admin");
    return db.users.map(publicUser);
  }],
];

/** Adaptateur axios : traite la requête localement au lieu d'appeler un serveur. */
export const demoAdapter = async (config) => {
  await new Promise((resolve) => setTimeout(resolve, 250)); // petite latence réaliste
  const path = String(config.url ?? "").replace(config.baseURL ?? "", "").split("?")[0];
  const method = String(config.method ?? "get").toUpperCase();
  let body = {};
  if (typeof config.data === "string") { try { body = JSON.parse(config.data); } catch { body = {}; } }
  else if (config.data) body = config.data;

  const respond = (status, data) => ({ data, status, statusText: String(status), headers: {}, config, request: {} });
  try {
    const route = ROUTES.find(([m, re]) => m === method && re.test(path));
    if (!route) throw new HttpError(404, "Route introuvable (démo).");
    const db = load();
    const result = route[2]({ body, db, config, match: path.match(route[1]) });
    if (result?.__save) { save(db); delete result.__save; }
    return respond(200, result);
  } catch (error) {
    if (!(error instanceof HttpError)) throw error;
    const response = respond(error.status, error.body);
    throw new AxiosError(error.message, String(error.status), config, {}, response);
  }
};
