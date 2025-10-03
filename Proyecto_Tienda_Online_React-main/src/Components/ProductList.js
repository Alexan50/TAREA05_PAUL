import './ProductList.css';

function ProductList() {
  const products = [
    {
      id: 1,
      name: "Jarrón artesanal",
      price: 120,
      image: "https://images.pexels.com/photos/1488464/pexels-photo-1488464.jpeg"
    },
    {
      id: 2,
      name: "Sombrero tejido",
      price: 80,
      image: "https://images.pexels.com/photos/1282318/pexels-photo-1282318.jpeg"
    },
    {
      id: 3,
      name: "Alfombra andina",
      price: 250,
      image: "https://images.pexels.com/photos/374094/pexels-photo-374094.jpeg"
    },
    {
      id: 4,
      name: "Collar artesanal",
      price: 95,
      image: "https://images.pexels.com/photos/208944/pexels-photo-208944.jpeg"
    },
    {
      id: 5,
      name: "Bolso bordado",
      price: 150,
      image: "https://images.pexels.com/photos/322207/pexels-photo-322207.jpeg"
    },
    {
      id: 6,
      name: "Tapiz decorativo",
      price: 220,
      image: "https://images.pexels.com/photos/301614/pexels-photo-301614.jpeg"
    },
    {
      id: 7,
      name: "Chullo peruano",
      price: 60,
      image: "https://images.pexels.com/photos/1229861/pexels-photo-1229861.jpeg"
    },
    {
      id: 8,
      name: "Plato tallado en madera",
      price: 180,
      image: "https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg"
    },
    {
      id: 9,
      name: "Pulsera artesanal",
      price: 45,
      image: "https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg"
    },
    {
      id: 10,
      name: "Cartera de cuero",
      price: 200,
      image: "https://images.pexels.com/photos/179909/pexels-photo-179909.jpeg"
    },
    {
      id: 11,
      name: "Bufanda tejida",
      price: 90,
      image: "https://images.pexels.com/photos/374042/pexels-photo-374042.jpeg"
    },
    {
      id: 12,
      name: "Máscara ceremonial",
      price: 300,
      image: "https://images.pexels.com/photos/785696/pexels-photo-785696.jpeg"
    }
  ];

  return (
    <section className="products container">
      <h2>Catálogo de Productos</h2>
      <div className="product-grid">
        {products.map(p => (
          <div key={p.id} className="card">
            <img src={p.image} alt={p.name} />
            <h3>{p.name}</h3>
            <p>Precio: S/{p.price}</p>
            <button className="btn">🛒 Agregar al carrito</button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ProductList;
