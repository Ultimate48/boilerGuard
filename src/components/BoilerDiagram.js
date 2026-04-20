import React from 'react';
import { useSensors } from '../context/SensorContext';

export default function BoilerDiagram() {
  const { sensors, getStatus } = useSensors();
  const tempStatus = getStatus('temperature', sensors.temperature);
  const pressStatus = getStatus('pressure', sensors.pressure);
  const waterStatus = getStatus('waterLevel', sensors.waterLevel);
  const gasStatus = getStatus('gasLevel', sensors.gasLevel);

  const overallDanger = [tempStatus, pressStatus, waterStatus, gasStatus].includes('danger');
  const overallWarn = [tempStatus, pressStatus, waterStatus, gasStatus].includes('warn');
  const shellColor = overallDanger ? '#ff1744' : overallWarn ? '#ff9800' : '#00c853';
  const waterH = Math.max(5, Math.min(70, sensors.waterLevel * 0.7));
  const steamOpacity = (sensors.temperature / 300) * 0.8;

  return (
    <div style={{
      background: '#0d0d0d',
      border: `1px solid ${shellColor}33`,
      borderRadius: 8,
      padding: 20,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 8,
      boxShadow: `0 0 30px ${shellColor}11`,
    }}>
      <span style={{ fontFamily: 'Rajdhani, sans-serif', fontWeight: 600, fontSize: 11, letterSpacing: 2, color: '#555' }}>
        BOILER SCHEMATIC
      </span>
      <svg viewBox="0 0 200 260" style={{ width: '100%', maxWidth: 200 }}>
        {/* Pipes */}
        <rect x="85" y="10" width="30" height="35" rx="4" fill="#1a1a1a" stroke="#333" strokeWidth="1" />
        <rect x="85" y="215" width="30" height="35" rx="4" fill="#1a1a1a" stroke="#333" strokeWidth="1" />
        <rect x="5" y="110" width="35" height="20" rx="4" fill="#1a1a1a" stroke="#333" strokeWidth="1" />
        <rect x="160" y="110" width="35" height="20" rx="4" fill="#1a1a1a" stroke="#333" strokeWidth="1" />

        {/* Steam pipes top */}
        {[0,1,2].map(i => (
          <rect key={i} x={88 + i*5} y={12} width={3} height={30}
            fill={`rgba(0,229,255,${steamOpacity * (0.4 + i * 0.1)})`}
            style={{ animation: `pulse-danger ${1 + i*0.3}s infinite` }} />
        ))}

        {/* Main boiler shell */}
        <rect x="30" y="45" width="140" height="170" rx="12"
          fill="#141414"
          stroke={shellColor}
          strokeWidth="2"
          style={{
            filter: overallDanger ? `drop-shadow(0 0 12px ${shellColor}88)` : 'none',
            transition: 'stroke 0.5s',
          }}
        />

        {/* Water level */}
        <clipPath id="boilerClip">
          <rect x="31" y="46" width="138" height="168" rx="11" />
        </clipPath>
        <rect x="31" y={215 - waterH * 1.68 - 46} width="138" height={waterH * 1.68 + 60}
          fill={`rgba(0,180,255,${waterStatus === 'danger' ? 0.08 : 0.12})`}
          clipPath="url(#boilerClip)"
          style={{ transition: 'height 1s, y 1s' }}
        />

        {/* Water surface ripple */}
        <ellipse cx="100" cy={215 - waterH * 1.68 - 46 + 4} rx="60" ry="4"
          fill="none" stroke={waterStatus === 'danger' ? '#ff1744' : '#00b4ff'}
          strokeWidth="1" opacity="0.4"
          clipPath="url(#boilerClip)"
        />

        {/* Flame / heat source */}
        <g transform="translate(70, 175)">
          {[0,1,2].map(i => (
            <ellipse key={i} cx={20 + i*15} cy={25} rx={8} ry={14}
              fill={`rgba(255,${100 - i*20},0,${0.3 + (sensors.temperature/400)})`}
              style={{ animation: `pulse-danger ${0.6 + i*0.2}s infinite` }}
            />
          ))}
        </g>

        {/* Pressure gauge symbol */}
        <circle cx="100" cy="110" r="20" fill="#1a1a1a" stroke={pressStatus === 'danger' ? '#ff1744' : '#333'} strokeWidth="1.5" />
        <text x="100" y="107" textAnchor="middle" fill={pressStatus === 'danger' ? '#ff1744' : pressStatus === 'warn' ? '#ff9800' : '#00c853'}
          fontSize="8" fontFamily="Share Tech Mono, monospace">{sensors.pressure.toFixed(1)}</text>
        <text x="100" y="118" textAnchor="middle" fill="#555" fontSize="6" fontFamily="Share Tech Mono, monospace">bar</text>

        {/* Sensor dots */}
        {[
          { x: 40, y: 75, status: tempStatus, label: 'T' },
          { x: 155, y: 75, status: gasStatus, label: 'G' },
          { x: 155, y: 165, status: waterStatus, label: 'W' },
        ].map(({ x, y, status, label }) => {
          const c = status === 'danger' ? '#ff1744' : status === 'warn' ? '#ff9800' : '#00c853';
          return (
            <g key={label}>
              <circle cx={x} cy={y} r="7" fill="#111" stroke={c} strokeWidth="1.5"
                style={{ animation: status !== 'safe' ? 'pulse-danger 1s infinite' : 'none' }} />
              <text x={x} y={y + 3} textAnchor="middle" fill={c} fontSize="6" fontFamily="Share Tech Mono, monospace">{label}</text>
            </g>
          );
        })}

        {/* Labels */}
        <text x="100" y="255" textAnchor="middle" fill="#333" fontSize="7" fontFamily="Share Tech Mono, monospace">FEED WATER IN</text>
        <text x="100" y="20" textAnchor="middle" fill="#00e5ff44" fontSize="7" fontFamily="Share Tech Mono, monospace">STEAM OUT</text>
      </svg>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, width: '100%' }}>
        {[
          { label: 'T SENSOR', status: tempStatus },
          { label: 'GAS SENSOR', status: gasStatus },
          { label: 'WATER LVL', status: waterStatus },
          { label: 'PRESSURE', status: pressStatus },
        ].map(({ label, status }) => {
          const c = status === 'danger' ? '#ff1744' : status === 'warn' ? '#ff9800' : '#00c853';
          return (
            <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <div style={{ width: 5, height: 5, borderRadius: '50%', background: c, boxShadow: `0 0 4px ${c}` }} />
              <span style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: 8, color: '#555' }}>{label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
