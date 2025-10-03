import { useState } from 'react';

function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Registro exitoso, bienvenido ${form.name}!`);
  };

  return (
    <section className="container">
      <h2>Registro de Usuario</h2>
      <form onSubmit={handleSubmit} className="form">
        <input type="text" name="name" placeholder="Nombre" onChange={handleChange} required />
        <input type="email" name="email" placeholder="Correo" onChange={handleChange} required />
        <input type="password" name="password" placeholder="Contraseña" onChange={handleChange} required />
        <button type="submit" className="btn">Registrarse</button>
      </form>
    </section>
  );
}

export default Register;
