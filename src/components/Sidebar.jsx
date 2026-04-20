import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useSensor } from '../context/SensorContext';

const NAV = [
  { path: '/',          label: 'Dashboard',  icon: '⬡' },
  { path: '/analytics', label: 'Analytics',  icon: '◈' },
  { path: '/alerts',    label: 'Alerts',     icon: '⚠' },
  { path: '/about',     label: 'About',      icon: '◉' },
];

const STATUS_COLOR = { safe: '#30e67a', warn: '#e6b030', danger: '#e63030' };
const STATUS_LABEL = { safe: 'ALL SYSTEMS NOMINAL', warn: 'WARNING ACTIVE', danger: 'CRITICAL ALERT' };

export default function Sidebar() {
  const { systemStatus, unacknowledgedCount } = useSensor();
  const color = STATUS_COLOR[systemStatus];

  return (
    <>
      <aside style={{
        position: 'fixed', top: 0, left: 0, bottom: 0,
        width: 220, background: '#0d0d0d',
        borderRight: '1px solid #1e1e1e',
        display: 'flex', flexDirection: 'column',
        zIndex: 100,
        fontFamily: "'Barlow Condensed', sans-serif",
      }}>
        {/* Logo */}
        <div style={{
          padding: '24px 20px 20px',
          borderBottom: '1px solid #1e1e1e',
        }}>
          <div style={{
            fontSize: 11, letterSpacing: 4,
            color: '#555', fontFamily: "'Share Tech Mono', monospace",
            marginBottom: 6,
          }}>SBSEM v2.4</div>
          <div style={{
            fontSize: 22, fontWeight: 900, letterSpacing: 1,
            color: '#e8e0d0', lineHeight: 1.1,
          }}>BOILER<br/>WATCH</div>
          <div style={{
            marginTop: 10, fontSize: 10,
            fontFamily: "'Share Tech Mono', monospace",
            color, letterSpacing: 2,
            animation: systemStatus === 'danger' ? 'blink 1s infinite' : 'none',
          }}>
            ● {STATUS_LABEL[systemStatus]}
          </div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: '16px 0' }}>
          {NAV.map(({ path, label, icon }) => (
            <NavLink key={path} to={path} end={path === '/'} style={({ isActive }) => ({
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '12px 20px',
              textDecoration: 'none',
              fontSize: 15, fontWeight: isActive ? 700 : 400,
              letterSpacing: 1.5,
              color: isActive ? '#e8e0d0' : '#666',
              background: isActive ? '#1a1a1a' : 'transparent',
              borderLeft: isActive ? `2px solid ${color}` : '2px solid transparent',
              transition: 'all 0.2s',
              position: 'relative',
            })}>
              <span style={{ fontSize: 16 }}>{icon}</span>
              {label}
              {label === 'Alerts' && unacknowledgedCount > 0 && (
                <span style={{
                  marginLeft: 'auto',
                  background: '#e63030',
                  color: '#fff',
                  borderRadius: 10,
                  fontSize: 11,
                  fontFamily: "'Share Tech Mono', monospace",
                  padding: '1px 7px',
                  minWidth: 20,
                  textAlign: 'center',
                }}>{unacknowledgedCount}</span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div style={{
          padding: '16px 20px',
          borderTop: '1px solid #1e1e1e',
          fontSize: 10,
          color: '#333',
          fontFamily: "'Share Tech Mono', monospace",
          letterSpacing: 1,
        }}>
          <div>UNIT: BOILER-01</div>
          <div>PLANT: SECTOR-7G</div>
          <div style={{ marginTop: 4, color: '#555' }}>
            {new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
          </div>
        </div>
      </aside>

      {/* Mobile top bar */}
      <div style={{
        display: 'none',
        position: 'fixed', top: 0, left: 0, right: 0,
        height: 60, background: '#0d0d0d',
        borderBottom: '1px solid #1e1e1e',
        alignItems: 'center', justifyContent: 'space-between',
        padding: '0 20px', zIndex: 100,
      }} className="mobile-bar">
        <span style={{ fontFamily: "'Barlow Condensed'", fontWeight: 900, fontSize: 20 }}>BOILERWATCH</span>
      </div>

      <style>{`
        @media (max-width: 768px) {
          aside { display: none !important; }
          .mobile-bar { display: flex !important; }
        }
      `}</style>
    </>
  );
}
