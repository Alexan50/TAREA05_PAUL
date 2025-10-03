import { useState } from 'react';

function ContactForm() {
  const [formData, setFormData] = useState({ name: '', email: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Gracias por contactarnos, ${formData.name}!`);
  };

  return (
    <section className="container">
      <h2>Contacto</h2>
      <form onSubmit={handleSubmit} className="form">
        <input type="text" name="name" placeholder="Nombre" onChange={handleChange} required />
        <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
        <button type="submit" className="btn">Enviar</button>
      </form>
    </section>
  );
}

export default ContactForm;
