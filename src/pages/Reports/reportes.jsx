import React, { useState } from 'react';
import './reportes'
const Reportes = ({ onNavigate }) => {
  // Datos de ejemplo para los niños
  const childrenData = {
    lucas: {
      name: "Lucas Martínez",
      age: 8,
      summary: {
        totalActivities: 32,
        dominantEmotion: "Aburrimiento",
        progress: "Bueno",
        lastReport: "2025-10-19"
      },
      emotions: {
        happy: 25,
        sad: 15,
        bored: 30,
        excited: 30
      }
    },
    sofia: {
      name: "Sofía García",
      age: 7,
      summary: {
        totalActivities: 28,
        dominantEmotion: "Felicidad",
        progress: "Excelente",
        lastReport: "2025-10-18"
      },
      emotions: {
        happy: 35,
        sad: 20,
        bored: 15,
        excited: 30
      }
    },
    mateo: {
      name: "Mateo Rodríguez",
      age: 9,
      summary: {
        totalActivities: 45,
        dominantEmotion: "Emoción",
        progress: "Excelente",
        lastReport: "2025-10-17"
      },
      emotions: {
        happy: 30,
        sad: 10,
        bored: 20,
        excited: 40
      }
    }
  };

  const [currentChild, setCurrentChild] = useState('lucas');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [currentReport, setCurrentReport] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [notification, setNotification] = useState({ show: false, message: '', type: 'success' });
  const [formData, setFormData] = useState({
    title: '',
    date: new Date().toISOString().split('T')[0],
    emotionalState: 'happy',
    observations: '',
    recommendations: '',
    goals: ''
  });

  const childData = childrenData[currentChild];

  const showNotification = (message, type = 'success') => {
    setNotification({ show: true, message, type });
    setTimeout(() => {
      setNotification({ show: false, message: '', type: 'success' });
    }, 3000);
  };

  const changeChild = (childId) => {
    setCurrentChild(childId);
    setDropdownOpen(false);
    clearForm();
  };

  const clearForm = () => {
    setFormData({
      title: '',
      date: new Date().toISOString().split('T')[0],
      emotionalState: 'happy',
      observations: '',
      recommendations: '',
      goals: ''
    });
    setCurrentReport(null);
    setIsEditing(false);
  };

  const saveReport = () => {
    const { title, date } = formData;
    
    if (!title || !date) {
      showNotification('Por favor, completa al menos el título y la fecha', 'error');
      return;
    }
    
    const report = {
      id: currentReport ? currentReport.id : Date.now(),
      ...formData,
      child: currentChild,
      createdAt: currentReport ? currentReport.createdAt : new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    setCurrentReport(report);
    
    if (isEditing) {
      showNotification('Informe actualizado correctamente');
    } else {
      showNotification('Informe guardado correctamente');
      setIsEditing(true);
    }
    
    // Actualizar última fecha de informe en los datos del niño
    childrenData[currentChild].summary.lastReport = date;
  };

  const editReport = () => {
    if (!currentReport) {
      showNotification('No hay ningún informe para editar', 'warning');
      return;
    }
    
    setFormData({
      title: currentReport.title,
      date: currentReport.date,
      emotionalState: currentReport.emotionalState,
      observations: currentReport.observations,
      recommendations: currentReport.recommendations,
      goals: currentReport.goals
    });
    
    showNotification('Puedes editar el informe actual');
  };

  const downloadPDF = () => {
    if (!currentReport) {
      showNotification('No hay ningún informe para descargar', 'warning');
      return;
    }
    
    const childData = childrenData[currentChild];
    
    // Crear contenido del PDF
    const content = `
      <div style="font-family: Arial, sans-serif; padding: 20px;">
        <h1 style="color: #8B5CF6; text-align: center; font-family: 'Playfair Display', serif;">SINTIENDO - Informe Psicológico</h1>
        <div style="margin: 20px 0; border-bottom: 2px solid #8B5CF6; padding-bottom: 10px;">
          <h2>${currentReport.title}</h2>
          <p><strong>Fecha:</strong> ${currentReport.date}</p>
          <p><strong>Niño:</strong> ${childData.name} (${childData.age} años)</p>
        </div>
        
        <div style="margin: 20px 0;">
          <h3 style="color: #8B5CF6;">Estado Emocional</h3>
          <p>${getEmotionText(currentReport.emotionalState)}</p>
        </div>
        
        <div style="margin: 20px 0;">
          <h3 style="color: #8B5CF6;">Observaciones</h3>
          <p>${currentReport.observations || 'No se registraron observaciones'}</p>
        </div>
        
        <div style="margin: 20px 0;">
          <h3 style="color: #8B5CF6;">Recomendaciones</h3>
          <p>${currentReport.recommendations || 'No se registraron recomendaciones'}</p>
        </div>
        
        <div style="margin: 20px 0;">
          <h3 style="color: #8B5CF6;">Metas y Objetivos</h3>
          <p>${currentReport.goals || 'No se registraron metas'}</p>
        </div>
        
        <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #ccc; text-align: center; color: #666;">
          <p>Informe generado el ${new Date().toLocaleDateString()} - SINTIENDO</p>
        </div>
      </div>
    `;
    
    // Crear ventana para imprimir
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html>
        <head>
          <title>Informe - ${childData.name}</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 0; padding: 20px; }
            @media print {
              body { margin: 0; }
            }
          </style>
        </head>
        <body>${content}</body>
      </html>
    `);
    printWindow.document.close();
    
    // Esperar a que cargue y luego imprimir/descargar
    printWindow.onload = function() {
      printWindow.print();
      showNotification('PDF generado correctamente');
    };
  };

  const getEmotionText = (emotion) => {
    const emotions = {
      happy: '😊 Felicidad - El niño muestra signos de alegría y satisfacción',
      sad: '😢 Tristeza - El niño presenta momentos de melancolía',
      bored: '😴 Aburrimiento - El niño muestra falta de interés en actividades',
      excited: '🎉 Emoción - El niño está entusiasmado y motivado'
    };
    return emotions[emotion] || 'Estado emocional no especificado';
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const goToDashboard = () => {
    onNavigate('dashboard');
  };

  return (
    <div className="reports-container">
      {/* Bolitas flotantes */}
      <div className="floating-bubbles">
        <div className="bubble"></div>
        <div className="bubble"></div>
        <div className="bubble"></div>
        <div className="bubble"></div>
        <div className="bubble"></div>
      </div>

      {/* Header */}
      <header className="reports-header">
        <div className="logo-text">SINTIENDO</div>
        <button className="btn-dashboard" onClick={goToDashboard}>
          ← Volver al Dashboard
        </button>
      </header>

      {/* Contenido principal */}
      <main className="reports-content">
        <div className="reports-card">
          <h1 className="page-title">Sistema de Informes</h1>
          <p className="page-subtitle">Generar y gestionar informes psicológicos</p>
          
          {/* Selector de niño */}
          <div className="child-selector">
            <div className="selector-label">Selecciona un niño:</div>
            <div className="child-dropdown">
              <div 
                className={`dropdown-header ${dropdownOpen ? 'active' : ''}`}
                onClick={() => setDropdownOpen(!dropdownOpen)}
              >
                <span id="selectedChild">{childData.name}</span>
                <span className="dropdown-icon">▼</span>
              </div>
              {dropdownOpen && (
                <div className="dropdown-list show">
                  {Object.keys(childrenData).map(childId => (
                    <div
                      key={childId}
                      className={`dropdown-item ${currentChild === childId ? 'active' : ''}`}
                      onClick={() => changeChild(childId)}
                    >
                      <span>{childId === 'lucas' ? '👦' : childId === 'sofia' ? '👧' : '👦'}</span>
                      {childrenData[childId].name}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Resumen del niño */}
          <div className="child-summary">
            <h3 className="summary-title">Resumen del Niño</h3>
            <div className="summary-grid">
              <div className="summary-item">
                <div className="summary-value" id="totalActivities">
                  {childData.summary.totalActivities}
                </div>
                <div className="summary-label">Actividades Totales</div>
              </div>
              <div className="summary-item">
                <div className="summary-value" id="dominantEmotion">
                  {childData.summary.dominantEmotion}
                </div>
                <div className="summary-label">Emoción Dominante</div>
              </div>
              <div className="summary-item">
                <div className="summary-value" id="progressStatus">
                  {childData.summary.progress}
                </div>
                <div className="summary-label">Progreso</div>
              </div>
              <div className="summary-item">
                <div className="summary-value" id="lastReportDate">
                  {childData.summary.lastReport}
                </div>
                <div className="summary-label">Último Informe</div>
              </div>
            </div>
          </div>

          {/* Formulario de informe */}
          <div className="report-form">
            <h3 className="form-title">Nuevo Informe Psicológico</h3>
            
            <div className="form-group">
              <label className="form-label" htmlFor="reportTitle">Título del Informe *</label>
              <input
                type="text"
                id="reportTitle"
                className="form-input"
                value={formData.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
                placeholder="Ej: Evaluación mensual - Octubre 2024"
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="reportDate">Fecha *</label>
                <input
                  type="date"
                  id="reportDate"
                  className="form-input"
                  value={formData.date}
                  onChange={(e) => handleInputChange('date', e.target.value)}
                  required
                />
              </div>
              
              <div className="form-group">
                <label className="form-label" htmlFor="emotionalState">Estado Emocional</label>
                <select
                  id="emotionalState"
                  className="form-select"
                  value={formData.emotionalState}
                  onChange={(e) => handleInputChange('emotionalState', e.target.value)}
                >
                  <option value="happy">😊 Felicidad</option>
                  <option value="sad">😢 Tristeza</option>
                  <option value="bored">😴 Aburrimiento</option>
                  <option value="excited">🎉 Emoción</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="observations">Observaciones</label>
              <textarea
                id="observations"
                className="form-textarea"
                value={formData.observations}
                onChange={(e) => handleInputChange('observations', e.target.value)}
                placeholder="Registra observaciones relevantes sobre el comportamiento, emociones y progreso del niño..."
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="recommendations">Recomendaciones</label>
              <textarea
                id="recommendations"
                className="form-textarea"
                value={formData.recommendations}
                onChange={(e) => handleInputChange('recommendations', e.target.value)}
                placeholder="Recomendaciones para padres y cuidadores..."
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="goals">Metas y Objetivos</label>
              <textarea
                id="goals"
                className="form-textarea"
                value={formData.goals}
                onChange={(e) => handleInputChange('goals', e.target.value)}
                placeholder="Metas a trabajar en las próximas sesiones..."
              />
            </div>

            {/* Botones de acción */}
            <div className="action-buttons">
              <button 
                className="btn btn-primary" 
                id="saveBtn"
                onClick={saveReport}
              >
                {isEditing ? '✏️ Actualizar Informe' : '💾 Guardar Informe'}
              </button>
              
              <button 
                className="btn btn-warning" 
                id="editBtn"
                onClick={editReport}
              >
                📝 Editar Informe
              </button>
              
              <button 
                className="btn btn-success" 
                id="downloadBtn"
                onClick={downloadPDF}
              >
                📄 Descargar PDF
              </button>
              
              <button 
                className="btn" 
                id="clearBtn"
                onClick={clearForm}
              >
                🗑️ Limpiar
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Notificación */}
      {notification.show && (
        <div className={`notification ${notification.type} show`}>
          {notification.message}
        </div>
      )}
    </div>
  );
};

export default Reportes;