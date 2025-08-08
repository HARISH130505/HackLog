import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import UserDashboard from './pages/UserDashboard';
import OrganizerPanel from './pages/OrganizerPanel';
import RecruiterPortal from './pages/RecruiterPortal';
import PublicNFTViewer from './pages/PublicNFTViewer';
import './index.css';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Navbar />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<UserDashboard />} />
          <Route path="/organizer" element={<OrganizerPanel />} />
          <Route path="/recruiter" element={<RecruiterPortal />} />
          <Route path="/nft/:hash" element={<PublicNFTViewer />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;