import React from 'react';
import { useSensors } from '../context/SensorContext';

export default function AlertTicker() {
  const { activeAlerts, acknowledgeAlert } = useSensors();
  if (activeAlerts.length === 0) return null;

  return (
    <div style={{
      background: '#110000',
      borderBottom: '1px solid #ff174433',
      padding: '6px 24px',
      display: 'flex',
      alignItems: 'center',
      gap: 16,
      overflowX: 'auto',
    }}>
      <span style={{
        fontFamily: 'Share Tech Mono, monospace',
        fontSize: 10, color: '#ff1744',
        letterSpacing: 2,
        whiteSpace: 'nowrap',
        animation: 'pulse-danger 1s infinite',
      }}>⚠ ACTIVE ALERTS</span>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'nowrap' }}>
        {activeAlerts.slice(0, 5).map(a => (
          <div key={a.id} style={{
            display: 'flex', alignItems: 'center', gap: 8,
            background: a.status === 'danger' ? '#ff174412' : '#ff980012',
            border: `1px solid ${a.status === 'danger' ? '#ff174433' : '#ff980033'}`,
            borderRadius: 4,
            padding: '3px 10px',
            whiteSpace: 'nowrap',
          }}>
            <span style={{
              fontFamily: 'Share Tech Mono, monospace', fontSize: 10,
              color: a.status === 'danger' ? '#ff1744' : '#ff9800',
            }}>{a.label}: {typeof a.value === 'number' ? a.value.toFixed(1) : a.value}{a.unit}</span>
            <button onClick={() => acknowledgeAlert(a.id)} style={{
              background: 'none', border: 'none', color: '#444',
              cursor: 'pointer', fontSize: 10, padding: 0,
            }}>✕</button>
          </div>
        ))}
      </div>
    </div>
  );
}
