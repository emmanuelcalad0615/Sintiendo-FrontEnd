import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import Home from './pages/Home/Home';
import AdminStats from './pages/Stats/AdminStats';
import AdminProfile from './pages/AdminProfile/AdminProfile';
import AdminProfilesN from './pages/KidsProfile/AdminProfilesN';
import Reportes from './pages/Reports/reportes';
import './styles/App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Register />} />
          <Route path='/stats' element = {<AdminStats />} />
          <Route path='/profilen' element = {<AdminProfilesN />} />
          <Route path='/profile' element = {<AdminProfile />} />
          <Route path='/reports' element = {<Reportes />} />

        </Routes>
      </div>
    </Router>
  );
}

export default App;