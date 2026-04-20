import React, { useState } from 'react';
import { useSensor, LABELS, UNITS, THRESHOLDS } from '../context/SensorContext';

const SLIDER_CONFIG = {
  temperature: { min: 80,  max: 260, step: 1 },
  pressure:    { min: 1,   max: 16,  step: 0.1 },
  waterLevel:  { min: 0,   max: 100, step: 1 },
  gasLevel:    { min: 0,   max: 700, step: 5 },
  ph:          { min: 4,   max: 10,  step: 0.1 },
  conductivity:{ min: 50,  max: 800, step: 10 },
};

const STATUS_COLOR = { safe: '#30e67a', warn: '#e6b030', danger: '#e63030' };

export default function ControlPanel() {
  const [open, setOpen] = useState(false);
  const { values, statuses, overrides, setOverride, clearOverride, triggerEmergency, resetAll } = useSensor();

  return (
    <>
      {/* Toggle button */}
      <button onClick={() => setOpen(o => !o)} style={{
        position: 'fixed', bottom: 28, right: 28,
        width: 56, height: 56, borderRadius: '50%',
        background: open ? '#e63030' : '#1a1a1a',
        border: `2px solid ${open ? '#e63030' : '#3a3a3a'}`,
        color: '#e8e0d0', fontSize: 22, cursor: 'pointer',
        boxShadow: open ? '0 0 20px rgba(230,48,48,0.5)' : '0 4px 20px rgba(0,0,0,0.5)',
        zIndex: 1000, transition: 'all 0.3s',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        {open ? '✕' : '⚙'}
      </button>

      {/* Panel */}
      {open && (
        <div style={{
          position: 'fixed', bottom: 96, right: 28,
          width: 340, maxHeight: '70vh',
          background: '#0f0f0f',
          border: '1px solid #2a2a2a',
          borderRadius: 6,
          boxShadow: '0 20px 60px rgba(0,0,0,0.8)',
          zIndex: 999,
          overflow: 'hidden',
          display: 'flex', flexDirection: 'column',
          animation: 'fadeIn 0.2s ease',
          fontFamily: "'Barlow Condensed', sans-serif",
        }}>
          {/* Header */}
          <div style={{
            padding: '14px 18px',
            borderBottom: '1px solid #1e1e1e',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          }}>
            <div>
              <div style={{ fontSize: 16, fontWeight: 700, letterSpacing: 2 }}>CONTROL PANEL</div>
              <div style={{ fontSize: 10, color: '#555', fontFamily: "'Share Tech Mono'", letterSpacing: 1 }}>
                MANUAL SENSOR OVERRIDE
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button onClick={triggerEmergency} style={{
                background: '#8b1a1a', border: '1px solid #e63030',
                color: '#e63030', padding: '6px 10px', borderRadius: 3,
                cursor: 'pointer', fontSize: 10, letterSpacing: 1,
                fontFamily: "'Share Tech Mono'",
              }}>⚠ EMERGENCY</button>
              <button onClick={resetAll} style={{
                background: '#1a2a1a', border: '1px solid #30e67a44',
                color: '#30e67a', padding: '6px 10px', borderRadius: 3,
                cursor: 'pointer', fontSize: 10, letterSpacing: 1,
                fontFamily: "'Share Tech Mono'",
              }}>↺ RESET</button>
            </div>
          </div>

          {/* Sliders */}
          <div style={{ overflowY: 'auto', padding: '12px 18px', display: 'flex', flexDirection: 'column', gap: 14 }}>
            {Object.keys(SLIDER_CONFIG).map(key => {
              const cfg = SLIDER_CONFIG[key];
              const val = values[key];
              const color = STATUS_COLOR[statuses[key]];
              const isOverridden = overrides[key] !== undefined;

              return (
                <div key={key}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                    <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: 1.5, color: '#aaa' }}>
                      {LABELS[key].toUpperCase()}
                    </span>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                      <span style={{ fontSize: 13, fontFamily: "'Share Tech Mono'", color }}>
                        {val.toFixed(key === 'ph' || key === 'pressure' ? 1 : 0)} {UNITS[key]}
                      </span>
                      {isOverridden && (
                        <button onClick={() => clearOverride(key)} style={{
                          background: 'none', border: '1px solid #333',
                          color: '#666', fontSize: 9, padding: '2px 5px',
                          borderRadius: 2, cursor: 'pointer', fontFamily: "'Share Tech Mono'",
                        }}>AUTO</button>
                      )}
                    </div>
                  </div>
                  <input type="range"
                    min={cfg.min} max={cfg.max} step={cfg.step}
                    value={isOverridden ? overrides[key] : val}
                    onChange={e => setOverride(key, parseFloat(e.target.value))}
                    style={{ width: '100%', accentColor: color, cursor: 'pointer' }}
                  />
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 9, color: '#444', fontFamily: "'Share Tech Mono'", marginTop: 2 }}>
                    <span>{cfg.min}</span><span>{cfg.max}</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{
            padding: '10px 18px', borderTop: '1px solid #1e1e1e',
            fontSize: 9, color: '#444', fontFamily: "'Share Tech Mono'", letterSpacing: 1,
          }}>
            DRAG SLIDERS TO OVERRIDE · CLICK AUTO TO RELEASE
          </div>
        </div>
      )}
    </>
  );
}
