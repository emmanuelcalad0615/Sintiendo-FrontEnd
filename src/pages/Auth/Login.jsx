import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import './Auth.css';
import logo from '../../assets/Logo.png';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const { email, password } = formData;

  // Efecto para prellenar datos si viene del registro
  useEffect(() => {
    const urlEmail = searchParams.get('email');
    const fromRegister = searchParams.get('fromRegister');
    
    if (urlEmail) {
      setFormData(prev => ({ ...prev, email: decodeURIComponent(urlEmail) }));
    }
    
    if (fromRegister) {
      setSuccessMessage('¡Registro exitoso! Ahora inicia sesión con tus credenciales.');
      
      // Intentar recuperar la contraseña del sessionStorage
      try {
        const registrationData = JSON.parse(sessionStorage.getItem('registrationData') || '{}');
        if (registrationData.email && registrationData.email === decodeURIComponent(urlEmail)) {
          setFormData(prev => ({ 
            ...prev, 
            password: registrationData.password 
          }));
        }
      } catch (e) {
        console.log('No se pudieron recuperar los datos del registro');
      }
    }
  }, [searchParams]);

  const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async e => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setSuccessMessage('');
    
    try {
      // Simulación de login - ACEPTA CUALQUIER EMAIL/PASSWORD REGISTRADO
      setTimeout(() => {
        // Verificar si hay datos de registro en sessionStorage
        const registrationData = JSON.parse(sessionStorage.getItem('registrationData') || '{}');
        
        // También verificar en localStorage por si ya había una sesión
        const storedUser = JSON.parse(localStorage.getItem('user') || '{}');
        
        // ACEPTAR el login si:
        // 1. Las credenciales coinciden con el registro reciente O
        // 2. Las credenciales coinciden con un usuario ya almacenado O  
        // 3. Son las credenciales de demo
        if ((registrationData.email === email && registrationData.password === password) ||
            (storedUser.email === email && storedUser.password === password) ||
            (email === 'demo@sintiendo.com' && password === 'demo123')) {
          
          // Guardar en localStorage
          localStorage.setItem('token', 'simulated_token_' + Date.now());
          localStorage.setItem('user', JSON.stringify({ 
            name: email.split('@')[0], // Usar parte del email como nombre
            email: email,
            password: password // Guardar también para futuros logins
          }));
          
          // Limpiar sessionStorage después de login exitoso
          sessionStorage.removeItem('registrationData');
          
          navigate('/');
        } else {
          setError('Credenciales incorrectas. Use el mismo email y contraseña que registró.');
        }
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
        
        <h2>Iniciar Sesión</h2>
        <p className="auth-subtitle">Aquí las emociones tienen un lugar seguro</p>
        
        {successMessage && <div className="success-message">{successMessage}</div>}
        {error && <div className="error-message">{error}</div>}
        
        <form onSubmit={onSubmit}>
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
          <button 
            type="submit" 
            className="auth-button"
            disabled={isLoading}
          >
            {isLoading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
          </button>
        </form>
        
        
        
        <p className="auth-link">
          ¿No tienes una cuenta? <Link to="/register">Regístrate aquí</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;