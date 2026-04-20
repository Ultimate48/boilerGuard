import React, { useState } from 'react';
import { useSensors } from '../context/SensorContext';

const STATUS_COLOR = { safe: '#00c853', warn: '#ff9800', danger: '#ff1744' };
const STATUS_BG = { safe: '#00521f15', warn: '#6a3d0015', danger: '#6a001915' };

function timeAgo(ts) {
  const s = Math.floor((Date.now() - ts) / 1000);
  if (s < 60) return `${s}s ago`;
  if (s < 3600) return `${Math.floor(s/60)}m ago`;
  return `${Math.floor(s/3600)}h ago`;
}

export default function Alerts() {
  const { alerts, activeAlerts, acknowledgeAlert, systemStatus } = useSensors();
  const [filter, setFilter] = useState('all');

  const filtered = alerts.filter(a => {
    if (filter === 'active') return !a.acknowledged;
    if (filter === 'danger') return a.status === 'danger';
    if (filter === 'warn') return a.status === 'warn';
    return true;
  });

  const sColor = STATUS_COLOR[systemStatus];

  return (
    <div style={{ padding: 24, maxWidth: 1200, margin: '0 auto', animation: 'fadeSlideIn 0.4s ease' }}>
      {/* Header */}
      <div className="alert-header" style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontFamily: 'Rajdhani, sans-serif', fontWeight: 800, fontSize: 28, letterSpacing: 3, color: '#e8e8e8' }}>
            ALERT CENTER
          </h1>
          <div style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: 11, color: '#444', marginTop: 2 }}>
            REAL-TIME · SAFETY EVENTS · INCIDENT LOG
          </div>
        </div>
        <div className="alert-pills" style={{ display: 'flex', gap: 12 }}>
          {[
            { key: 'danger', count: alerts.filter(a => a.status === 'danger').length, color: '#ff1744', label: 'CRITICAL' },
            { key: 'warn', count: alerts.filter(a => a.status === 'warn').length, color: '#ff9800', label: 'WARNINGS' },
            { key: 'active', count: activeAlerts.length, color: sColor, label: 'ACTIVE' },
          ].map(({ key, count, color, label }) => (
            <div key={key} style={{
              background: `${color}15`, border: `1px solid ${color}44`,
              borderRadius: 8, padding: '8px 16px', textAlign: 'center', cursor: 'pointer',
              outline: filter === key ? `1px solid ${color}` : 'none',
            }} onClick={() => setFilter(filter === key ? 'all' : key)}>
              <div style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: 20, color, fontWeight: 700, lineHeight: 1 }}>{count}</div>
              <div style={{ fontFamily: 'Rajdhani, sans-serif', fontWeight: 600, fontSize: 9, color: '#555', letterSpacing: 1.5, marginTop: 2 }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Filter tabs */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 16 }}>
        {['all', 'active', 'danger', 'warn'].map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{
            background: filter === f ? '#1e1e1e' : 'transparent',
            border: `1px solid ${filter === f ? '#333' : '#1a1a1a'}`,
            borderRadius: 4,
            color: filter === f ? '#ccc' : '#555',
            padding: '4px 12px',
            fontFamily: 'Rajdhani, sans-serif',
            fontWeight: 600, fontSize: 11, letterSpacing: 1.5,
            cursor: 'pointer', textTransform: 'uppercase',
          }}>{f}</button>
        ))}
        <span style={{ marginLeft: 'auto', fontFamily: 'Share Tech Mono, monospace', fontSize: 11, color: '#444', alignSelf: 'center' }}>
          {filtered.length} EVENTS
        </span>
      </div>

      {/* Alert log */}
      {filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: 60, color: '#333', fontFamily: 'Share Tech Mono, monospace', fontSize: 12, letterSpacing: 2 }}>
          NO ALERTS IN THIS CATEGORY
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {filtered.map(a => {
            const color = STATUS_COLOR[a.status];
            return (
              <div key={a.id} style={{
                background: a.acknowledged ? '#0d0d0d' : STATUS_BG[a.status],
                border: `1px solid ${a.acknowledged ? '#1a1a1a' : color + '33'}`,
                borderLeft: `3px solid ${a.acknowledged ? '#222' : color}`,
                borderRadius: 8,
                padding: '12px 16px',
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                opacity: a.acknowledged ? 0.5 : 1,
                transition: 'all 0.3s',
                animation: !a.acknowledged && a.status === 'danger' ? 'fadeSlideIn 0.3s ease' : 'none',
              }}>
                {/* Status indicator */}
                <div style={{
                  width: 10, height: 10, borderRadius: '50%',
                  background: a.acknowledged ? '#333' : color,
                  flexShrink: 0,
                  animation: !a.acknowledged && a.status !== 'safe' ? 'pulse-danger 1.2s infinite' : 'none',
                  boxShadow: !a.acknowledged ? `0 0 6px ${color}` : 'none',
                }} />

                {/* Severity badge */}
                <div style={{
                  background: a.acknowledged ? '#1a1a1a' : `${color}20`,
                  border: `1px solid ${a.acknowledged ? '#222' : color + '44'}`,
                  borderRadius: 3,
                  padding: '2px 8px',
                  fontFamily: 'Share Tech Mono, monospace',
                  fontSize: 9, letterSpacing: 1.5,
                  color: a.acknowledged ? '#444' : color,
                  flexShrink: 0,
                  width: 62, textAlign: 'center',
                }}>
                  {a.status.toUpperCase()}
                </div>

                {/* Content */}
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: 'Rajdhani, sans-serif', fontWeight: 600, fontSize: 14, color: a.acknowledged ? '#444' : '#ccc', letterSpacing: 0.5 }}>
                    {a.message}
                  </div>
                  <div style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: 10, color: '#444', marginTop: 2 }}>
                    {a.label} → {typeof a.value === 'number' ? a.value.toFixed(2) : a.value} {a.unit}
                  </div>
                </div>

                {/* Time */}
                <div style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: 10, color: '#444', flexShrink: 0, textAlign: 'right' }}>
                  <div>{timeAgo(a.time)}</div>
                  <div style={{ color: '#333', fontSize: 9 }}>{new Date(a.time).toLocaleTimeString('en-IN', { hour12: false })}</div>
                </div>

                {/* Acknowledge */}
                {!a.acknowledged && (
                  <button onClick={() => acknowledgeAlert(a.id)} style={{
                    background: '#1a1a1a', border: `1px solid ${color}44`,
                    borderRadius: 4, color,
                    padding: '4px 10px',
                    fontFamily: 'Share Tech Mono, monospace',
                    fontSize: 9, letterSpacing: 1,
                    cursor: 'pointer', flexShrink: 0,
                  }}>ACK</button>
                )}
                {a.acknowledged && (
                  <span style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: 9, color: '#333', flexShrink: 0 }}>ACKNOWLEDGED</span>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
