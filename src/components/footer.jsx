"use client"
import {
  FaWhatsapp,
  FaInstagram,
  FaFacebook,
  FaTwitter,
  FaCcVisa,
  FaCcMastercard,
  FaCcAmex,
  FaCcPaypal,
} from "react-icons/fa"
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap-icons/font/bootstrap-icons.css"

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer id="footer" style={{ backgroundColor: "#0c3b5e", color: "white" }}>
      <div className="container py-5">
        <div className="row g-4">
          <div className="col-lg-4 col-md-6">
            <div className="mb-4">
              <a
                href="#"
                className="d-flex align-items-center text-decoration-none mb-3"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                <span
                  className="me-2"
                  style={{
                    color: "#d4af37",
                    fontSize: "2rem",
                    fontWeight: "bold",
                  }}
                >
                  ℛ
                </span>
                <span
                  style={{
                    color: "white",
                    fontSize: "1.8rem",
                    fontWeight: "bold",
                  }}
                >
                  Atlas Royal
                </span>
              </a>
              <p className="text-white-50 mb-4">
                Découvrez l'élégance et le confort dans notre établissement de luxe. Nous nous engageons à vous offrir
                une expérience inoubliable avec un service personnalisé et des installations de premier ordre.
              </p>
              <div className="d-flex gap-3">
                {[
                  { icon: <FaFacebook />, color: "#1877f2" },
                  { icon: <FaInstagram />, color: "#e4405f" },
                  { icon: <FaTwitter />, color: "#1da1f2" },
                  { icon: <FaWhatsapp />, color: "#25d366" },
                ].map((social, index) => (
                  <a
                    key={index}
                    href={social.icon.type === FaFacebook ? "https://facebook.com" : social.icon.type === FaInstagram ? "https://instagram.com" : social.icon.type === FaTwitter ? "https://x.com" : "https://wa.me/212500000000"}
                    aria-label="Réseau social"
                    target="_blank"
                    rel="noreferrer"
                    className="d-inline-flex align-items-center justify-content-center"
                    style={{
                      width: "40px",
                      height: "40px",
                      backgroundColor: "rgba(255, 255, 255, 0.1)",
                      borderRadius: "50%",
                      color: "white",
                      transition: "all 0.3s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.backgroundColor = social.color
                      e.target.style.transform = "translateY(-5px)"
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.backgroundColor = "rgba(255, 255, 255, 0.1)"
                      e.target.style.transform = "translateY(0)"
                    }}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="col-lg-2 col-md-6">
            <h5 className="mb-4" style={{ color: "#d4af37", fontWeight: "600" }}>
              Liens Rapides
            </h5>
            <ul className="list-unstyled">
              {[{ label: "Accueil", id: "home" }, { label: "Chambres", id: "room" }, { label: "À propos", id: "about" }, { label: "Contact", id: "contact" }].map((item, index) => (
                <li key={index} className="mb-2">
                  <a
                    href={`#${item.id}`}
                    className="text-decoration-none text-white-50"
                    style={{ transition: "all 0.3s ease" }}
                    onMouseEnter={(e) => {
                      e.target.style.color = "#d4af37"
                      e.target.style.paddingLeft = "5px"
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.color = "rgba(255, 255, 255, 0.5)"
                      e.target.style.paddingLeft = "0px"
                    }}
                  >
                    <i className="bi bi-chevron-right me-2 small"></i>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-lg-3 col-md-6">
            <h5 className="mb-4" style={{ color: "#d4af37", fontWeight: "600" }}>
              Contactez-nous
            </h5>
            <ul className="list-unstyled">
              <li className="d-flex mb-3">
                <i className="bi bi-geo-alt-fill me-3" style={{ color: "#d4af37" }}></i>
                <span className="text-white-50">Atlas Royal, Avenue Exemple, Maroc (adresse fictive)</span>
              </li>
              <li className="d-flex mb-3">
                <i className="bi bi-telephone-fill me-3" style={{ color: "#d4af37" }}></i>
                <span className="text-white-50">+212 5 00 00 00 00</span>
              </li>
              <li className="d-flex mb-3">
                <i className="bi bi-envelope-fill me-3" style={{ color: "#d4af37" }}></i>
                <span className="text-white-50">contact@atlas-royal.example</span>
              </li>
              <li className="d-flex">
                <i className="bi bi-clock-fill me-3" style={{ color: "#d4af37" }}></i>
                <span className="text-white-50">24h/24, 7j/7</span>
              </li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-6">
            <h5 className="mb-4" style={{ color: "#d4af37", fontWeight: "600" }}>
              Newsletter
            </h5>
            <p className="text-white-50 mb-4">
              Abonnez-vous à notre newsletter pour recevoir nos dernières offres et actualités.
            </p>
            <form className="mb-4">
              <div className="input-group">
                <input
                  type="email"
                  className="form-control"
                  placeholder="Votre email"
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                    border: "none",
                    color: "white",
                    borderRadius: "8px 0 0 8px",
                  }}
                />
                <button
                  className="btn"
                  type="submit"
                  style={{
                    backgroundColor: "#d4af37",
                    color: "white",
                    borderRadius: "0 8px 8px 0",
                  }}
                >
                  <i className="bi bi-send"></i>
                </button>
              </div>
            </form>

            <h5 className="mb-3" style={{ color: "#d4af37", fontWeight: "600" }}>
              Moyens de paiement
            </h5>
            <div className="d-flex gap-2">
              {[
                { icon: <FaCcVisa size={32} />, color: "#1a1f71" },
                { icon: <FaCcMastercard size={32} />, color: "#eb001b" },
                { icon: <FaCcAmex size={32} />, color: "#2e77a4" },
                { icon: <FaCcPaypal size={32} />, color: "#003087" },
              ].map((card, index) => (
                <div
                  key={index}
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.9)",
                    padding: "8px",
                    borderRadius: "5px",
                    color: card.color,
                  }}
                >
                  {card.icon}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div
        style={{
          backgroundColor: "rgba(0, 0, 0, 0.2)",
          padding: "20px 0",
          textAlign: "center",
        }}
      >
        <div className="container">
          <div className="row">
            <div className="col-md-6 text-center text-md-start">
              <p className="mb-0 text-white-50">&copy; {currentYear} Atlas Royal. Tous droits réservés.</p>
            </div>
            <div className="col-md-6 text-center text-md-end">
              <p className="mb-0 text-white-50">
                Conçu par <span style={{ color: "#d4af37" }}>ANAS & YOUNES & TAHA</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
