import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';
import logo from '../../assets/Logo.png';
import colorIcon from '../../assets/pincel.png';
import sentirIcon from '../../assets/diario.png';
import emocionesIcon from '../../assets/corazon.png';

const Home = () => {
  const isLoggedIn = sessionStorage.getItem('token');
  const user = JSON.parse(sessionStorage.getItem('user') || '{}');

  const handleLogout = () => {
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('user');
    sessionStorage.removeItem('email');
    window.location.reload();
  };

  return (
    <div className="home-container">
      <nav className="navbar">
        <div className="nav-brand">
          <img src={logo} alt="SINTIENDO Logo" className="logo-image" />
          SINTIENDO
        </div>
        <div className="nav-links">
          {isLoggedIn ? (
            <>
              <span className="welcome-text">Hola, {user.user || 'Usuario'}</span>
              <button onClick={handleLogout} className="nav-link nav-link-logout">Cerrar Sesión</button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">Iniciar Sesión</Link>
              <Link to="/register" className="nav-link nav-link-primary">Registrarse</Link>
            </>
          )}
        </div>
      </nav>
      
      <div className="hero-section">
        <div className="hero-content">
          <h1>Bienvenido a Sintiendo</h1>
          <p>Un espacio donde tus emociones toman forma, se convierten en colores mágicos que cuentan tu historia. Dibuja, pinta y comparte cómo te sientes, mientras los grandes te escuchan y te acompañan.</p>
          
          {!isLoggedIn ? (
            <div className="hero-buttons">
              <Link to="/register" className="hero-button primary">Comenzar Ahora</Link>
              <Link to="/login" className="hero-button secondary">Iniciar Sesión</Link>
            </div>
          ) : (
            <div className="hero-buttons">
              <button className="hero-button primary">Empieza ahora</button>
            </div>
          )}
        </div>
      </div>
      
      <section className="features-section">
        <h1>Aquí, cada emoción encuentra su lugar. Los niños pueden descubrir cómo se sienten, mientras padres y maestros los acompañan en este viaje de autoconocimiento. Con colores, palabras y actividades, creamos un puente entre el corazón y la mente.</h1>
        <div className="features-grid">
          <div className="feature-card">
            <img src={colorIcon} alt="Colores que hablan" className="feature-image" />
            <h3>Colores que hablan</h3>
            <p>Dibuja lo que llevas dentro, cada trazo ayuda a entender mejor lo que sientes y a compartirlo con quienes te cuidan.</p>
          </div>
          <div className="feature-card">
            <img src={sentirIcon} alt="Así me siento" className="feature-image" />
            <h3>Así me siento</h3>
            <p>Escribe tus emociones o cuéntalas en una nota de voz. Es una forma divertida y segura de compartir lo que llevas en el corazón.</p>
          </div>
          <div className="feature-card">
            <img src={emocionesIcon} alt="Emociones en orden" className="feature-image" />
            <h3>Emociones en orden</h3>
            <p>Reconoce tus emociones con emojis y aprende a expresarlas de una forma creativa y tranquila.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;