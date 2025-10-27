import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import Home from './pages/Home/Home';
import Audio from './pages/Audio/AudioDiary'
import './styles/App.css';
import AudioDiary from './pages/Audio/AudioDiary';
import Diary from './pages/Diary/Diary';
import Drawing from './pages/Drawing/Drawing';
import Emotions from './pages/Emotions/Emotions';
function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/audio" element={<AudioDiary/>} />
          <Route path="/diary" element={<Diary/>} />
          <Route path="/drawing" element={<Drawing/>} />
          <Route path="/emotions" element={<Emotions/>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;