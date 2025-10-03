import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import Header from './Components/Header';
import ProductList from './Components/ProductList';
import Cart from './Components/Cart';
import ContactForm from './Components/ContactForm';
import Register from './Components/Register';
import Help from './Components/Help';
import Footer from './Components/Footer';
import './App.css';

function App() {
  return (
    <Router>
      {/* Encabezado */}
      <Header />

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content container">
          <h1 className="hero-title">Tienda de Artesanías</h1>
          <p className="hero-subtitle">
            Descubre productos únicos hechos a mano con tradición y pasión 
          </p>
          <Link to="/">
            <button className="btn-cta">Ver Catálogo</button>
          </Link>
        </div>
      </section>

      {/* Contenido principal con rutas */}
      <main className="container main-content">
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/contact" element={<ContactForm />} />
          <Route path="/register" element={<Register />} />
          <Route path="/help" element={<Help />} />
        </Routes>
      </main>

      {/* Pie de página */}
      <Footer />
    </Router>
  );
}

export default App;
