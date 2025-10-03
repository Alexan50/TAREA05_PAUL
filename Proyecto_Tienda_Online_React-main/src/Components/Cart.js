import { useState } from 'react';

function Cart() {
  const [cart, setCart] = useState([]);

  const handleAddToCart = (product) => {
    setCart([...cart, product]);
  };

  return (
    <section className="container">
      <h2>Carrito de Compras</h2>
      <button onClick={() => handleAddToCart('Producto 1')} className="btn">
        Agregar Producto 1
      </button>
      <ul>
        {cart.map((item, index) => (
          <li key={index}>🛍️ {item}</li>
        ))}
      </ul>
    </section>
  );
}

export default Cart;
