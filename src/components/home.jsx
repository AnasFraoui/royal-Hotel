"use client"
import { useState, useEffect } from "react"
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap-icons/font/bootstrap-icons.css"

const HomeSection = () => {
  // Tableau d'images d'hôtel de luxe
  const backgroundImages = [
    "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=2080&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=2070&auto=format&fit=crop",
  ]

  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined
    const interval = window.setInterval(() => {
      setCurrentImageIndex((index) => (index + 1) % backgroundImages.length)
    }, 5000)
    return () => window.clearInterval(interval)
  }, [backgroundImages.length])

  const goToImage = (index) => setCurrentImageIndex(index)

  return (
    <section
      className="position-relative d-flex align-items-center justify-content-center"
      id="home"
      style={{
        minHeight: "100vh",
        overflow: "hidden",
      }}
    >
      {/* Image d'arrière-plan actuelle */}
      <div
        className="position-absolute top-0 start-0 w-100 h-100 transition-bg"
        style={{
          backgroundImage: `url('${backgroundImages[currentImageIndex]}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          transition: "opacity 1s ease-in-out",
          opacity: 1,
          zIndex: 1,
        }}
      ></div>

      {/* Image d'arrière-plan suivante (pour la transition) */}
      <div
        className="position-absolute top-0 start-0 w-100 h-100 transition-bg"
        style={{
          backgroundImage: `url('${backgroundImages[(currentImageIndex + 1) % backgroundImages.length]}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          transition: "opacity 1s ease-in-out",
          opacity: 0,
          zIndex: 0,
        }}
      ></div>

      {/* Superposition de dégradé plus foncé pour améliorer la lisibilité du texte */}
      <div
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{
          background: "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.7))",
          zIndex: 2,
        }}
      ></div>

      {/* Contenu principal centré */}
      <div className="container position-relative text-center" style={{ zIndex: 3 }}>
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div
              className="mb-3 d-inline-block px-3 py-1"
              style={{
                backgroundColor: "#d4af37",
                color: "white",
                borderRadius: "30px",
                fontSize: "0.9rem",
                fontWeight: "500",
              }}
            >
              HÔTEL DE LUXE À OUARZAZATE
            </div>

            <h1
              className="mb-3"
              style={{
                fontFamily: "Playfair Display, serif",
                color: "white",
                fontSize: "4rem",
                fontWeight: "bold",
                textShadow: "0 2px 10px rgba(0,0,0,0.3)",
              }}
            >
              Une Expérience Inoubliable
            </h1>

            <div
              className="mb-4 mx-auto"
              style={{
                width: "80px",
                height: "3px",
                background: "linear-gradient(to right, transparent, #d4af37, transparent)",
              }}
            ></div>

            <p
              className="lead mb-5 mx-auto"
              style={{
                color: "rgba(255, 255, 255, 0.9)",
                maxWidth: "800px",
                fontSize: "1.2rem",
                textShadow: "0 1px 3px rgba(0,0,0,0.3)",
              }}
            >
              Avec une architecture époustouflante, des chambres luxueuses et des équipements de classe mondiale, notre
              hôtel est conçu pour ceux qui recherchent sophistication et détente.
            </p>

            <div className="d-flex flex-wrap justify-content-center gap-4 mb-5">
              <div
                className="d-flex align-items-center p-3"
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.15)",
                  backdropFilter: "blur(10px)",
                  borderRadius: "10px",
                  color: "white",
                }}
              >
                <i className="bi bi-star-fill me-2" style={{ color: "#d4af37", fontSize: "1.2rem" }}></i>
                <div>
                  <h6 className="mb-0" style={{ color: "white", fontWeight: "600" }}>
                    5 Étoiles
                  </h6>
                  <small style={{ color: "rgba(255, 255, 255, 0.7)" }}>Service d'excellence</small>
                </div>
              </div>

              <div
                className="d-flex align-items-center p-3"
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.15)",
                  backdropFilter: "blur(10px)",
                  borderRadius: "10px",
                  color: "white",
                }}
              >
                <i className="bi bi-geo-alt-fill me-2" style={{ color: "#d4af37", fontSize: "1.2rem" }}></i>
                <div>
                  <h6 className="mb-0" style={{ color: "white", fontWeight: "600" }}>
                    Emplacement Idéal
                  </h6>
                  <small style={{ color: "rgba(255, 255, 255, 0.7)" }}>Centre-ville</small>
                </div>
              </div>
            </div>

            <div className="d-flex justify-content-center gap-3">
              <a
                href="#room"
                className="btn py-3 px-4"
                style={{
                  backgroundColor: "#d4af37",
                  color: "white",
                  borderRadius: "8px",
                  fontWeight: "500",
                  transition: "all 0.3s ease",
                  minWidth: "200px",
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = "rgba(255, 255, 255, 0.2)"
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = "#d4af37"
                }}
              >
                <i className="bi bi-building me-2"></i>
                Découvrir nos chambres
              </a>

              <a
                href="#contact"
                className="btn py-3 px-4"
                style={{
                  backgroundColor: "#d4af37",
                  color: "white",
                  border: "1px solid white",
                  borderRadius: "8px",
                  fontWeight: "500",
                  transition: "all 0.3s ease",
                  minWidth: "200px",
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = "rgba(255, 255, 255, 0.2)"
                  e.target.style.color = "white"
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = "#d4af37"
                  e.target.style.color = "white"
                }}
              >
                <i className="bi bi-telephone me-2"></i>
                Nous contacter
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Indicateurs de carrousel */}
      <div className="position-absolute bottom-0 start-0 w-100 text-center pb-5" style={{ zIndex: 3 }}>
        <div className="d-flex justify-content-center gap-2 mb-4">
          {backgroundImages.map((_, index) => (
            <button
              key={index}
              onClick={() => goToImage(index)}
              aria-pressed={index === currentImageIndex}
              className="btn p-0"
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "50%",
                backgroundColor: index === currentImageIndex ? "#d4af37" : "rgba(255, 255, 255, 0.5)",
                border: "none",
                transition: "all 0.3s ease",
              }}
              aria-label={`Image ${index + 1}`}
            ></button>
          ))}
        </div>
        <a
          href="#room"
          className="text-white"
          style={{
            display: "inline-block",
            animation: "bounce 2s infinite",
          }}
        >
          <i className="bi bi-chevron-down" style={{ fontSize: "2rem" }}></i>
        </a>
      </div>

      
      <style>{`
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% {
            transform: translateY(0);
          }
          40% {
            transform: translateY(-20px);
          }
          60% {
            transform: translateY(-10px);
          }
        }
        
        .transition-bg {
          will-change: opacity;
        }
      `}
    </style>
    </section>
  )
}

export default HomeSection
