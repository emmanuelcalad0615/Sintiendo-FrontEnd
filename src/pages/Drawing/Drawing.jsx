import React, { useState, useRef, useEffect } from 'react';
import './Drawing.css';

const Drawing = () => {
  const [drawings, setDrawings] = useState([]);
  const [currentColor, setCurrentColor] = useState('#FF6B6B');
  const [brushSize, setBrushSize] = useState(5);
  const [currentDrawing, setCurrentDrawing] = useState(null);
  const [drawingName, setDrawingName] = useState('');
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [context, setContext] = useState(null);

  const colors = [
    '#FF6B6B', '#FF9A3D', '#FFD93D', '#6BCB77', 
    '#4D96FF', '#9B59B6', '#E84393', '#000000', '#FFFFFF'
  ];

  const brushSizes = [2, 5, 10, 15, 20];

  useEffect(() => {
    const savedDrawings = JSON.parse(localStorage.getItem('childDrawings')) || [];
    setDrawings(savedDrawings);
  }, []);

  useEffect(() => {
    if (canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      ctx.lineWidth = brushSize;
      ctx.strokeStyle = currentColor;
      setContext(ctx);
    }
  }, [currentColor, brushSize]);

  const startDrawing = (e) => {
    if (!context) return;
    setIsDrawing(true);
    context.beginPath();
    context.moveTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY);
  };

  const draw = (e) => {
    if (!isDrawing || !context) return;
    
    context.lineTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY);
    context.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    if (context && canvasRef.current) {
      context.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    }
  };

  const saveDrawing = () => {
    if (canvasRef.current) {
      const dataUrl = canvasRef.current.toDataURL('image/png');
      const newDrawing = {
        id: Date.now(),
        name: drawingName || `Dibujo ${new Date().toLocaleDateString()}`,
        image: dataUrl,
        date: new Date().toLocaleDateString('es-ES', { 
          year: 'numeric', 
          month: 'long', 
          day: 'numeric' 
        }),
        time: new Date().toLocaleTimeString('es-ES', {
          hour: '2-digit',
          minute: '2-digit'
        })
      };
      
      const updatedDrawings = [newDrawing, ...drawings];
      setDrawings(updatedDrawings);
      localStorage.setItem('childDrawings', JSON.stringify(updatedDrawings));
      
      setDrawingName('');
      clearCanvas();
      
      // Mostrar mensaje de éxito
      alert('¡Dibujo guardado! 🎨');
    }
  };

  const deleteDrawing = (id) => {
    const updatedDrawings = drawings.filter(drawing => drawing.id !== id);
    setDrawings(updatedDrawings);
    localStorage.setItem('childDrawings', JSON.stringify(updatedDrawings));
  };

  return (
    <div className="drawing-container">
      {/* Header colorido */}
      <div className="drawing-header">
        <div className="header-content">
          <h1 className="drawing-title">🎨 Mundo Mágico de Dibujos</h1>
          <p className="drawing-subtitle">¡Donde tu imaginación cobra vida!</p>
          <div className="current-stats">
            <span className="stat-item">{drawings.length} dibujos creados</span>
          </div>
        </div>
      </div>

      {/* Área de dibujo */}
      <div className="drawing-section">
        <div className="section-card">
          <h2>✨ ¡Crea tu obra maestra!</h2>
          <p className="section-description">
            Usa los colores y pinceles para dibujar lo que sientes
          </p>

          <div className="drawing-area">
            <div className="tools-panel">
              <div className="color-palette">
                <h3>🌈 Colores</h3>
                <div className="colors-grid">
                  {colors.map(color => (
                    <button
                      key={color}
                      className={`color-btn ${currentColor === color ? 'selected' : ''}`}
                      style={{ 
                        background: color,
                        border: color === '#FFFFFF' ? '2px solid #ccc' : 'none'
                      }}
                      onClick={() => setCurrentColor(color)}
                    />
                  ))}
                </div>
              </div>

              <div className="brush-sizes">
                <h3>🖌️ Tamaño del pincel</h3>
                <div className="sizes-grid">
                  {brushSizes.map(size => (
                    <button
                      key={size}
                      className={`size-btn ${brushSize === size ? 'selected' : ''}`}
                      onClick={() => setBrushSize(size)}
                    >
                      <div 
                        className="brush-preview"
                        style={{ 
                          width: size * 2 + 'px', 
                          height: size * 2 + 'px',
                          background: currentColor
                        }}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="drawing-actions">
                <button onClick={clearCanvas} className="action-btn clear-btn">
                  🧹 Limpiar
                </button>
                <input
                  type="text"
                  placeholder="Nombre de tu dibujo"
                  value={drawingName}
                  onChange={(e) => setDrawingName(e.target.value)}
                  className="drawing-name-input"
                />
                <button 
                  onClick={saveDrawing} 
                  className="action-btn save-btn"
                  disabled={!drawingName}
                >
                  💾 Guardar dibujo
                </button>
              </div>
            </div>

            <div className="canvas-container">
              <canvas
                ref={canvasRef}
                width="600"
                height="400"
                onMouseDown={startDrawing}
                onMouseMove={draw}
                onMouseUp={stopDrawing}
                onMouseLeave={stopDrawing}
                className="drawing-canvas"
              />
              <div className="canvas-overlay">
                <span>¡Dibuja aquí! 🎨</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Galería de dibujos */}
      <div className="gallery-section">
        <div className="section-card">
          <div className="section-header">
            <h2>🖼️ Tu Galería de Arte</h2>
            <span className="entries-count">{drawings.length} obras</span>
          </div>

          {drawings.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">🖌️</div>
              <h3>Tu galería está esperando</h3>
              <p>¡Crea tu primer dibujo y lo verás aquí!</p>
            </div>
          ) : (
            <div className="drawings-grid">
              {drawings.map(drawing => (
                <div key={drawing.id} className="drawing-card">
                  <div className="drawing-image">
                    <img src={drawing.image} alt={drawing.name} />
                    <button
                      onClick={() => deleteDrawing(drawing.id)}
                      className="delete-drawing-btn"
                      title="Eliminar dibujo"
                    >
                      ×
                    </button>
                  </div>
                  
                  <div className="drawing-info">
                    <h3 className="drawing-card-name">{drawing.name}</h3>
                    <div className="drawing-meta">
                      <span className="drawing-date">{drawing.date}</span>
                      <span className="drawing-time">{drawing.time}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Tips creativos */}
      <div className="tips-section">
        <div className="section-card">
          <h2>💡 Ideas para dibujar</h2>
          <div className="tips-grid">
            <div className="tip-card">
              <span className="tip-emoji">🐱</span>
              <h3>Tu mascota favorita</h3>
              <p>¿Cómo sería tu mascota ideal?</p>
            </div>
            <div className="tip-card">
              <span className="tip-emoji">🏠</span>
              <h3>Tu casa soñada</h3>
              <p>¿Cómo te gustaría que fuera tu casa?</p>
            </div>
            <div className="tip-card">
              <span className="tip-emoji">🌳</span>
              <h3>Un árbol mágico</h3>
              <p>¿Qué frutos daría un árbol mágico?</p>
            </div>
            <div className="tip-card">
              <span className="tip-emoji">🤗</span>
              <h3>Cómo te sientes</h3>
              <p>Dibuja tu emoción de hoy</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Drawing;