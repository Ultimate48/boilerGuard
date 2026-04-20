import React from 'react';
import { UNITS, LABELS, THRESHOLDS } from '../context/SensorContext';

const STATUS_COLOR = { safe: '#30e67a', warn: '#e6b030', danger: '#e63030' };
const STATUS_BG = { safe: 'rgba(48,230,122,0.06)', warn: 'rgba(230,176,48,0.06)', danger: 'rgba(230,48,48,0.08)' };

function arcPath(cx, cy, r, startAngle, endAngle) {
  const s = (startAngle - 90) * Math.PI / 180;
  const e = (endAngle - 90) * Math.PI / 180;
  const x1 = cx + r * Math.cos(s);
  const y1 = cy + r * Math.sin(s);
  const x2 = cx + r * Math.cos(e);
  const y2 = cy + r * Math.sin(e);
  const large = endAngle - startAngle > 180 ? 1 : 0;
  return `M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2}`;
}

export default function Gauge({ sensorKey, value, status }) {
  const color = STATUS_COLOR[status];
  const bg = STATUS_BG[status];
  const unit = UNITS[sensorKey];
  const label = LABELS[sensorKey];
  const t = THRESHOLDS[sensorKey];

  // Normalize value to 0-1 for arc
  const allVals = [t.safe[0], t.safe[1], t.warn[1], t.danger[1]].filter(v => v < 900);
  const min = Math.min(...allVals, value * 0.5);
  const max = Math.max(...allVals, value * 1.2);
  const norm = Math.max(0, Math.min(1, (value - min) / (max - min)));

  const startDeg = -120;
  const endDeg = 120;
  const valueDeg = startDeg + norm * (endDeg - startDeg);

  const cx = 60, cy = 60, r = 44;

  return (
    <div style={{
      background: bg,
      border: `1px solid ${status === 'safe' ? '#1e1e1e' : color + '44'}`,
      borderRadius: 4,
      padding: '16px',
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      gap: 8,
      animation: status === 'danger' ? 'pulse-red 2s infinite' : 'none',
      transition: 'all 0.5s ease',
      minWidth: 140,
    }}>
      {/* Arc gauge */}
      <svg width="120" height="80" viewBox="0 0 120 80">
        {/* Background track */}
        <path d={arcPath(cx, cy, r, startDeg + 180, endDeg + 180)} fill="none" stroke="#222" strokeWidth="6" strokeLinecap="round"/>
        {/* Value arc */}
        <path d={arcPath(cx, cy, r, startDeg + 180, valueDeg + 180)} fill="none" stroke={color} strokeWidth="6" strokeLinecap="round"
          style={{ transition: 'all 0.8s ease', filter: `drop-shadow(0 0 4px ${color}66)` }}
        />
        {/* Needle dot */}
        <circle
          cx={cx + (r) * Math.cos((valueDeg - 90) * Math.PI / 180)}
          cy={cy + (r) * Math.sin((valueDeg - 90) * Math.PI / 180)}
          r="4" fill={color}
          style={{ transition: 'all 0.8s ease', filter: `drop-shadow(0 0 6px ${color})` }}
        />
        {/* Value text */}
        <text x={cx} y={cy + 8} textAnchor="middle"
          fontFamily="'Share Tech Mono', monospace"
          fontSize="15" fill={color} fontWeight="bold">
          {typeof value === 'number' ? value.toFixed(sensorKey === 'ph' ? 1 : sensorKey === 'pressure' ? 1 : 0) : '--'}
        </text>
        <text x={cx} y={cy + 20} textAnchor="middle"
          fontFamily="'Share Tech Mono', monospace"
          fontSize="8" fill="#666">
          {unit}
        </text>
      </svg>

      {/* Label & status */}
      <div style={{ textAlign: 'center' }}>
        <div style={{
          fontFamily: "'Barlow Condensed', sans-serif",
          fontSize: 13, fontWeight: 600, letterSpacing: 2,
          color: '#aaa', textTransform: 'uppercase',
        }}>{label}</div>
        <div style={{
          fontSize: 10, letterSpacing: 2,
          fontFamily: "'Share Tech Mono', monospace",
          color,
          animation: status === 'danger' ? 'blink 1s infinite' : 'none',
          marginTop: 2,
        }}>
          {status === 'safe' ? '● NOMINAL' : status === 'warn' ? '▲ WARNING' : '⚠ CRITICAL'}
        </div>
      </div>
    </div>
  );
}
