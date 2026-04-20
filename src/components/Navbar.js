import React from 'react';
import { NavLink } from 'react-router-dom';
import { useSensors } from '../context/SensorContext';

const STATUS_COLOR = { safe: '#00c853', warn: '#ff9800', danger: '#ff1744' };
const STATUS_LABEL = { safe: 'ALL SYSTEMS NOMINAL', warn: 'WARNING DETECTED', danger: 'CRITICAL ALERT' };

export default function Navbar() {
  const { systemStatus, activeAlerts, emergencyMode } = useSensors();
  const color = STATUS_COLOR[systemStatus];

  return (
    <nav style={{
      background: '#0d0d0d',
      borderBottom: `1px solid ${systemStatus === 'danger' ? '#ff174433' : '#1e1e1e'}`,
      padding: '0 24px',
      display: 'flex',
      alignItems: 'center',
      height: 56,
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      gap: 0,
    }}>
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginRight: 40 }}>
        <div style={{
          width: 28, height: 28,
          background: `conic-gradient(${color} 0deg, #1a1a1a 0deg)`,
          borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          animation: emergencyMode ? 'pulse-danger 0.8s infinite' : 'none',
        }}>
          <div style={{ width: 16, height: 16, background: '#0d0d0d', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ width: 8, height: 8, background: color, borderRadius: '50%' }} />
          </div>
        </div>
        <span style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: 18, fontWeight: 700, letterSpacing: 3, color: '#e8e8e8' }}>
          BOILER<span style={{ color: '#ff3d00' }}>GUARD</span>
        </span>
      </div>

      {/* Nav links */}
      {[
        { to: '/', label: 'DASHBOARD' },
        { to: '/analytics', label: 'ANALYTICS' },
        { to: '/alerts', label: 'ALERTS', badge: activeAlerts.length },
        { to: '/about', label: 'ABOUT' },
      ].map(({ to, label, badge }) => (
        <NavLink key={to} to={to} end={to === '/'} style={({ isActive }) => ({
          fontFamily: 'Rajdhani, sans-serif',
          fontWeight: 600,
          fontSize: 13,
          letterSpacing: 2,
          color: isActive ? '#ff3d00' : '#888',
          textDecoration: 'none',
          padding: '0 16px',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          borderBottom: isActive ? '2px solid #ff3d00' : '2px solid transparent',
          transition: 'all 0.2s',
          position: 'relative',
        })}>
          {label}
          {badge > 0 && (
            <span style={{
              position: 'absolute', top: 8, right: 4,
              background: '#ff1744', color: '#fff',
              borderRadius: '50%', width: 16, height: 16,
              fontSize: 10, display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'Share Tech Mono, monospace',
              animation: 'pulse-danger 1.2s infinite',
            }}>{badge > 9 ? '9+' : badge}</span>
          )}
        </NavLink>
      ))}

      {/* Status pill */}
      <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{
          width: 7, height: 7, borderRadius: '50%', background: color,
          animation: systemStatus !== 'safe' ? 'pulse-danger 1s infinite' : 'none',
          boxShadow: `0 0 8px ${color}`,
        }} />
        <span className="nav-status-label" style={{
          fontFamily: 'Share Tech Mono, monospace',
          fontSize: 11, color: color, letterSpacing: 1,
        }}>{STATUS_LABEL[systemStatus]}</span>
      </div>
    </nav>
  );
}
