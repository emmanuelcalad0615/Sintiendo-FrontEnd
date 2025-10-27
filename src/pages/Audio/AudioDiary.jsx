import React, { useState, useEffect, useRef } from 'react';
import './AudioDiary.css';

const AudioDiary = () => {
  const [recordings, setRecordings] = useState([]);
  const [isRecording, setIsRecording] = useState(false);
  const [audioName, setAudioName] = useState('');
  const [mediaRecorder, setMediaRecorder] = useState(null);
  const [audioChunks, setAudioChunks] = useState([]);
  const audioRef = useRef(null);

  useEffect(() => {
    const savedRecordings = JSON.parse(localStorage.getItem('audioRecordings')) || [];
    setRecordings(savedRecordings);
  }, []);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      const chunks = [];
      
      recorder.ondataavailable = (event) => {
        chunks.push(event.data);
      };
      
      recorder.onstop = () => {
        const audioBlob = new Blob(chunks, { type: 'audio/webm' });
        const audioUrl = URL.createObjectURL(audioBlob);
        
        const newRecording = {
          id: Date.now(),
          name: audioName || `Audio ${new Date().toLocaleDateString()}`,
          audioUrl,
          date: new Date().toLocaleDateString('es-ES', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          }),
          time: new Date().toLocaleTimeString('es-ES', {
            hour: '2-digit',
            minute: '2-digit'
          }),
          duration: Math.floor((Date.now() - recorder.startTime) / 1000)
        };
        
        const updatedRecordings = [newRecording, ...recordings];
        setRecordings(updatedRecordings);
        localStorage.setItem('audioRecordings', JSON.stringify(updatedRecordings));
        
        setAudioName('');
      };
      
      recorder.start();
      setMediaRecorder(recorder);
      setIsRecording(true);
      setAudioChunks(chunks);
      
    } catch (error) {
      console.error('Error al acceder al micrófono:', error);
      alert('No se pudo acceder al micrófono. Asegúrate de permitir el acceso.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorder) {
      mediaRecorder.stop();
      setIsRecording(false);
      mediaRecorder.stream.getTracks().forEach(track => track.stop());
    }
  };

  const deleteRecording = (id) => {
    const updatedRecordings = recordings.filter(rec => rec.id !== id);
    setRecordings(updatedRecordings);
    localStorage.setItem('audioRecordings', JSON.stringify(updatedRecordings));
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="audio-container">
      {/* Header elegante */}
      <div className="audio-header">
        <div className="header-content">
          <h1 className="audio-title">🎙️ Diario de Voz</h1>
          <p className="audio-subtitle">Expresa tus sentimientos con tu propia voz</p>
          <div className="current-stats">
            <span className="stat-item">{recordings.length} grabaciones</span>
            <span className="stat-item">
              {formatTime(recordings.reduce((total, rec) => total + rec.duration, 0))} minutos
            </span>
          </div>
        </div>
      </div>

      {/* Grabador de audio */}
      <div className="recorder-section">
        <div className="section-card">
          <h2>🎤 Graba tu reflexión</h2>
          <p className="section-description">
            A veces las palabras fluyen mejor cuando las decimos en voz alta
          </p>

          <div className="recorder-controls">
            <div className="name-input">
              <input
                type="text"
                placeholder="Nombre para tu grabación (opcional)"
                value={audioName}
                onChange={(e) => setAudioName(e.target.value)}
                className="audio-name-input"
                disabled={isRecording}
              />
            </div>

            <div className="recorder-buttons">
              {!isRecording ? (
                <button
                  onClick={startRecording}
                  className="record-button start-recording"
                >
                  <span className="button-icon">●</span>
                  Comenzar a grabar
                </button>
              ) : (
                <button
                  onClick={stopRecording}
                  className="record-button stop-recording"
                >
                  <span className="button-icon">■</span>
                  Detener grabación
                </button>
              )}
            </div>

            {isRecording && (
              <div className="recording-status">
                <div className="pulsating-dot"></div>
                <span>Grabando en curso...</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Biblioteca de audios */}
      <div className="library-section">
        <div className="section-card">
          <div className="section-header">
            <h2>📚 Tu biblioteca de voz</h2>
            <span className="entries-count">{recordings.length} grabaciones</span>
          </div>

          {recordings.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">🎵</div>
              <h3>Tu diario de voz está esperando</h3>
              <p>Presiona el botón rojo para comenzar tu primera grabación</p>
            </div>
          ) : (
            <div className="audio-grid">
              {recordings.map(recording => (
                <div key={recording.id} className="audio-card">
                  <div className="audio-card-header">
                    <div className="audio-info">
                      <h3 className="audio-name">{recording.name}</h3>
                      <div className="audio-meta">
                        <span className="audio-date">{recording.date}</span>
                        <span className="audio-time">{recording.time}</span>
                        <span className="audio-duration">
                          ⏱️ {formatTime(recording.duration)}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => deleteRecording(recording.id)}
                      className="delete-btn"
                      title="Eliminar grabación"
                    >
                      ×
                    </button>
                  </div>

                  <div className="audio-player">
                    <audio
                      ref={audioRef}
                      controls
                      src={recording.audioUrl}
                      className="audio-element"
                    />
                  </div>

                  <div className="audio-card-footer">
                    <span className="audio-id">#{recording.id.toString().slice(-4)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AudioDiary;