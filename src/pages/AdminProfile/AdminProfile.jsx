import React, { useState, useRef } from 'react';
import './AdminProfile.css';

const AdminProfile = ({ onNavigate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [formData, setFormData] = useState({
    nombre: 'Dra. Ana López',
    profesion: 'psicologa',
    email: 'ana.lopez@sintiendo.com',
    telefono: '+34 612 345 678',
    biografia: 'Especialista en psicología infantil con más de 8 años de experiencia. Me apasiona ayudar a los niños a entender y expresar sus emociones de manera saludable mediante técnicas creativas y juegos terapéuticos.'
  });
  const [avatarImage, setAvatarImage] = useState(null);
  const [notification, setNotification] = useState({ show: false, message: '' });
  const fileInputRef = useRef(null);

  const handleEditToggle = () => {
    if (isEditing) {
      // Cancelar edición - restaurar valores
      setFormData({
        nombre: 'Dra. Ana López',
        profesion: 'psicologa',
        email: 'ana.lopez@sintiendo.com',
        telefono: '+34 612 345 678',
        biografia: 'Especialista en psicología infantil con más de 8 años de experiencia. Me apasiona ayudar a los niños a entender y expresar sus emociones de manera saludable mediante técnicas creativas y juegos terapéuticos.'
      });
    }
    setIsEditing(!isEditing);
  };

  const handleSave = () => {
    setNotification({ show: true, message: '¡Cambios guardados exitosamente!' });
    setTimeout(() => setNotification({ show: false, message: '' }), 3000);
    setIsEditing(false);
  };

  const handleAvatarChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        alert('Por favor, selecciona un archivo de imagen válido.');
        return;
      }
      
      if (file.size > 5 * 1024 * 1024) {
        alert('La imagen es demasiado grande. Por favor, selecciona una imagen menor a 5MB.');
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        setAvatarImage(e.target.result);
        setNotification({ show: true, message: '¡Avatar actualizado exitosamente!' });
        setTimeout(() => setNotification({ show: false, message: '' }), 3000);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleOptionClick = (option) => {
    switch(option) {
      case 'Estadísticas':
        onNavigate('stats');
        break;
      case 'Informes':
        onNavigate('reports');
        break;
      case 'Perfiles de Niños':
        onNavigate('profiles');
        break;
      case 'Configuración':
        alert(`Has seleccionado: ${option}`);
        break;
      default:
        alert(`Has seleccionado: ${option}`);
    }
  };

  return (
    <div className="admin-profile-container">
      {/* Bolitas flotantes */}
      <div className="floating-bubbles">
        {[...Array(25)].map((_, i) => (
          <div key={i} className="bubble"></div>
        ))}
      </div>

      {/* Header */}
      <header className="admin-header">
        <div className="logo-text">SINTIENDO</div>
        <div className="btn-dashboard">Panel Principal</div>
      </header>

      {/* Contenido principal */}
      <main className="admin-content">
        <div className="admin-card">
          {/* Columna izquierda - Perfil */}
          <div className="profile-column">
            <div className="profile-header">
              <div className="avatar-container">
                <div className="avatar-wrapper">
                  {avatarImage ? (
                    <img src={avatarImage} alt="Avatar" className="avatar-image" />
                  ) : (
                    <div className="avatar-icon">👩‍⚕️</div>
                  )}
                </div>
                <div 
                  className="avatar-upload" 
                  onClick={() => fileInputRef.current?.click()}
                >
                  <span>📷</span>
                  <input 
                    type="file" 
                    ref={fileInputRef}
                    onChange={handleAvatarChange}
                    className="avatar-upload-input" 
                    accept="image/*" 
                  />
                </div>
              </div>
              <h1 className="admin-name">{formData.nombre}</h1>
              <p className="admin-profession">Psicóloga Infantil</p>
              <div className="status-badge">
                <div className="status-dot"></div>
                En línea
              </div>
            </div>

            {/* Estadísticas de niños */}
            <div className="children-stats">
              <h3 className="section-title">Mis Niños</h3>
              <div className="total-children">
                <div className="children-icon">👦👧</div>
                <div className="children-number">12</div>
                <div className="children-label">Niños activos</div>
              </div>
            </div>

            {/* Actividades generales */}
            <div className="activity-stats">
              <h3 className="section-title">Actividad General</h3>
              <div className="activity-grid">
                <div className="activity-item">
                  <div className="activity-icon">📊</div>
                  <div className="activity-number">156</div>
                  <div className="activity-label">Sesiones este mes</div>
                </div>
                <div className="activity-item">
                  <div className="activity-icon">✅</div>
                  <div className="activity-number">89%</div>
                  <div className="activity-label">Progreso promedio</div>
                </div>
                <div className="activity-item">
                  <div className="activity-icon">📋</div>
                  <div className="activity-number">24</div>
                  <div className="activity-label">Informes pendientes</div>
                </div>
              </div>
            </div>
          </div>

          {/* Columna derecha - Edición y opciones */}
          <div className="edit-column">
            <div className="edit-header">
              <h2>Mi Perfil Profesional</h2>
              <button 
                className="edit-toggle-btn" 
                onClick={handleEditToggle}
                style={{
                  background: isEditing ? '#ff6b6b' : 'transparent',
                  borderColor: isEditing ? '#ff6b6b' : 'var(--primary-purple)',
                  color: isEditing ? 'white' : 'var(--primary-purple)'
                }}
              >
                {isEditing ? 'Cancelar' : 'Editar Perfil'}
              </button>
            </div>

            <div className="profile-form">
              {/* Información personal */}
              <div className="form-section">
                <div className="form-group">
                  <label className="form-label" htmlFor="nombre">Nombre Completo</label>
                  <input 
                    type="text" 
                    id="nombre" 
                    className="form-input" 
                    value={formData.nombre}
                    onChange={(e) => handleInputChange('nombre', e.target.value)}
                    disabled={!isEditing}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="profesion">Profesión</label>
                  <select 
                    id="profesion" 
                    className="form-select" 
                    value={formData.profesion}
                    onChange={(e) => handleInputChange('profesion', e.target.value)}
                    disabled={!isEditing}
                  >
                    <option value="psicologa">Psicóloga</option>
                    <option value="psicologo">Psicólogo</option>
                    <option value="terapeuta">Terapeuta</option>
                    <option value="educador">Educador</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="email">Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    className="form-input" 
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    disabled={!isEditing}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="telefono">Teléfono</label>
                  <input 
                    type="tel" 
                    id="telefono" 
                    className="form-input" 
                    value={formData.telefono}
                    onChange={(e) => handleInputChange('telefono', e.target.value)}
                    disabled={!isEditing}
                  />
                </div>
              </div>

              {/* Biografía */}
              <div className="biografia-container">
                <h3 className="form-label">Biografía Profesional</h3>
                <div className="biografia-content">
                  {isEditing ? (
                    <textarea 
                      className="form-textarea"
                      value={formData.biografia}
                      onChange={(e) => handleInputChange('biografia', e.target.value)}
                    />
                  ) : (
                    <>
                      <div className={`biografia-text ${isExpanded ? 'expanded' : ''}`}>
                        {formData.biografia}
                      </div>
                      <button 
                        type="button" 
                        className="read-more-btn" 
                        onClick={() => setIsExpanded(!isExpanded)}
                      >
                        <span>{isExpanded ? 'Leer menos' : 'Leer más'}</span>
                        <span>{isExpanded ? '▲' : '▼'}</span>
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* Botones de acción */}
              {isEditing && (
                <div className="save-actions">
                  <button type="button" className="save-btn" onClick={handleSave}>
                    💾 Guardar Cambios
                  </button>
                </div>
              )}
            </div>

            {/* Opciones del administrador */}
            <div className="admin-options">
              {['Estadísticas', 'Informes', 'Perfiles de Niños', 'Configuración'].map((option, index) => (
                <div 
                  key={option}
                  className="option-card"
                  onClick={() => handleOptionClick(option)}
                >
                  <div className="option-icon">
                    {['📊', '📋', '👦👧', '⚙️'][index]}
                  </div>
                  <div className="option-title">{option}</div>
                  <div className="option-desc">
                    {[
                      'Ver estadísticas emocionales de los niños',
                      'Generar y gestionar informes psicológicos',
                      'Administrar perfiles de los niños',
                      'Ajustes del sistema'
                    ][index]}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Notificación */}
      {notification.show && (
        <div className="notification show">
          {notification.message}
        </div>
      )}
    </div>
  );
};

export default AdminProfile;