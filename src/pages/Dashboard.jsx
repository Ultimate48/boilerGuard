import React, { useState, useEffect } from 'react';
import { useSensor, LABELS, UNITS } from '../context/SensorContext';
import Gauge from '../components/Gauge';

const STATUS_COLOR = { safe: '#30e67a', warn: '#e6b030', danger: '#e63030' };

function BoilerDiagram({ systemStatus }) {
  const color = STATUS_COLOR[systemStatus];
  const [flame, setFlame] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setFlame(f => (f + 1) % 3), 400);
    return () => clearInterval(t);
  }, []);

  const flameH = [28, 32, 26][flame];

  return (
    <svg viewBox="0 0 200 220" width="100%" style={{ maxWidth: 200 }}>
      {/* Pipes */}
      <rect x="88" y="10" width="24" height="30" fill="#222" stroke="#333" strokeWidth="1"/>
      <text x="100" y="8" textAnchor="middle" fontSize="7" fill="#555" fontFamily="'Share Tech Mono'">STEAM OUT</text>

      {/* Main boiler body */}
      <rect x="30" y="40" width="140" height="110" rx="8" fill="#1a1a1a" stroke={color} strokeWidth="1.5"
        style={{ filter: `drop-shadow(0 0 8px ${color}44)`, transition: 'all 0.5s' }}/>

      {/* Heating coils */}
      {[70, 85, 100, 115].map((y, i) => (
        <line key={i} x1="45" y1={y} x2="155" y2={y} stroke="#2a2a2a" strokeWidth="3"/>
      ))}

      {/* Water level indicator */}
      <rect x="36" y="55" width="10" height="90" fill="#111" stroke="#2a2a2a" strokeWidth="1"/>
      <rect x="37" y={55 + 90 * 0.28} width="8" height={90 * 0.72} fill="#1a3a5a" opacity="0.8"/>
      <text x="41" y="52" textAnchor="middle" fontSize="6" fill="#555" fontFamily="'Share Tech Mono'">H₂O</text>

      {/* Pressure gauge circle */}
      <circle cx="130" cy="90" r="22" fill="#111" stroke={color} strokeWidth="1.5"
        style={{ filter: `drop-shadow(0 0 4px ${color}33)` }}/>
      <text x="130" y="87" textAnchor="middle" fontSize="7" fill={color} fontFamily="'Share Tech Mono'" fontWeight="bold">PRESS</text>
      <text x="130" y="97" textAnchor="middle" fontSize="6" fill="#888" fontFamily="'Share Tech Mono'">● LIVE</text>

      {/* Flame */}
      <ellipse cx="100" cy={170 + (32 - flameH) / 2} rx="18" ry={flameH / 2}
        fill={systemStatus === 'danger' ? '#e63030' : '#e67830'} opacity="0.8"
        style={{ transition: 'all 0.3s' }}/>
      <ellipse cx="100" cy={170 + (32 - flameH) / 2 + 4} rx="10" ry={flameH / 3}
        fill={systemStatus === 'danger' ? '#ff6060' : '#ffaa50'} opacity="0.9"/>

      {/* Base */}
      <rect x="25" y="150" width="150" height="12" rx="2" fill="#111" stroke="#2a2a2a" strokeWidth="1"/>
      <rect x="20" y="162" width="160" height="8" rx="2" fill="#0d0d0d" stroke="#222" strokeWidth="1"/>

      {/* Feed water inlet */}
      <rect x="150" y="100" width="30" height="16" rx="2" fill="#222" stroke="#333" strokeWidth="1"/>
      <text x="178" y="111" textAnchor="end" fontSize="6" fill="#444" fontFamily="'Share Tech Mono'">INLET</text>

      {/* Status text */}
      <text x="100" y="210" textAnchor="middle" fontSize="9" fontFamily="'Barlow Condensed'" letterSpacing="3"
        fill={color} fontWeight="700"
        style={{ animation: systemStatus === 'danger' ? 'blink 1s infinite' : 'none' }}>
        {systemStatus === 'safe' ? 'OPERATING NORMAL' : systemStatus === 'warn' ? 'CAUTION MODE' : '⚠ CRITICAL STATE'}
      </text>
    </svg>
  );
}

function AlertTicker({ alerts }) {
  if (!alerts.length) return null;
  const items = alerts.slice(0, 8);
  const text = items.map(a => `⚠ ${a.message}`).join('    ///    ');

  return (
    <div style={{
      background: '#1a0a0a', border: '1px solid #e6303022',
      borderRadius: 3, padding: '8px 0', overflow: 'hidden',
      marginBottom: 20,
    }}>
      <div style={{
        display: 'flex', whiteSpace: 'nowrap',
        animation: 'ticker 20s linear infinite',
        fontFamily: "'Share Tech Mono'", fontSize: 11, color: '#e63030', letterSpacing: 1,
      }}>
        <span style={{ padding: '0 40px' }}>{text}</span>
        <span style={{ padding: '0 40px' }}>{text}</span>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { values, statuses, systemStatus, alerts, history } = useSensor();
  const dangerAlerts = alerts.filter(a => !a.acknowledged && a.status === 'danger');

  return (
    <div className="page animate-in" style={{ paddingTop: 24 }}>
      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <div style={{
          fontFamily: "'Share Tech Mono'", fontSize: 11, color: '#555',
          letterSpacing: 3, marginBottom: 4,
        }}>
          SMART SENSOR-BASED BOILER SAFETY & EFFICIENCY MONITORING SYSTEM
        </div>
        <h1 style={{
          fontFamily: "'Barlow Condensed'", fontSize: 36, fontWeight: 900,
          letterSpacing: 2, color: '#e8e0d0',
        }}>LIVE DASHBOARD</h1>
      </div>

      {/* Alert ticker */}
      {dangerAlerts.length > 0 && <AlertTicker alerts={dangerAlerts} />}

      {/* Main layout */}
      <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: 20, marginBottom: 20 }}>
        {/* Boiler diagram */}
        <div style={{
          background: '#111', border: '1px solid #1e1e1e', borderRadius: 4,
          padding: 16, display: 'flex', flexDirection: 'column', alignItems: 'center',
          gap: 8,
        }}>
          <div style={{ fontFamily: "'Barlow Condensed'", fontSize: 11, letterSpacing: 3, color: '#555', marginBottom: 4 }}>
            UNIT DIAGRAM
          </div>
          <BoilerDiagram systemStatus={systemStatus} />
        </div>

        {/* Gauges grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, alignContent: 'start' }}>
          {Object.keys(values).map(key => (
            <Gauge key={key} sensorKey={key} value={values[key]} status={statuses[key]} />
          ))}
        </div>
      </div>

      {/* Quick stats bar */}
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12,
        background: '#111', border: '1px solid #1e1e1e', borderRadius: 4,
        padding: 16,
      }}>
        {[
          { label: 'System Status', value: systemStatus.toUpperCase(), color: STATUS_COLOR[systemStatus] },
          { label: 'Active Alerts', value: alerts.filter(a => !a.acknowledged).length, color: alerts.filter(a => !a.acknowledged).length > 0 ? '#e63030' : '#30e67a' },
          { label: 'Uptime', value: '99.8%', color: '#30e67a' },
          { label: 'Last Incident', value: '14d ago', color: '#888' },
        ].map(({ label, value, color }) => (
          <div key={label} style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: "'Barlow Condensed'", fontSize: 11, letterSpacing: 2, color: '#555', marginBottom: 4 }}>
              {label.toUpperCase()}
            </div>
            <div style={{ fontFamily: "'Share Tech Mono'", fontSize: 18, color, fontWeight: 'bold' }}>
              {value}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
