import React ,{ useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";   
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

const Navbar = ({ toggleCart, cartCount }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleNavLinkClick = (e) => {
    e.preventDefault();
    const targetId = e.currentTarget.getAttribute("href");
    const targetElement = document.querySelector(targetId);

    if (targetElement) {
      if (mobileMenuOpen) setMobileMenuOpen(false);
      const navbarHeight = document.querySelector(".navbar").offsetHeight;
      const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navbarHeight;

      window.scrollTo({ top: targetPosition, behavior: "smooth" });
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user"); 
    navigate("/login"); 
  };

  return (
    <nav
      className={`navbar navbar-expand-lg fixed-top transition-all duration-300 ${scrolled ? "py-2 shadow-lg" : "py-3"}`}
      style={{
        backgroundColor: scrolled ? "rgba(255, 255, 255, 0.95)" : "rgba(255, 255, 255, 0.8)",
        backdropFilter: "blur(10px)",
      }}
    >
      <div className="container">
        <a
          className="navbar-brand d-flex align-items-center"
          href="#home"
          onClick={handleNavLinkClick}
          style={{ fontFamily: "Playfair Display, serif" }}
        >
          <span className="me-2" style={{ color: "#d4af37", fontSize: "1.8rem", fontWeight: "bold" }}>ℛ</span>
          <span style={{ color: "#0c3b5e", fontSize: "1.5rem", fontWeight: "bold" }}>Atlas Royal</span>
          <span className="ms-2" style={{ color: "#d4af37", fontSize: "1.2rem" }}>★★★★★</span>
        </a>

        <button
          className="navbar-toggler border-0"
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-controls="navbarNav"
          aria-expanded={mobileMenuOpen ? "true" : "false"}
          aria-label="Toggle navigation"
        >
          <span
            className={`navbar-toggler-icon ${mobileMenuOpen ? "opacity-50" : ""}`}
            style={{ color: "#0c3b5e" }}
          ></span>
        </button>

        <div className={`collapse navbar-collapse ${mobileMenuOpen ? "show" : ""}`} id="navbarNav">
          <ul className="navbar-nav mx-auto">
            {[
              { name: "ACCEUIL", id: "home" },
              { name: "CHAMBRES", id: "room" },
              { name: "A PROPOS", id: "about" },
              { name: "CONTACT", id: "contact" },
            ].map((item) => (
              <li className="nav-item" key={item.name}>
                <a
                  className="nav-link mx-2 nav-link-hover"
                  href={`#${item.id}`}
                  onClick={handleNavLinkClick}
                  style={{
                    color: "#0c3b5e",
                    fontWeight: "500",
                    position: "relative",
                    padding: "0.5rem 0.75rem",
                  }}
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>

          <div className="d-flex align-items-center gap-3">
            <button
              onClick={handleLogout}
              className="btn btn-outline-primary"
              style={{
                borderColor: "#0c3b5e",
                color: "#0c3b5e",
                fontWeight: "500",
                borderRadius: "20px",
                padding: "0.5rem 1rem",
                transition: "all 0.3s ease",
              }}
            >
              Se déconnecter
            </button>

            <button
              onClick={toggleCart}
              className="btn position-relative cart-btn"
              style={{
                backgroundColor: "#d4af37",
                color: "white",
                borderRadius: "50%",
                width: "3rem",
                height: "3rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "all 0.3s ease",
              }}
            >
              <i className="bi bi-cart fs-5"></i>
              {cartCount > 0 && (
                <div
                  className="rounded-circle d-flex justify-content-center align-items-center"
                  style={{
                    backgroundColor: "#0c3b5e",
                    color: "white",
                    width: "1.5rem",
                    height: "1.5rem",
                    position: "absolute",
                    bottom: 0,
                    right: 0,
                    transform: "translate(25%, 25%)",
                    fontSize: "0.75rem",
                    fontWeight: "bold",
                  }}
                >
                  {cartCount}
                </div>
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
