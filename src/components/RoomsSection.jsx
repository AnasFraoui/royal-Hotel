import React, { useEffect, useState } from 'react';
import RoomCard from "./roomcard"
import { getRooms } from "../Services/api"
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap-icons/font/bootstrap-icons.css"

const RoomsSection = ({ addToCart }) => {
  // Add these missing state variables
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const [filter, setFilter] = useState("all")
  const [sortBy, setSortBy] = useState("default")
  
  useEffect(() => {
    // Fetch rooms from API
    const fetchRooms = async () => {
      try {
        setLoading(true)
        const data = await getRooms()
        setRooms(data)
      } catch (err) {
        console.error("Error fetching rooms:", err)
        setError("Failed to load rooms")
      } finally {
        setLoading(false)
      }
    }

    fetchRooms()
  }, [])

  // Your hardcoded rooms array
  const hardcodedRooms = [
    { id: 1, title: "Suite Royale", image: `${import.meta.env.BASE_URL}images/room1.jpg`, price: "1999 DHS / nuit", type: "suite", capacity: 4, features: ["Vue panoramique", "Jacuzzi privé", "Salon séparé"] },
    { id: 2, title: "Chambre Supérieure", image: `${import.meta.env.BASE_URL}images/room2.jpg`, price: "1299 DHS / nuit", type: "superior", capacity: 2, features: ["Lit king size", "Vue sur le jardin", "Petit-déjeuner"] },
    { id: 3, title: "Chambre Familiale", image: `${import.meta.env.BASE_URL}images/room3.jpg`, price: "1599 DHS / nuit", type: "family", capacity: 4, features: ["Deux grands lits", "Espace salon", "Wi-Fi gratuit"] },
  ]

  // Use API rooms if available, otherwise use hardcoded rooms
  const displayRooms = rooms.length > 0 ? rooms : hardcodedRooms;

  const filteredRooms = displayRooms.filter((room) => {
    if (filter === "all") return true
    return room.type === filter
  })

 const sortedRooms = [...filteredRooms].sort((a, b) => {
  const priceA = Number(String(a.price).replace(/[^\d]/g, ""));
  const priceB = Number(String(b.price).replace(/[^\d]/g, ""));

  if (sortBy === "price-asc") return priceA - priceB;
  if (sortBy === "price-desc") return priceB - priceA;
  return 0;
});

  // Show loading indicator while fetching
  if (loading) {
    return (
      <section className="py-5" id="room">
        <div className="container py-5 text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3">Chargement des chambres...</p>
        </div>
      </section>
    );
  }

  // Show error message if fetch failed
  if (error && !hardcodedRooms.length) {
    return (
      <section className="py-5" id="room">
        <div className="container py-5 text-center">
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      className="py-5"
      id="room"
      style={{
        backgroundColor: "#f8f9fa",
        backgroundImage: "linear-gradient(rgba(255,255,255,0.9), rgba(255,255,255,0.9)), url('/images/pattern.png')",
      }}
    >
      <div className="container py-5">
        <div className="text-center mb-5">
          <h6 className="text-uppercase mb-2" style={{ color: "#d4af37", fontWeight: "600", letterSpacing: "2px" }}>
            HÉBERGEMENT DE LUXE
          </h6>
          <h2 className="mb-3" style={{ fontFamily: "Playfair Display, serif", color: "#0c3b5e", fontSize: "2.5rem", fontWeight: "bold" }}>
            Nos Chambres & Suites
          </h2>
          <div className="mx-auto mb-4" style={{ width: "80px", height: "3px", background: "linear-gradient(to right, transparent, #d4af37, transparent)" }}></div>
          <p className="text-muted mx-auto" style={{ maxWidth: "700px" }}>
            Découvrez nos chambres et suites élégantes, conçues pour offrir un confort optimal et une expérience
            inoubliable à nos hôtes.
          </p>
        </div>

        <div className="row mb-4">
          <div className="col-md-6 mb-3 mb-md-0">
            <div className="d-flex flex-wrap gap-2">
              {["all", "standard", "superior", "suite", "family", "economy", "villa"].map((type) => (
                <button
                  key={type}
                  className={`btn ${filter === type ? "active" : ""}`}
                  onClick={() => setFilter(type)}
                  style={{
                    backgroundColor: filter === type ? "#0c3b5e" : "white",
                    color: filter === type ? "white" : "#0c3b5e",
                    border: `1px solid ${filter === type ? "#0c3b5e" : "#dee2e6"}`,
                    borderRadius: "30px",
                    padding: "8px 15px",
                    transition: "all 0.3s ease",
                  }}
                >
                  {type === "all"
                    ? "Toutes"
                    : type === "standard"
                    ? "Standard"
                    : type === "superior"
                    ? "Supérieure"
                    : type === "suite"
                    ? "Suite"
                    : type === "family"
                    ? "Familiale"
                    : type === "villa"
                    ? "Villa"
                    : "Économique"}
                </button>
              ))}
            </div>
          </div>
          <div className="col-md-6">
            <div className="d-flex justify-content-md-end">
              <select
                className="form-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                style={{
                  maxWidth: "250px",
                  borderRadius: "30px",
                  padding: "8px 15px",
                  border: "1px solid #dee2e6",
                  color: "#0c3b5e",
                }}
              >
                <option value="default">Trier par</option>
                <option value="price-asc">Prix croissant</option>
                <option value="price-desc">Prix décroissant</option>
              </select>
            </div>
          </div>
        </div>

        <div className="row g-4">
          {sortedRooms.map((room) => (
            <div key={room.id} className="col-lg-4 col-md-6">
              <RoomCard room={room} onBook={() => addToCart(room)} />
            </div>
          ))}
        </div>

        {filteredRooms.length === 0 && (
          <div className="text-center py-5">
            <i className="bi bi-search" style={{ fontSize: "3rem", color: "#d4af37" }}></i>
            <h4 className="mt-3" style={{ color: "#0c3b5e" }}>
              Aucune chambre trouvée
            </h4>
            <p className="text-muted">Veuillez modifier vos critères de recherche.</p>
          </div>
        )}
        {error && <p className="text-center small text-muted mt-3">Affichage des chambres de démonstration : serveur indisponible.</p>}
      </div>
    </section>
  )
}

export default RoomsSection