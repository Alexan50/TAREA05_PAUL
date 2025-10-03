import './Footer.css';
import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <h3>Artesanías Perú</h3>
        <p>Tradición y arte hechos a mano para ti.</p>

        <div className="footer-divider"></div>

        {/* Redes sociales */}
        <div className="footer-socials">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
            <FaFacebookF />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
            <FaInstagram />
          </a>
          <a href="https://wa.me/51987654321" target="_blank" rel="noopener noreferrer">
            <FaWhatsapp />
          </a>
        </div>

        <div className="footer-divider"></div>

        <p>&copy; {new Date().getFullYear()} Todos los derechos reservados.</p>
        <p>
          <a href="/help">Ayuda</a> | <a href="/contact">Contacto</a> | <a href="/register">Registro</a>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
