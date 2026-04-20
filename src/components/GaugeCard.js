import React from 'react';
import { useSensors } from '../context/SensorContext';

const STATUS_COLOR = { safe: '#00c853', warn: '#ff9800', danger: '#ff1744' };
const STATUS_BG = { safe: '#00521f22', warn: '#6a3d0022', danger: '#6a001922' };

function RadialGauge({ value, min, max, status, unit }) {
  const pct = (value - min) / (max - min);
  const angle = pct * 240 - 120;
  const color = STATUS_COLOR[status];
  const r = 38, cx = 50, cy = 55;
  const startAngle = -120 * (Math.PI / 180);
  const endAngle = (240 * pct - 120) * (Math.PI / 180);
  const x1 = cx + r * Math.cos(startAngle), y1 = cy + r * Math.sin(startAngle);
  const x2 = cx + r * Math.cos(endAngle), y2 = cy + r * Math.sin(endAngle);
  const largeArc = pct > 0.5 ? 1 : 0;

  return (
    <svg viewBox="0 0 100 80" style={{ width: '100%', maxWidth: 120 }}>
      {/* Track */}
      <path d={`M ${cx + r * Math.cos(-120 * Math.PI/180)} ${cy + r * Math.sin(-120 * Math.PI/180)} A ${r} ${r} 0 1 1 ${cx + r * Math.cos(60 * Math.PI/180)} ${cy + r * Math.sin(60 * Math.PI/180)}`}
        fill="none" stroke="#2a2a2a" strokeWidth="6" strokeLinecap="round" />
      {/* Fill */}
      {pct > 0.01 && (
        <path d={`M ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2}`}
          fill="none" stroke={color} strokeWidth="6" strokeLinecap="round"
          style={{ filter: `drop-shadow(0 0 4px ${color}88)` }} />
      )}
      {/* Needle */}
      <line
        x1={cx} y1={cy}
        x2={cx + 28 * Math.cos(angle * Math.PI / 180)}
        y2={cy + 28 * Math.sin(angle * Math.PI / 180)}
        stroke={color} strokeWidth="1.5" strokeLinecap="round"
        style={{ filter: `drop-shadow(0 0 2px ${color})` }}
      />
      <circle cx={cx} cy={cy} r={3} fill={color} />
    </svg>
  );
}

export default function GaugeCard({ sensorKey }) {
  const { sensors, thresholds, getStatus } = useSensors();
  const value = sensors[sensorKey];
  const t = thresholds[sensorKey];
  const status = getStatus(sensorKey, value);
  const color = STATUS_COLOR[status];

  return (
    <div style={{
      background: `linear-gradient(135deg, #141414, #0f0f0f)`,
      border: `1px solid ${status !== 'safe' ? color + '44' : '#222'}`,
      borderRadius: 8,
      padding: '16px 12px 12px',
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      gap: 4,
      position: 'relative',
      overflow: 'hidden',
      animation: status === 'danger' ? 'fadeSlideIn 0.3s ease' : 'none',
      boxShadow: status !== 'safe' ? `0 0 20px ${color}11` : 'none',
      transition: 'border-color 0.4s, box-shadow 0.4s',
    }}>
      {/* Status strip */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 2,
        background: color,
        opacity: status === 'safe' ? 0.3 : 1,
        animation: status === 'danger' ? 'pulse-danger 1s infinite' : 'none',
      }} />

      <span style={{
        fontFamily: 'Rajdhani, sans-serif', fontWeight: 600,
        fontSize: 11, letterSpacing: 2, color: '#666', textTransform: 'uppercase',
      }}>{t.label}</span>

      <RadialGauge value={value} min={t.min} max={t.max} status={status} unit={t.unit} />

      <div style={{ textAlign: 'center' }}>
        <span style={{
          fontFamily: 'Share Tech Mono, monospace',
          fontSize: 22, fontWeight: 700, color,
          textShadow: `0 0 12px ${color}66`,
          animation: status === 'danger' ? 'pulse-danger 0.8s infinite' : 'none',
        }}>
          {typeof value === 'number' ? (value % 1 === 0 ? value.toFixed(0) : value.toFixed(1)) : '--'}
        </span>
        <span style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: 11, color: '#555', marginLeft: 4 }}>{t.unit}</span>
      </div>

      <div style={{
        background: STATUS_BG[status],
        border: `1px solid ${color}33`,
        borderRadius: 3,
        padding: '2px 8px',
        fontFamily: 'Share Tech Mono, monospace',
        fontSize: 9,
        letterSpacing: 1.5,
        color,
      }}>
        {status.toUpperCase()}
      </div>

      <div style={{ display: 'flex', gap: 8, marginTop: 4, width: '100%', justifyContent: 'center' }}>
        <span style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: 9, color: '#444' }}>
          WARN: {t.warn}{t.unit}
        </span>
        <span style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: 9, color: '#444' }}>
          CRIT: {t.danger}{t.unit}
        </span>
      </div>
    </div>
  );
}
