"use client"
import { useState } from "react"
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap-icons/font/bootstrap-icons.css"

const RoomCard = ({ room, onBook }) => {
  const [isHovered, setIsHovered] = useState(false)

 const numericPrice = typeof room.price === "number"
  ? room.price
  : parseInt(String(room.price).match(/\d+/)?.[0] || "0");

  return (
    <div
      className="card border-0 h-100"
      style={{
        borderRadius: "15px",
        overflow: "hidden",
        boxShadow: isHovered ? "0 15px 30px rgba(0, 0, 0, 0.2)" : "0 5px 15px rgba(0, 0, 0, 0.1)",
        transition: "all 0.3s ease",
        transform: isHovered ? "translateY(-10px)" : "translateY(0)",
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div style={{ position: "relative", overflow: "hidden", height: "250px" }}>
        <img
          src={room.image || `${import.meta.env.BASE_URL}images/room1.jpg`}
          className="card-img-top"
          alt={room.title || "Chambre Atlas Royal"}
          loading="lazy"
          decoding="async"
          style={{
            height: "100%",
            width: "100%",
            objectFit: "cover",
            transition: "transform 0.5s ease",
            transform: isHovered ? "scale(1.05)" : "scale(1)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "15px",
            right: "15px",
            backgroundColor: "#d4af37",
            color: "white",
            padding: "8px 15px",
            borderRadius: "30px",
            fontWeight: "bold",
            boxShadow: "0 2px 10px rgba(0,0,0,0.2)",
          }}
        >
          {room.price}
        </div>
      </div>

      <div className="card-body p-4">
        <h5
          className="card-title mb-3"
          style={{
            fontFamily: "Playfair Display, serif",
            color: "#0c3b5e",
            fontSize: "1.4rem",
          }}
        >
          {room.title}
        </h5>

        <div
          className="mb-3"
          style={{
            height: "2px",
            width: "50px",
            background: "linear-gradient(to right, #d4af37, transparent)",
          }}
        ></div>

        <div className="d-flex flex-wrap gap-2 mb-3">
          <span
            className="badge"
            style={{
              backgroundColor: "rgba(12, 59, 94, 0.1)",
              color: "#0c3b5e",
              padding: "6px 10px",
              borderRadius: "5px",
            }}
          >
            <i className="bi bi-people me-1"></i> 2 Adultes
          </span>
          <span
            className="badge"
            style={{
              backgroundColor: "rgba(12, 59, 94, 0.1)",
              color: "#0c3b5e",
              padding: "6px 10px",
              borderRadius: "5px",
            }}
          >
            <i className="bi bi-wifi me-1"></i> Wi-Fi
          </span>
          <span
            className="badge"
            style={{
              backgroundColor: "rgba(12, 59, 94, 0.1)",
              color: "#0c3b5e",
              padding: "6px 10px",
              borderRadius: "5px",
            }}
          >
            <i className="bi bi-tv me-1"></i> TV
          </span>
        </div>

        <p className="card-text text-muted mb-4">
          Profitez d'un séjour luxueux dans notre {room.title.toLowerCase()} avec vue imprenable et équipements premium.
        </p>

        <div className="d-flex justify-content-between align-items-center">
          <div>
            <span className="fs-4 fw-bold" style={{ color: "#d4af37" }}>
              {numericPrice}
            </span>
            <span className="text-muted"> DHS / nuit</span>
          </div>
          <button
            className="btn"
            onClick={onBook}
            style={{
              backgroundColor: "#d4af37",
              color: "white",
              borderRadius: "8px",
              padding: "8px 20px",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = "#0c3b5e"
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = "#d4af37"
            }}
          >
            <i className="bi bi-calendar-check me-2"></i>
            Réserver
          </button>
        </div>
      </div>
    </div>
  )
}

export default RoomCard
