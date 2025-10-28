import React, { useState, useEffect } from 'react';
import { Doughnut, Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';
import './AdminStats.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const AdminStats = ({ onNavigate }) => {
  // Datos de ejemplo para los niños
  const childrenData = {
    lucas: {
      name: "Lucas Martínez",
      emotions: {
        happy: 35,
        sad: 20,
        bored: 15,
        excited: 30
      },
      weeklyData: {
        labels: ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"],
        happy: [4, 3, 5, 6, 4, 7, 5],
        sad: [2, 3, 1, 2, 1, 0, 1],
        bored: [1, 2, 1, 0, 2, 1, 1],
        excited: [3, 2, 3, 2, 3, 2, 4]
      }
    },
    sofia: {
      name: "Sofía García",
      emotions: {
        happy: 25,
        sad: 15,
        bored: 30,
        excited: 30
      },
      weeklyData: {
        labels: ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"],
        happy: [3, 4, 2, 3, 5, 4, 3],
        sad: [1, 0, 2, 1, 0, 1, 2],
        bored: [4, 5, 6, 4, 3, 2, 4],
        excited: [2, 1, 0, 2, 2, 3, 1]
      }
    },
    mateo: {
      name: "Mateo Rodríguez",
      emotions: {
        happy: 40,
        sad: 10,
        bored: 20,
        excited: 30
      },
      weeklyData: {
        labels: ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"],
        happy: [5, 6, 4, 7, 5, 8, 6],
        sad: [1, 0, 2, 1, 0, 0, 1],
        bored: [2, 3, 2, 1, 3, 1, 2],
        excited: [2, 1, 2, 1, 2, 1, 1]
      }
    }
  };

  const [currentChild, setCurrentChild] = useState('lucas');
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const childData = childrenData[currentChild];

  // Datos para el gráfico circular
  const emotionChartData = {
    labels: ['Felicidad', 'Tristeza', 'Aburrimiento', 'Emoción'],
    datasets: [
      {
        data: [
          childData.emotions.happy,
          childData.emotions.sad,
          childData.emotions.bored,
          childData.emotions.excited
        ],
        backgroundColor: [
          '#F59E0B',
          '#3B82F6',
          '#10B981',
          '#EC4899'
        ],
        borderWidth: 2,
        borderColor: '#ffffff'
      }
    ]
  };

  const emotionChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          padding: 20,
          usePointStyle: true,
          font: {
            size: 12
          }
        }
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            return `${context.label}: ${context.raw}%`;
          }
        }
      }
    },
    cutout: '60%'
  };

  // Datos para el gráfico de líneas
  const weeklyChartData = {
    labels: childData.weeklyData.labels,
    datasets: [
      {
        label: 'Felicidad',
        data: childData.weeklyData.happy,
        borderColor: '#F59E0B',
        backgroundColor: 'rgba(245, 158, 11, 0.1)',
        tension: 0.4,
        fill: true
      },
      {
        label: 'Tristeza',
        data: childData.weeklyData.sad,
        borderColor: '#3B82F6',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        tension: 0.4,
        fill: true
      },
      {
        label: 'Aburrimiento',
        data: childData.weeklyData.bored,
        borderColor: '#10B981',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        tension: 0.4,
        fill: true
      },
      {
        label: 'Emoción',
        data: childData.weeklyData.excited,
        borderColor: '#EC4899',
        backgroundColor: 'rgba(236, 72, 153, 0.1)',
        tension: 0.4,
        fill: true
      }
    ]
  };

  const weeklyChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          padding: 15,
          usePointStyle: true
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Cantidad de registros'
        }
      }
    }
  };

  // Función para encontrar la emoción dominante
  const getDominantEmotion = () => {
    const emotions = childData.emotions;
    let dominantEmotion = 'happy';
    let maxPercent = emotions.happy;
    
    if (emotions.sad > maxPercent) {
      dominantEmotion = 'sad';
      maxPercent = emotions.sad;
    }
    if (emotions.bored > maxPercent) {
      dominantEmotion = 'bored';
      maxPercent = emotions.bored;
    }
    if (emotions.excited > maxPercent) {
      dominantEmotion = 'excited';
      maxPercent = emotions.excited;
    }
    
    return dominantEmotion;
  };

  const dominantEmotion = getDominantEmotion();
  
  const getEmotionIcon = (emotion) => {
    switch(emotion) {
      case 'happy': return '😊';
      case 'sad': return '😢';
      case 'bored': return '😴';
      case 'excited': return '🎉';
      default: return '😊';
    }
  };

  const getEmotionName = (emotion) => {
    switch(emotion) {
      case 'happy': return 'Felicidad';
      case 'sad': return 'Tristeza';
      case 'bored': return 'Aburrimiento';
      case 'excited': return 'Emoción';
      default: return 'Felicidad';
    }
  };

  const changeChild = (childId) => {
    setCurrentChild(childId);
    setDropdownOpen(false);
  };

  const goToDashboard = () => {
    onNavigate('dashboard');
  };

  return (
    <div className="admin-container">
      {/* Bolitas flotantes */}
      <div className="floating-bubbles">
        <div className="bubble"></div>
        <div className="bubble"></div>
        <div className="bubble"></div>
        <div className="bubble"></div>
        <div className="bubble"></div>
      </div>

      {/* Header */}
      <header className="admin-header">
        <div className="logo-text">SINTIENDO</div>
        <button className="btn-dashboard" onClick={goToDashboard}>
          ← Volver al Dashboard
        </button>
      </header>

      {/* Contenido principal */}
      <main className="admin-content">
        <div className="admin-card">
          <h1 className="page-title">Estadísticas Emocionales</h1>
          <p className="page-subtitle">Seguimiento del bienestar emocional</p>
          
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

          {/* Estadísticas principales */}
          <div className="stats-overview">
            {/* Gráfico circular */}
            <div className="chart-container">
              <h3 className="chart-title">Distribución Emocional</h3>
              <div className="chart-wrapper">
                <Doughnut data={emotionChartData} options={emotionChartOptions} />
              </div>
            </div>

            {/* Resumen emocional */}
            <div className="emotion-summary">
              <h3 className="summary-title">Resumen Emocional</h3>
              <div className="dominant-emotion">
                <div className="dominant-label">Emoción Dominante</div>
                <div className="dominant-value">
                  <span>{getEmotionIcon(dominantEmotion)}</span>
                  <span>{getEmotionName(dominantEmotion)}</span>
                </div>
              </div>
              <div className="emotion-details">
                <div className="emotion-item">
                  <div className="emotion-icon happy-bg">😊</div>
                  <div className="emotion-info">
                    <div className="emotion-name">Felicidad</div>
                    <div className="emotion-percent happy-text">
                      {childData.emotions.happy}%
                    </div>
                  </div>
                </div>
                <div className="emotion-item">
                  <div className="emotion-icon sad-bg">😢</div>
                  <div className="emotion-info">
                    <div className="emotion-name">Tristeza</div>
                    <div className="emotion-percent sad-text">
                      {childData.emotions.sad}%
                    </div>
                  </div>
                </div>
                <div className="emotion-item">
                  <div className="emotion-icon bored-bg">😴</div>
                  <div className="emotion-info">
                    <div className="emotion-name">Aburrimiento</div>
                    <div className="emotion-percent bored-text">
                      {childData.emotions.bored}%
                    </div>
                  </div>
                </div>
                <div className="emotion-item">
                  <div className="emotion-icon excited-bg">🎉</div>
                  <div className="emotion-info">
                    <div className="emotion-name">Emoción</div>
                    <div className="emotion-percent excited-text">
                      {childData.emotions.excited}%
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Evolución semanal */}
          <div className="weekly-evolution">
            <h3 className="chart-title">Evolución Semanal</h3>
            <div className="evolution-chart">
              <Line data={weeklyChartData} options={weeklyChartOptions} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminStats;