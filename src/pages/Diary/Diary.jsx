import React, { useState, useEffect } from 'react';
import './Diary.css';
import diaryService from "../../services/DiaryService";
import Drawing from "../Drawing/Drawing";



const Diary = () => {
  const [entries, setEntries] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [activeEntry, setActiveEntry] = useState(null);
  const [currentDate] = useState(new Date().toLocaleDateString('es-ES', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }));

useEffect(() => {
  const fetchEntries = async () => {
    const res = await diaryService.getEntries();
    if (res.ok) {
      setEntries(res.data);

      // 🔍 Buscar si hay una entrada del día actual
      const today = new Date().toISOString().split("T")[0];
      const todayEntry = res.data.find(entry => entry.entry_date === today);

      if (todayEntry) {
        console.log("✅ Activando la entrada de hoy:", todayEntry);
        setActiveEntry(todayEntry);
      } else {
        console.log("⚠️ No hay entrada para hoy.");
      }
    } else {
      console.error(res.message);
    }
  };

  fetchEntries();
}, []);


const handleSaveEntry = async () => {
  if (!title || !content) return;

  const payload = {
    title,
    content,
    entry_date: new Date().toISOString().split("T")[0],
    emotions: [],
  };

  const res = await diaryService.createEntry(payload);
  console.log("Respuesta del backend:", res);

  if (res.ok) {
    setEntries([res.data, ...entries]);
    setActiveEntry(res.data); // 👈 la entrada recién creada queda activa
    setTitle("");
    setContent("");
  } else {
    console.error(res.message);
  }
};


const deleteEntry = async (id) => {
  const res = await diaryService.deleteEntry(id);
  if (res.ok) {
    setEntries(entries.filter((e) => e.id !== id));
  } else {
    console.error(res.message);
  }
};
const wordCount = content.split(/\s+/).filter(word => word.length > 0).length;



  console.log("🧩 activeEntry:", activeEntry);

  return (
    <div className="diary-container">
      {/* Header elegante */}
      <div className="diary-header">
        <div className="header-content">
          <h1 className="diary-title">✨ Mi Diario Íntimo</h1>
          <p className="diary-subtitle">Donde las palabras encuentran su refugio</p>
          <div className="current-date">{currentDate}</div>
        </div>
        <div className="header-stats">
          <div className="stat">
            <span className="stat-number">{entries.length}</span>
            <span className="stat-label">entradas</span>
          </div>
        </div>
      </div>

      {/* Editor de diario */}
      <div className="diary-editor">
        <div className="editor-header">
          <h2>📝 Nueva entrada</h2>
          <div className="word-count">{wordCount} palabras</div>
        </div>
        
        <input
          type="text"
          placeholder="Título de tu reflexión..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="title-input"
        />
        
        <textarea
          placeholder="Escribe libremente... ¿Cómo fue tu día? ¿Qué aprendiste? ¿Qué sueñas?..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="content-textarea"
          rows="6"
        />
        
        <button 
          onClick={handleSaveEntry} 
          className="save-button"
          disabled={!title || !content}
        >
          <span className="button-icon">💫</span>
          Guardar en mi diario
        </button>
      </div>

      {/* Entradas anteriores */}
      <div className="entries-section">
        <div className="section-header">
          <h2>📚 Archivo de memorias</h2>
          <span className="entries-count">{entries.length} entradas</span>
        </div>
        
        {entries.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📖</div>
            <h3>Tu diario espera tu primera historia</h3>
            <p>Cada palabra que escribes es un paso en tu journey personal</p>
          </div>
        ) : (
          <div className="entries-grid">
            {entries.map(entry => (
              <div key={entry.id} className="diary-card">
                <div className="card-header">
                  <div className="card-date">
                    <span className="date">{entry.date}</span>
                    <span className="time">{entry.timestamp}</span>
                  </div>
                  <button 
                    onClick={() => deleteEntry(entry.id)}
                    className="delete-btn"
                    title="Eliminar entrada"
                  >
                    ×
                  </button>
                </div>
                
                <h3 className="card-title">{entry.title}</h3>
                
                <p className="card-content">{entry.content}</p>
                
                <div className="card-footer">
                  <span className="read-time">
                    ⏱️ {Math.ceil(entry.content.split(/\s+/).length / 200)} min lectura
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
     {activeEntry ? (
  <div className="drawing-section-wrapper">
    <h2>🎨 Dibuja para la entrada: {activeEntry.title}</h2>
    <Drawing key={activeEntry.id} diaryEntryId={activeEntry.id} />
  </div>
) : (
  <p className="no-active-entry">
    ✍️ Crea o selecciona una entrada para empezar a dibujar.
  </p>
  
)}
    </div>
    

    
  );
};

export default Diary;