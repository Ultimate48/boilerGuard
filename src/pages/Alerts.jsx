import React, { useState } from 'react';
import { useSensor, UNITS } from '../context/SensorContext';

const STATUS_COLOR = { safe: '#30e67a', warn: '#e6b030', danger: '#e63030' };
const STATUS_BG = { safe: 'rgba(48,230,122,0.04)', warn: 'rgba(230,176,48,0.06)', danger: 'rgba(230,48,48,0.08)' };

export default function Alerts() {
  const { alerts, acknowledgeAlert, unacknowledgedCount } = useSensor();
  const [filter, setFilter] = useState('all');

  const filtered = alerts.filter(a => {
    if (filter === 'active') return !a.acknowledged;
    if (filter === 'danger') return a.status === 'danger';
    if (filter === 'warn') return a.status === 'warn';
    return true;
  });

  return (
    <div className="page animate-in" style={{ paddingTop: 24 }}>
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontFamily: "'Share Tech Mono'", fontSize: 11, color: '#555', letterSpacing: 3, marginBottom: 4 }}>
          SYSTEM ALERTS & INCIDENT LOG
        </div>
        <h1 style={{ fontFamily: "'Barlow Condensed'", fontSize: 36, fontWeight: 900, letterSpacing: 2 }}>
          ALERTS
        </h1>
      </div>

      {/* Summary bar */}
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 20,
      }}>
        {[
          { label: 'Total Alerts', value: alerts.length, color: '#888' },
          { label: 'Unacknowledged', value: unacknowledgedCount, color: '#e63030' },
          { label: 'Critical', value: alerts.filter(a => a.status === 'danger').length, color: '#e63030' },
          { label: 'Warnings', value: alerts.filter(a => a.status === 'warn').length, color: '#e6b030' },
        ].map(({ label, value, color }) => (
          <div key={label} style={{
            background: '#111', border: '1px solid #1e1e1e', borderRadius: 4,
            padding: '14px 16px', textAlign: 'center',
          }}>
            <div style={{ fontFamily: "'Barlow Condensed'", fontSize: 11, letterSpacing: 2, color: '#555', marginBottom: 4 }}>
              {label.toUpperCase()}
            </div>
            <div style={{ fontFamily: "'Share Tech Mono'", fontSize: 24, color, fontWeight: 'bold' }}>
              {value}
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        {['all', 'active', 'danger', 'warn'].map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{
            padding: '7px 16px', borderRadius: 3, cursor: 'pointer',
            fontFamily: "'Barlow Condensed'", fontSize: 13, fontWeight: 600, letterSpacing: 1.5,
            background: filter === f ? '#1a1a1a' : 'transparent',
            border: `1px solid ${filter === f ? '#3a3a3a' : '#1e1e1e'}`,
            color: filter === f ? '#e8e0d0' : '#555',
            transition: 'all 0.2s',
          }}>
            {f.toUpperCase()}
          </button>
        ))}
        {unacknowledgedCount > 0 && (
          <button onClick={() => alerts.forEach(a => !a.acknowledged && acknowledgeAlert(a.id))} style={{
            padding: '7px 16px', borderRadius: 3, cursor: 'pointer',
            fontFamily: "'Barlow Condensed'", fontSize: 13, fontWeight: 600, letterSpacing: 1.5,
            background: 'rgba(48,230,122,0.08)',
            border: '1px solid rgba(48,230,122,0.3)',
            color: '#30e67a',
            marginLeft: 'auto',
          }}>
            ✓ ACK ALL
          </button>
        )}
      </div>

      {/* Alert list */}
      {filtered.length === 0 ? (
        <div style={{
          background: '#111', border: '1px solid #1e1e1e', borderRadius: 4,
          padding: 40, textAlign: 'center',
          fontFamily: "'Share Tech Mono'", color: '#333', fontSize: 13,
        }}>
          NO ALERTS IN THIS FILTER
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {filtered.map((alert, i) => {
            const color = STATUS_COLOR[alert.status];
            return (
              <div key={alert.id} style={{
                background: alert.acknowledged ? '#0d0d0d' : STATUS_BG[alert.status],
                border: `1px solid ${alert.acknowledged ? '#1a1a1a' : color + '44'}`,
                borderRadius: 4, padding: '14px 18px',
                display: 'flex', alignItems: 'center', gap: 14,
                opacity: alert.acknowledged ? 0.5 : 1,
                transition: 'all 0.3s',
                animation: !alert.acknowledged && i === 0 ? 'slideIn 0.3s ease' : 'none',
              }}>
                {/* Status icon */}
                <div style={{
                  width: 36, height: 36, borderRadius: '50%',
                  background: color + '15',
                  border: `1px solid ${color}44`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 16, flexShrink: 0,
                  animation: !alert.acknowledged && alert.status === 'danger' ? 'pulse-red 2s infinite' : 'none',
                }}>
                  {alert.status === 'danger' ? '⚠' : '▲'}
                </div>

                {/* Content */}
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 4 }}>
                    <span style={{
                      fontFamily: "'Barlow Condensed'", fontSize: 13,
                      fontWeight: 700, letterSpacing: 2,
                      background: color + '22', color, border: `1px solid ${color}44`,
                      padding: '1px 8px', borderRadius: 2,
                    }}>
                      {alert.status.toUpperCase()}
                    </span>
                    <span style={{ fontFamily: "'Barlow Condensed'", fontSize: 14, fontWeight: 600, letterSpacing: 1, color: '#aaa' }}>
                      {alert.label.toUpperCase()}
                    </span>
                  </div>
                  <div style={{ fontFamily: "'Share Tech Mono'", fontSize: 11, color: '#666' }}>
                    {alert.message}
                  </div>
                </div>

                {/* Time & ack */}
                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <div style={{ fontFamily: "'Share Tech Mono'", fontSize: 10, color: '#444', marginBottom: 8 }}>
                    {new Date(alert.time).toLocaleTimeString()}
                  </div>
                  {!alert.acknowledged && (
                    <button onClick={() => acknowledgeAlert(alert.id)} style={{
                      padding: '4px 12px', borderRadius: 2, cursor: 'pointer',
                      fontFamily: "'Barlow Condensed'", fontSize: 11, fontWeight: 600, letterSpacing: 1,
                      background: 'rgba(48,230,122,0.08)',
                      border: '1px solid rgba(48,230,122,0.3)',
                      color: '#30e67a',
                    }}>
                      ACKNOWLEDGE
                    </button>
                  )}
                  {alert.acknowledged && (
                    <span style={{ fontFamily: "'Share Tech Mono'", fontSize: 10, color: '#30e67a44' }}>✓ ACK</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
