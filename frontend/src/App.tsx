import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import HomePage from './components/HomePage';
import AddStation from './components/AddStation';
import EditStation from './components/EditStation';

const App: React.FC = () => {
  const [showAdmin, setShowAdmin] = useState(false);

  return (
    <BrowserRouter>
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary mb-4">
        <div className="container">
          <Link className="navbar-brand" to="/">
            <i className="bi bi-ev-station me-2"></i>
            Charging Stations
          </Link>
          
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/">Home</Link>
            </li>
            {showAdmin && (
              <li className="nav-item">
                <Link className="nav-link" to="/add">Add New</Link>
              </li>
            )}
          </ul>

          <div className="form-check form-switch">
            <input 
              className="form-check-input" 
              type="checkbox"
              checked={showAdmin}
              onChange={(e) => setShowAdmin(e.target.checked)}
              id="adminSwitch"
            />
            <label className="form-check-label text-white" htmlFor="adminSwitch">
              Admin
            </label>
          </div>
        </div>
      </nav>

      <div className="container">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/add" element={<AddStation />} />
          <Route path="/edit/:id" element={<EditStation />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default App;
