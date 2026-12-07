"use client"
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap-icons/font/bootstrap-icons.css"


const AboutSection = () => {
  const features = [
    {
      icon: "star-fill",
      title: "HAUTE QUALITÉ",
      description: "Notre équipe dévouée est là pour rendre votre séjour agréable et mémorable.",
    },
    {
      icon: "geo-alt-fill",
      title: "EMPLACEMENT IDÉAL",
      description: "Profitez de nos chambres spacieuses et de nos installations modernes pour votre confort.",
    },
    {
      icon: "moon-stars-fill",
      title: "TRANQUILLITÉ ASSURÉE",
      description: "Découvrez les attractions locales, accessibles en quelques minutes sans délai.",
    },
    {
      icon: "calendar-x-fill",
      title: "ANNULATION GRATUITE",
      description: "Modifiez et annulez vos réservations sans frais dans un délai défini.",
    },
    {
      icon: "credit-card-fill",
      title: "OPTIONS DE PAIEMENT",
      description: "Choisissez le paiement qui vous convient, le paiement est en ligne!",
    },
    {
      icon: "gift-fill",
      title: "OFFRES SPÉCIALES",
      description: "Bénéficiez de meilleurs tarifs et de promotions spéciales pour tous.",
    },
  ]

  return (
    <section
      className="py-5"
      id="about"
      style={{
        backgroundColor: "#fff",
        backgroundImage:
          "linear-gradient(rgba(255,255,255,0.95), rgba(255,255,255,0.95)), url('https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=2080&auto=format&fit=crop')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="container py-5">
        <div className="row align-items-center">
          <div className="col-lg-6 mb-5 mb-lg-0">
            <div
              style={{
                position: "relative",
                borderRadius: "15px",
                overflow: "hidden",
                boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
              }}
            >
              <img
                src="https://sjc.microlink.io/wqorKDJzOGs0KYL1p97Ju8opxd39iA4sz3mhsMOXtLAhryAeGyAgpEos23PFvLJyPQV5a-0QB1Fc9ahjinyD1w.jpeg"
                alt="Hôtel Atlas Royal"
                className="img-fluid"
                style={{ borderRadius: "15px" }}
              />
              <div
                style={{
                  position: "absolute",
                  bottom: "30px",
                  right: "30px",
                  backgroundColor: "#d4af37",
                  color: "white",
                  padding: "20px 30px",
                  borderRadius: "10px",
                  fontFamily: "Playfair Display, serif",
                  boxShadow: "0 10px 20px rgba(0,0,0,0.2)",
                }}
              >
                <div style={{ fontSize: "2.5rem", fontWeight: "bold" }}>15+</div>
                <div>Années d'expérience</div>
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <h6
              className="text-uppercase mb-2"
              style={{
                color: "#d4af37",
                fontWeight: "600",
                letterSpacing: "2px",
              }}
            >
              À PROPOS DE NOUS
            </h6>
            <h2
              className="mb-4"
              style={{
                fontFamily: "Playfair Display, serif",
                color: "#0c3b5e",
                fontSize: "2.5rem",
                fontWeight: "bold",
              }}
            >
              Bienvenue au Atlas Royal
            </h2>

            <div
              className="mb-4"
              style={{
                width: "80px",
                height: "3px",
                background: "linear-gradient(to right, #d4af37, transparent)",
              }}
            ></div>

            <p className="lead mb-4" style={{ color: "#555" }}>
              Bienvenue au <strong>Atlas Royal</strong>, où le luxe rencontre le confort. Situé au cœur d'une
              destination à couper le souffle, l'Hôtel Atlas Royal est plus qu'un simple lieu de séjour : c'est une véritable
              invitation au raffinement et à la sérénité.
            </p>

            <p className="mb-4" style={{ color: "#666" }}>
              Dès votre arrivée, vous serez accueilli dans un cadre élégant où chaque détail a été soigneusement pensé
              pour offrir à nos clients une expérience exceptionnelle. Notre engagement envers l'excellence se reflète
              dans chaque aspect de notre service.
            </p>

            <div className="row g-4 mb-4">
              {["Chambres luxueuses", "Restaurant gastronomique", "Spa & bien-être", "Salles de conférence"].map(
                (item, index) => (
                  <div className="col-md-6" key={index}>
                    <div className="d-flex align-items-center">
                      <i className="bi bi-check-circle-fill me-2" style={{ color: "#d4af37", fontSize: "1.2rem" }}></i>
                      <span style={{ color: "#0c3b5e", fontWeight: "500" }}>{item}</span>
                    </div>
                  </div>
                ),
              )}
            </div>

            <a
              href="#contact"
              className="btn py-3 px-4 contact-btn"
              style={{
                backgroundColor: "#d4af37",
                color: "white",
                borderRadius: "8px",
                fontWeight: "500",
                transition: "all 0.3s ease",
              }}
            >
              <i className="bi bi-telephone me-2"></i>
              Nous contacter
            </a>
          </div>
        </div>

        <div className="row mt-5 pt-5 g-4">
          {features.map((feature, index) => (
            <div className="col-lg-4 col-md-6" key={index}>
              <div
                className="p-4 h-100 feature-card"
                style={{
                  backgroundColor: "white",
                  borderRadius: "15px",
                  boxShadow: "0 5px 15px rgba(0,0,0,0.05)",
                  transition: "all 0.3s ease",
                }}
              >
                <div
                  className="d-inline-flex align-items-center justify-content-center mb-4"
                  style={{
                    width: "70px",
                    height: "70px",
                    backgroundColor: "rgba(12, 59, 94, 0.1)",
                    borderRadius: "50%",
                  }}
                >
                  <i className={`bi bi-${feature.icon}`} style={{ color: "#d4af37", fontSize: "1.8rem" }}></i>
                </div>
                <h5
                  className="mb-3"
                  style={{
                    color: "#0c3b5e",
                    fontWeight: "600",
                  }}
                >
                  {feature.title}
                </h5>
                <p className="text-muted mb-0">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .contact-btn:hover {
          background-color: #d4af37 !important;
        }
        
        .feature-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 15px 30px rgba(0,0,0,0.1);
        }
      `}</style>
    </section>
  )
}

export default AboutSection
