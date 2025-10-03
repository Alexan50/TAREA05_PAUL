import { Link } from "react-router-dom";
import './Header.css';

function Header() {
  return (
    <header className="header">
      <div className="header-container">
        {/* Logo */}
        <h1 className="logo">Artesanías Perú</h1>

        {/* Navegación */}
        <nav className="nav">
          <Link to="/" className="nav-btn">Inicio</Link>
          <Link to="/products" className="nav-btn">Productos</Link>
          <Link to="/cart" className="nav-btn">Carrito</Link>
          <Link to="/contact" className="nav-btn">Contacto</Link>
          <Link to="/register" className="nav-btn">Registro</Link>
          <Link to="/help" className="nav-btn">Ayuda</Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;
