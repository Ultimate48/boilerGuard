import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './index.css';
import { SensorProvider } from './context/SensorContext';
import Sidebar from './components/Sidebar';
import ControlPanel from './components/ControlPanel';
import Dashboard from './pages/Dashboard';
import Analytics from './pages/Analytics';
import Alerts from './pages/Alerts';
import About from './pages/About';

export default function App() {
  return (
    <SensorProvider>
      <BrowserRouter>
        <Sidebar />
        <Routes>
          <Route path="/"          element={<Dashboard />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/alerts"    element={<Alerts />} />
          <Route path="/about"     element={<About />} />
        </Routes>
        <ControlPanel />
      </BrowserRouter>
    </SensorProvider>
  );
}
