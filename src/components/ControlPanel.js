import React, { useState } from 'react';
import { useSensors } from '../context/SensorContext';

export default function ControlPanel() {
  const { overrides, setOverrides, thresholds, triggerEmergency, resetAll, emergencyMode } = useSensors();
  const [open, setOpen] = useState(false);

  const handleSlider = (key, val) => {
    setOverrides(prev => ({ ...prev, [key]: parseFloat(val) }));
  };
  const clearOverride = (key) => {
    setOverrides(prev => { const n = { ...prev }; delete n[key]; return n; });
  };

  return (
    <>
      {/* Toggle button */}
      <button onClick={() => setOpen(o => !o)} className="control-btn" style={{
        position: 'fixed', bottom: 24, right: 24,
        background: open ? '#ff3d00' : '#1a1a1a',
        border: `1px solid ${open ? '#ff3d00' : '#333'}`,
        borderRadius: 8,
        color: '#fff',
        padding: '10px 16px',
        fontFamily: 'Rajdhani, sans-serif',
        fontWeight: 700, fontSize: 12, letterSpacing: 2,
        cursor: 'pointer',
        zIndex: 2000,
        display: 'flex', alignItems: 'center', gap: 8,
        boxShadow: open ? '0 0 20px #ff3d0044' : '0 4px 20px rgba(0,0,0,0.5)',
        transition: 'all 0.2s',
      }}>
        <span style={{ fontSize: 14 }}>⚙</span>
        {open ? 'CLOSE' : 'CONTROL PANEL'}
      </button>

      {/* Panel */}
      {open && (
        <div className="control-panel" style={{
          position: 'fixed', bottom: 72, right: 24,
          width: 300,
          background: '#0f0f0f',
          border: '1px solid #2a2a2a',
          borderRadius: 10,
          padding: 20,
          zIndex: 1999,
          boxShadow: '0 -8px 40px rgba(0,0,0,0.8)',
          animation: 'fadeSlideIn 0.2s ease',
        }}>
          <div style={{ fontFamily: 'Rajdhani, sans-serif', fontWeight: 700, fontSize: 13, letterSpacing: 2, color: '#ff3d00', marginBottom: 16 }}>
            MANUAL OVERRIDE
          </div>

          {Object.keys(thresholds).map(key => {
            const t = thresholds[key];
            const isOverridden = overrides[key] !== undefined;
            const val = isOverridden ? overrides[key] : null;
            return (
              <div key={key} style={{ marginBottom: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                  <span style={{ fontFamily: 'Rajdhani, sans-serif', fontWeight: 600, fontSize: 11, letterSpacing: 1, color: isOverridden ? '#ff9800' : '#666' }}>
                    {t.label} {isOverridden ? '● OVERRIDE' : ''}
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: 10, color: '#aaa' }}>
                      {val !== null ? val.toFixed(1) : 'AUTO'} {t.unit}
                    </span>
                    {isOverridden && (
                      <button onClick={() => clearOverride(key)} style={{
                        background: 'none', border: 'none', color: '#555', cursor: 'pointer', fontSize: 12, padding: 0
                      }}>✕</button>
                    )}
                  </div>
                </div>
                <input type="range"
                  min={t.min} max={t.max}
                  step={(t.max - t.min) / 100}
                  value={val !== null ? val : (t.min + t.max) / 2}
                  onChange={e => handleSlider(key, e.target.value)}
                  style={{ width: '100%', accentColor: isOverridden ? '#ff9800' : '#ff3d00', cursor: 'pointer' }}
                />
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: 8, color: '#333' }}>{t.min}</span>
                  <span style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: 8, color: '#333' }}>{t.max}</span>
                </div>
              </div>
            );
          })}

          <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
            <button onClick={triggerEmergency} disabled={emergencyMode} style={{
              flex: 1,
              background: emergencyMode ? '#2a0a0a' : '#ff174420',
              border: `1px solid ${emergencyMode ? '#3a0a0a' : '#ff1744'}`,
              borderRadius: 6,
              color: emergencyMode ? '#555' : '#ff1744',
              padding: '8px 0',
              fontFamily: 'Rajdhani, sans-serif',
              fontWeight: 700, fontSize: 11, letterSpacing: 1.5,
              cursor: emergencyMode ? 'not-allowed' : 'pointer',
              animation: !emergencyMode ? 'none' : 'pulse-danger 1s infinite',
            }}>
              {emergencyMode ? 'EMERGENCY ACTIVE' : '⚠ TRIGGER EMERGENCY'}
            </button>
            <button onClick={resetAll} style={{
              flex: 0,
              padding: '8px 12px',
              background: '#1a1a1a',
              border: '1px solid #333',
              borderRadius: 6,
              color: '#666',
              fontFamily: 'Rajdhani, sans-serif',
              fontWeight: 600, fontSize: 11,
              cursor: 'pointer',
            }}>RESET</button>
          </div>
        </div>
      )}
    </>
  );
}
