"use client";
import React from "react";
import { useState } from "react";
import "./styles.css";
import Image from "next/image";

function App() {
  const [activeTab, setActiveTab] = useState("inicio");
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    phone: "",
    eventDate: "",
    message: "",
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setContactForm({
      ...contactForm,
      [name]: value,
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Aquí iría la lógica para enviar el formulario
    alert(
      "Gracias por contactarnos. Nos pondremos en contacto contigo pronto!"
    );
    setContactForm({
      name: "",
      email: "",
      phone: "",
      eventDate: "",
      message: "",
    });
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="logo-container">
          <Image
            src="/caprilog.jpg" // asegúrate que esté en /public
            alt="Logo pequeño"
            width={80}
            height={80}
            className="logo-img"
          />
          <div className="logo-text">
            <h1>Eventos Capri</h1>
            <p>Mobiliario y Servicios para Eventos</p>
          </div>
        </div>

        <nav className="nav">
          <button
            className={activeTab === "inicio" ? "active" : ""}
            onClick={() => setActiveTab("inicio")}
          >
            Inicio
          </button>
          <button
            className={activeTab === "servicios" ? "active" : ""}
            onClick={() => setActiveTab("servicios")}
          >
            Servicios
          </button>
          <button
            className={activeTab === "galeria" ? "active" : ""}
            onClick={() => setActiveTab("galeria")}
          >
            Galería
          </button>
          <button
            className={activeTab === "contacto" ? "active" : ""}
            onClick={() => setActiveTab("contacto")}
          >
            Contacto
          </button>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h2>Transformamos tus eventos en experiencias inolvidables</h2>
          <p>
            Mobiliario de calidad, servicio excepcional y atención personalizada
          </p>
          <button
            className="cta-button"
            onClick={() => setActiveTab("contacto")}
          >
            Cotiza tu evento ahora
          </button>
        </div>
      </section>

      {/* Main Content */}
      <main className="main-content">
        {activeTab === "inicio" && (
          <section className="welcome-section">
            <h2>Bienvenido a Eventos Capri</h2>
            <p>
              Somos especialistas en renta de mobiliario y servicios para todo
              tipo de eventos: bodas, quinceañeras, fiestas infantiles, eventos
              corporativos y más.
            </p>

            <div className="features">
              <div className="feature-card">
                <div className="feature-icon">🏰</div>
                <h3>Mobiliario</h3>
                <p>Sillas, mesas, brincolines y más en los mejores estilos</p>
              </div>

              <div className="feature-card">
                <div className="feature-icon">🎪</div>
                <h3>Carpas y Estructuras</h3>
                <p>Protección y estilo para tu evento en cualquier lugar</p>
              </div>

              <div className="feature-card">
                <div className="feature-icon">🎈</div>
                <h3>Decoracion</h3>
                <p>Desde algo sencillo hasta lo extravagante</p>
              </div>

              <div className="feature-card">
                <div className="feature-icon">🎵</div>
                <h3>Sonido</h3>
                <p>Musica para lograr el mejor ambiente con DJ animador</p>
              </div>
            </div>
          </section>
        )}

        {activeTab === "servicios" && (
          <section className="services-section">
            <h2>Nuestros Servicios</h2>

            <div className="service-category">
              <h3>Mobiliario</h3>
              <ul>
                <li>Sillas estilo banquete, Tiffany, Chiavari</li>
                <li>Mesas redondas, rectangulares, alta</li>
                <li>Lounges y muebles para áreas sociales</li>
                <li>Barras y mobiliario para catering</li>
              </ul>
            </div>

            <div className="service-category">
              <h3>Estructuras</h3>
              <ul>
                <li>Carpas de diferentes tamaños y estilos</li>
                <li>Pérgolas y estructuras decorativas</li>
                <li>Pisos y tarimas para eventos</li>
              </ul>
            </div>

            <div className="service-category">
              <h3>Equipo Adicional</h3>
              <ul>
                <li>Vajillas y cristalería</li>
                <li>Mantelería y cubiertos</li>
                <li>Equipo de cocina y servicio</li>
                <li>Iluminación y decoración</li>
              </ul>
            </div>
          </section>
        )}

        {activeTab === "galeria" && (
          <section className="gallery-section">
            <h2>Galería de Eventos</h2>
            <div className="gallery-grid">
              {/* Estas imágenes deberían ser reemplazadas por tus propias fotos */}
              <div
                className="gallery-item"
                style={{
                  backgroundImage:
                    "url('https://via.placeholder.com/300x200?text=Boda')",
                }}
              >
                <div className="gallery-caption">Boda Elegante</div>
              </div>
              <div
                className="gallery-item"
                style={{
                  backgroundImage:
                    "url('https://via.placeholder.com/300x200?text=Quinceañera')",
                }}
              >
                <div className="gallery-caption">Quinceañera</div>
              </div>
              <div
                className="gallery-item"
                style={{
                  backgroundImage:
                    "url('https://via.placeholder.com/300x200?text=Evento+Corporativo')",
                }}
              >
                <div className="gallery-caption">Evento Corporativo</div>
              </div>
              <div
                className="gallery-item"
                style={{
                  backgroundImage:
                    "url('https://via.placeholder.com/300x200?text=Fiesta+Infantil')",
                }}
              >
                <div className="gallery-caption">Fiesta Infantil</div>
              </div>
            </div>
          </section>
        )}

        {activeTab === "contacto" && (
          <section className="contact-section">
            <h2>Contáctanos</h2>
            <div className="contact-container">
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label htmlFor="name">Nombre:</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={contactForm.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email:</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={contactForm.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Teléfono:</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={contactForm.phone}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="eventDate">Fecha del Evento:</label>
                  <input
                    type="date"
                    id="eventDate"
                    name="eventDate"
                    value={contactForm.eventDate}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message">Detalles del Evento:</label>
                  <textarea
                    id="message"
                    name="message"
                    value={contactForm.message}
                    onChange={handleInputChange}
                    rows={5}
                    required
                  ></textarea>
                </div>

                <button type="submit" className="submit-button">
                  Enviar Solicitud
                </button>
              </form>

              <div className="contact-info">
                <h3>Información de Contacto</h3>
                <p>
                  <strong>Teléfono:</strong> (664) 803-4442
                </p>
                <p>
                  <strong>Email:</strong> info@EventosCapri.com
                </p>
                <p>
                  <strong>Dirección:</strong> Av. 3 , Tijuana, B.C.
                </p>
                <p>
                  <strong>Horario:</strong> Lunes a Viernes 9am - 9pm
                </p>

                <div className="social-media">
                  <a href="#" className="social-icon">
                    FB
                  </a>
                  <a href="#" className="social-icon">
                    IG
                  </a>
                  <a href="#" className="social-icon">
                    WA
                  </a>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Testimonials */}
      <section className="testimonials">
        <h2>Lo que dicen nuestros clientes</h2>
        <div className="testimonial-cards">
          <div className="testimonial-card">
            <p>
              &quot;Excelente servicio y mobiliario de primera calidad. Hicieron
              que mis XV fueran perfectos!&quot;
            </p>
            <div className="client-name">- Ana M.</div>
          </div>
          <div className="testimonial-card">
            <p>
              &quot;Muy profesionales y atentos a todos los detalles. Los
              recomiendo ampliamente.&quot;
            </p>
            <div className="client-name">- Carlos R.</div>
          </div>
          <div className="testimonial-card">
            <p>
              &quot;El proceso de renta fue sencillo y el mobiliario llegó en
              perfectas condiciones y a tiempo.&quot;
            </p>
            <div className="client-name">- Laura G.</div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Eventos Capri</h3>
            <p>Haciendo tus eventos especiales desde 2024</p>
          </div>

          <div className="footer-section">
            <h3>Enlaces Rápidos</h3>
            <ul>
              <li>
                <button onClick={() => setActiveTab("inicio")}>Inicio</button>
              </li>
              <li>
                <button onClick={() => setActiveTab("servicios")}>
                  Servicios
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab("galeria")}>Galería</button>
              </li>
              <li>
                <button onClick={() => setActiveTab("contacto")}>
                  Contacto
                </button>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>Legal</h3>
            <ul>
              <li>Términos y condiciones</li>
              <li>Política de privacidad</li>
            </ul>
          </div>
        </div>

        <div className="copyright">
          <p>
            &copy; {new Date().getFullYear()} Eventos Capri. Todos los derechos
            reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
