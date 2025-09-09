import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Auth.css';

import logo from '../../assets/Logo.png';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    password2: ''
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const { name, email, password, password2 } = formData;

  const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async e => {
    e.preventDefault();
    
    if (password !== password2) {
      setError('Las contraseñas no coinciden');
      return;
    }

    setIsLoading(true);
    setError('');
    
    try {
      // Simulación de registro exitoso
      setTimeout(() => {
        // Guardar datos temporalmente para prellenar el login
        const registrationData = { name, email, password };
        sessionStorage.setItem('registrationData', JSON.stringify(registrationData));
        
        // También guardar en localStorage para futuros logins
        localStorage.setItem('user', JSON.stringify(registrationData));
        
        // Redirigir a login con los datos en query params
        navigate(`/login?email=${encodeURIComponent(email)}&fromRegister=true`);
        setIsLoading(false);
      }, 1000);
      
    } catch (err) {
      setError(err.response?.data?.detail || 'Error de conexión');
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="logo">
          <img src={logo} alt="SINTIENDO Logo" className="logo-image" />
          <h1>SINTIENDO</h1>
        </div>
        
        <h2>Crear Cuenta</h2>
        <p className="auth-subtitle">Únete a sintiendo y escribe tu propia historia de bienestar</p>
        
        {error && <div className="error-message">{error}</div>}
        
        <form onSubmit={onSubmit}>
          <div className="form-group">
            <label htmlFor="name">Nombre completo</label>
            <input
              type="text"
              id="name"
              placeholder="Tu nombre completo"
              name="name"
              value={name}
              onChange={onChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">Correo electrónico</label>
            <input
              type="email"
              id="email"
              placeholder="tu@email.com"
              name="email"
              value={email}
              onChange={onChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Contraseña</label>
            <input
              type="password"
              id="password"
              placeholder="••••••••"
              name="password"
              value={password}
              onChange={onChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="password2">Confirmar contraseña</label>
            <input
              type="password"
              id="password2"
              placeholder="••••••••"
              name="password2"
              value={password2}
              onChange={onChange}
              required
            />
          </div>
          <button 
            type="submit" 
            className="auth-button"
            disabled={isLoading}
          >
            {isLoading ? 'Creando cuenta...' : 'Registrarse'}
          </button>
        </form>
        
        <p className="auth-link">
          ¿Ya tienes una cuenta? <Link to="/login">Inicia sesión aquí</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;