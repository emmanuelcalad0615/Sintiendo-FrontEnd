import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import Home from './pages/Home/Home';
//import AdminStats from './pages/Stats/AdminStats';
import AdminProfile from './pages/AdminProfile/AdminProfile';
import AdminProfilesN from './pages/KidsProfile/AdminProfilesN';
import Reportes from './pages/Reports/reportes';
import DiarioMagico from './pages/Diary/DiarioMagico';
import ArteEmociones from './pages/Drawings/ArteEmociones';
import MundoEmojis from './pages/Emojis/MundoEmojis';
import EstudioGrabacion from './pages/Recordings/EstudioGrabacion';
import './styles/App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Register />} />
          <Route path='/profilen' element = {<AdminProfilesN />} />
          <Route path='/profile' element = {<AdminProfile />} />
          <Route path='/reports' element = {<Reportes />} />
          <Route path='/diary' element = {<DiarioMagico />} />
          <Route path='/recordings' element = {<EstudioGrabacion />} />
          <Route path='/drawings' element = {<ArteEmociones />} />
          <Route path='/emojis' element = {<MundoEmojis />} />

        </Routes>
      </div>
    </Router>
  );
}

export default App;