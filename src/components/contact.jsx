"use client"

import { useState } from "react"
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap-icons/font/bootstrap-icons.css"

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })

  const [formSubmitted, setFormSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log("Message envoyé :", formData)
    setFormSubmitted(true)
    // Réinitialiser le formulaire après 3 secondes
    setTimeout(() => {
      setFormSubmitted(false)
      setFormData({
        name: "",
        email: "",
        phone: "",
        message: "",
      })
    }, 3000)
  }

  const contactInfo = [
    {
      icon: "geo-alt-fill",
      title: "Notre adresse",
      content: "Atlas Royal, Avenue Exemple, Maroc (adresse fictive)",
      link: "https://www.google.com/maps",
      linkText: "Voir sur la carte",
    },
    {
      icon: "telephone-fill",
      title: "Téléphone",
      content: "+212 5 00 00 00 00",
      link: "tel:+212500000000",
      linkText: "Appelez-nous",
    },
    {
      icon: "envelope-fill",
      title: "Email",
      content: "contact@atlas-royal.example",
      link: "mailto:contact@atlas-royal.example",
      linkText: "Envoyez-nous un email",
    },
    {
      icon: "clock-fill",
      title: "Heures d'ouverture",
      content: "24h/24, 7j/7",
      link: null,
      linkText: null,
    },
  ]

  return (
    <section
      id="contact"
      className="py-5"
      style={{
        backgroundColor: "#f8f9fa",
        backgroundImage:
          "linear-gradient(rgba(248,249,250,0.9), rgba(248,249,250,0.9)), url('https://images.unsplash.com/photo-1563911302283-d2bc129e7570?q=80&w=2070&auto=format&fit=crop')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="container py-5">
        <div className="text-center mb-5">
          <h6
            className="text-uppercase mb-2"
            style={{
              color: "#d4af37",
              fontWeight: "600",
              letterSpacing: "2px",
            }}
          >
            CONTACTEZ-NOUS
          </h6>
          <h2
            className="mb-3"
            style={{
              fontFamily: "Playfair Display, serif",
              color: "#0c3b5e",
              fontSize: "2.5rem",
              fontWeight: "bold",
            }}
          >
            Nous Sommes à Votre Écoute
          </h2>
          <div
            className="mx-auto mb-4"
            style={{
              width: "80px",
              height: "3px",
              background: "linear-gradient(to right, transparent, #d4af37, transparent)",
            }}
          ></div>
          <p className="text-muted mx-auto" style={{ maxWidth: "700px" }}>
            Pour toute question ou demande spéciale, n'hésitez pas à nous contacter. Notre équipe est disponible pour
            vous aider à planifier votre séjour parfait.
          </p>
        </div>

        <div className="row g-5">
          <div className="col-lg-5">
            <div
              className="p-4 h-100"
              style={{
                backgroundColor: "white",
                borderRadius: "15px",
                boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
              }}
            >
              <h4
                className="mb-4"
                style={{
                  fontFamily: "Playfair Display, serif",
                  color: "#0c3b5e",
                }}
              >
                Informations de contact
              </h4>

              <div
                className="mb-4"
                style={{
                  height: "2px",
                  width: "50px",
                  background: "linear-gradient(to right, #d4af37, transparent)",
                }}
              ></div>

              {contactInfo.map((info, index) => (
                <div key={index} className="mb-4">
                  <div className="d-flex">
                    <div
                      className="flex-shrink-0 d-inline-flex align-items-center justify-content-center me-3"
                      style={{
                        width: "50px",
                        height: "50px",
                        backgroundColor: "rgba(12, 59, 94, 0.1)",
                        borderRadius: "50%",
                      }}
                    >
                      <i className={`bi bi-${info.icon}`} style={{ color: "#d4af37", fontSize: "1.2rem" }}></i>
                    </div>
                    <div>
                      <h6 style={{ color: "#0c3b5e", fontWeight: "600" }}>{info.title}</h6>
                      <p className="text-muted mb-1">{info.content}</p>
                      {info.link && (
                        <a
                          href={info.link}
                          className="text-decoration-none"
                          style={{ color: "#d4af37", fontWeight: "500" }}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {info.linkText} <i className="bi bi-arrow-right"></i>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}

              <h5
                className="mt-5 mb-3"
                style={{
                  fontFamily: "Playfair Display, serif",
                  color: "#0c3b5e",
                }}
              >
                Suivez-nous
              </h5>

              <div className="d-flex gap-2">
                {["facebook", "instagram", "twitter", "whatsapp"].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="d-inline-flex align-items-center justify-content-center"
                    style={{
                      width: "40px",
                      height: "40px",
                      backgroundColor: "#0c3b5e",
                      color: "white",
                      borderRadius: "50%",
                      transition: "all 0.3s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.backgroundColor = "#d4af37"
                      e.target.style.transform = "translateY(-5px)"
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.backgroundColor = "#0c3b5e"
                      e.target.style.transform = "translateY(0)"
                    }}
                  >
                    <i className={`bi bi-${social}`}></i>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="col-lg-7">
            <div
              className="p-4"
              style={{
                backgroundColor: "white",
                borderRadius: "15px",
                boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
              }}
            >
              <h4
                className="mb-4"
                style={{
                  fontFamily: "Playfair Display, serif",
                  color: "#0c3b5e",
                }}
              >
                Envoyez-nous un message
              </h4>

              <div
                className="mb-4"
                style={{
                  height: "2px",
                  width: "50px",
                  background: "linear-gradient(to right, #d4af37, transparent)",
                }}
              ></div>

              {formSubmitted ? (
                <div
                  className="alert"
                  style={{
                    backgroundColor: "rgba(40, 167, 69, 0.1)",
                    color: "#28a745",
                    border: "none",
                    borderRadius: "8px",
                    padding: "20px",
                  }}
                >
                  <div className="d-flex align-items-center">
                    <i className="bi bi-check-circle-fill me-3" style={{ fontSize: "2rem" }}></i>
                    <div>
                      <h5 className="mb-1">Message envoyé avec succès!</h5>
                      <p className="mb-0">Nous vous répondrons dans les plus brefs délais.</p>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label" style={{ color: "#0c3b5e", fontWeight: "500" }}>
                        <i className="bi bi-person me-2"></i>Votre nom
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="form-control"
                        style={{
                          borderRadius: "8px",
                          padding: "12px 15px",
                          border: "1px solid #ced4da",
                        }}
                        placeholder="Entrez votre nom"
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label" style={{ color: "#0c3b5e", fontWeight: "500" }}>
                        <i className="bi bi-envelope me-2"></i>Votre e-mail
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="form-control"
                        style={{
                          borderRadius: "8px",
                          padding: "12px 15px",
                          border: "1px solid #ced4da",
                        }}
                        placeholder="Entrez votre e-mail"
                        required
                      />
                    </div>

                    <div className="col-12">
                      <label className="form-label" style={{ color: "#0c3b5e", fontWeight: "500" }}>
                        <i className="bi bi-telephone me-2"></i>Votre téléphone
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="form-control"
                        style={{
                          borderRadius: "8px",
                          padding: "12px 15px",
                          border: "1px solid #ced4da",
                        }}
                        placeholder="Entrez votre numéro de téléphone"
                        required
                      />
                    </div>

                    <div className="col-12">
                      <label className="form-label" style={{ color: "#0c3b5e", fontWeight: "500" }}>
                        <i className="bi bi-chat-left-text me-2"></i>Votre message
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        className="form-control"
                        style={{
                          borderRadius: "8px",
                          padding: "12px 15px",
                          border: "1px solid #ced4da",
                          minHeight: "150px",
                        }}
                        placeholder="Écrivez votre message ici..."
                        required
                      ></textarea>
                    </div>

                    <div className="col-12">
                      <button
                        type="submit"
                        className="btn py-3 px-5"
                        style={{
                          backgroundColor: "#d4af37",
                          color: "white",
                          borderRadius: "8px",
                          fontWeight: "500",
                          transition: "all 0.3s ease",
                        }}
                        onMouseEnter={(e) => {
                          e.target.style.backgroundColor = "#0c3b5e"
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.backgroundColor = "#d4af37"
                        }}
                      >
                        <i className="bi bi-send me-2"></i>
                        Envoyer le message
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactSection
