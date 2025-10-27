import React, { useState, useEffect } from 'react';
import './Emotions.css';
import emotionService from '../../services/EmotionService';

const Emotions = ({ entryId }) => { // 👈 le pasas el id de la entrada activa
  const [emotions, setEmotions] = useState([]);
  const [selectedEmotion, setSelectedEmotion] = useState('');
  const [note, setNote] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchRecentEmotions();
  }, []);

  const fetchRecentEmotions = async () => {
    const res = await emotionService.getRecentEmotions();
    if (res.ok) {
      setEmotions(res.data);
    } else {
      console.error("Error al obtener emociones:", res.message);
    }
  };

  const emotionData = [
    { name: 'feliz', emoji: '😊', gradient: 'linear-gradient(135deg, #FFD93D 0%, #FF9A3D 100%)' },
    { name: 'triste', emoji: '😢', gradient: 'linear-gradient(135deg, #6B8EFF 0%, #87CEEB 100%)' },
    { name: 'enojado', emoji: '😠', gradient: 'linear-gradient(135deg, #FF6B6B 0%, #FF8E6B 100%)' },
    { name: 'emocionado', emoji: '🤩', gradient: 'linear-gradient(135deg, #9B59B6 0%, #BD69B6 100%)' },
    { name: 'asustado', emoji: '😨', gradient: 'linear-gradient(135deg, #95A5A6 0%, #BDC3C7 100%)' },
    { name: 'sorprendido', emoji: '😲', gradient: 'linear-gradient(135deg, #F39C12 0%, #F1C40F 100%)' },
    { name: 'calmado', emoji: '😌', gradient: 'linear-gradient(135deg, #27AE60 0%, #2ECC71 100%)' },
    { name: 'ansioso', emoji: '😰', gradient: 'linear-gradient(135deg, #E67E22 0%, #F39C12 100%)' },
    { name: 'amoroso', emoji: '🥰', gradient: 'linear-gradient(135deg, #E84393 0%, #FD79A8 100%)' },
    { name: 'confiado', emoji: '😎', gradient: 'linear-gradient(135deg, #0984E3 0%, #74B9FF 100%)' }
  ];

  const handleSaveEmotion = async () => {
    if (!selectedEmotion || !entryId) return alert("Selecciona una emoción y una entrada.");

    const selected = emotionData.find(e => e.name === selectedEmotion);
    const emotionPayload = {
      emotion_type: selectedEmotion,
      intensity: 5, // o usa un slider si quieres
      icon: selected.emoji,
      notes: note,
    };

    setLoading(true);
    const res = await emotionService.addEmotionToEntry(entryId, emotionPayload);
    setLoading(false);

    if (res.ok) {
      setNote('');
      setSelectedEmotion('');
      fetchRecentEmotions();
    } else {
      alert(res.message || "Error al guardar la emoción");
    }
  };

  const handleDelete = async (id) => {
    const res = await emotionService.deleteEmotion(id);
    if (res.ok) {
      fetchRecentEmotions();
    } else {
      console.error("Error al eliminar emoción:", res.message);
    }
  };

  const totalEntries = emotions.length;
  const emotionStats = emotions.reduce((acc, e) => {
    acc[e.emotion_type] = (acc[e.emotion_type] || 0) + 1;
    return acc;
  }, {});


  return (
    <div className="emotions-container">
      {/* Header elegante */}
      <div className="emotions-header">
        <div className="header-content">
          <h1 className="emotions-title">🌊 Mapa Emocional</h1>
          <p className="emotions-subtitle">Explora y comprende tu mundo interior</p>
          <div className="current-stats">
            <span className="stat-item">{totalEntries} registros</span>
            <span className="stat-item">{Object.keys(emotionStats).length} emociones únicas</span>
          </div>
        </div>
      </div>

      {/* Selector de emociones */}
      <div className="emotions-selector-section">
        <div className="section-card">
          <h2>¿Qué emoción resuena contigo hoy?</h2>
          <p className="section-description">Selecciona la emoción que mejor describe cómo te sientes en este momento</p>
          
          <div className="emotions-grid">
            {emotionData.map(emotion => (
              <div 
                key={emotion.name}
                className={`emotion-card ${selectedEmotion === emotion.name ? 'selected' : ''}`}
                onClick={() => setSelectedEmotion(emotion.name)}
                style={{ 
                  background: selectedEmotion === emotion.name ? emotion.gradient : '#ffffff',
                  border: `2px solid ${emotion.color}20`
                }}
              >
                <div className="emotion-emoji">{emotion.emoji}</div>
                <span className="emotion-name">{emotion.name}</span>
                {selectedEmotion === emotion.name && (
                  <div className="selection-indicator">✓</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Nota y guardado */}
      {selectedEmotion && (
        <div className="note-section">
          <div className="section-card">
            <h3>Comparte tu experiencia</h3>
            <p>¿Qué hay detrás de esta emoción? ¿Qué la desencadenó?</p>
            
            <textarea
              placeholder="Escribe libremente sobre lo que estás sintiendo..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="note-textarea"
              rows="3"
            />
            
            <button 
              onClick={handleSaveEmotion} 
              className="save-emotion-btn"
            >
              <span className="btn-icon">💫</span>
              Guardar emoción
            </button>
          </div>
        </div>
      )}

      {/* Estadísticas */}
      {totalEntries > 0 && (
        <div className="stats-section">
          <div className="section-card">
            <h2>📈 Tu panorama emocional</h2>
            <p>Distribución de tus emociones registradas</p>
            
            <div className="stats-grid">
              {Object.entries(emotionStats)
                .sort(([,a], [,b]) => b - a)
                .map(([emotion, count]) => {
                  const emotionInfo = emotionData.find(e => e.name === emotion);
                  const percentage = Math.round((count / totalEntries) * 100);
                  
                  return (
                    <div key={emotion} className="stat-item">
                      <div className="stat-header">
                        <span className="stat-emoji">{emotionInfo?.emoji || '❓'}</span>
                        <span className="stat-name">{emotion}</span>
                        <span className="stat-count">{count}</span>
                      </div>
                      <div className="stat-bar">
                        <div 
                          className="stat-progress"
                          style={{ 
                            width: `${percentage}%`,
                            background: emotionInfo?.gradient || '#667eea'
                          }}
                        />
                      </div>
                      <span className="stat-percentage">{percentage}%</span>
                    </div>
                  );
                })}
            </div>
          </div>
        </div>
      )}

      {/* Historial */}
      <div className="history-section">
        <div className="section-card">
          <div className="section-header">
            <h2>📖 Tu diario emocional</h2>
            <span className="entries-count">{totalEntries} registros</span>
          </div>
          
          {totalEntries === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">🌱</div>
              <h3>Tu journey emocional comienza aquí</h3>
              <p>Cada emoción que registres es una semilla de autoconocimiento</p>
            </div>
          ) : (
            <div className="history-timeline">
              {emotions.map(entry => {
                const emotionInfo = emotionData.find(e => e.name === entry.emotion);
                
                return (
                  <div key={entry.id} className="timeline-item">
                    <div 
                      className="timeline-badge"
                      style={{ background: emotionInfo?.gradient }}
                    >
                      {emotionInfo?.emoji}
                    </div>
                    
                    <div className="timeline-content">
                      <div className="timeline-header">
                        <h4 className="emotion-title">{entry.emotion}</h4>
                        <span className="timeline-time">{entry.time}</span>
                        <button 
                          onClick={() => handleDelete(entry.id)}
                          className="delete-btn"
                          title="Eliminar registro"
                        >
                          ×
                        </button>
                      </div>
                      
                      <span className="timeline-date">{entry.date}</span>
                      
                      {entry.note && (
                        <p className="timeline-note">{entry.note}</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Emotions;