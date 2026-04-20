import React, { useState } from 'react';
import { useSensors } from '../context/SensorContext';
import {
  LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, ReferenceLine, Legend
} from 'recharts';

const SENSORS_CONFIG = [
  { key: 'temperature', label: 'Temperature', color: '#ff6d00', unit: '°C', warnVal: 180, dangerVal: 220 },
  { key: 'pressure', label: 'Pressure', color: '#ff1744', unit: 'bar', warnVal: 12, dangerVal: 16 },
  { key: 'waterLevel', label: 'Water Level', color: '#00b4ff', unit: '%', warnVal: 25, dangerVal: 15 },
  { key: 'gasLevel', label: 'Gas Level', color: '#ffd600', unit: 'ppm', warnVal: 200, dangerVal: 400 },
  { key: 'phLevel', label: 'pH Level', color: '#00c853', unit: 'pH', warnVal: 9.5, dangerVal: 10.5 },
  { key: 'conductivity', label: 'Conductivity', color: '#00e5ff', unit: 'µS/cm', warnVal: 3000, dangerVal: 4000 },
];

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: '#111', border: '1px solid #2a2a2a', borderRadius: 6, padding: '8px 12px' }}>
      {payload.map(p => (
        <div key={p.dataKey} style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: 11, color: p.color }}>
          {p.name}: {typeof p.value === 'number' ? p.value.toFixed(2) : p.value}
        </div>
      ))}
    </div>
  );
}

function StatBox({ label, value, unit, color }) {
  return (
    <div style={{ background: '#111', border: '1px solid #1e1e1e', borderRadius: 6, padding: '10px 14px', textAlign: 'center' }}>
      <div style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: 9, color: '#444', marginBottom: 4, letterSpacing: 1 }}>{label}</div>
      <div style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: 16, color, fontWeight: 700 }}>
        {typeof value === 'number' ? value.toFixed(1) : value}
        <span style={{ fontSize: 9, color: '#555', marginLeft: 3 }}>{unit}</span>
      </div>
    </div>
  );
}

export default function Analytics() {
  const { history, sensors, thresholds } = useSensors();
  const [selected, setSelected] = useState('temperature');
  const cfg = SENSORS_CONFIG.find(s => s.key === selected);
  const vals = history.map(h => h[selected]).filter(Boolean);
  const avg = vals.reduce((a, b) => a + b, 0) / (vals.length || 1);
  const mx = Math.max(...vals);
  const mn = Math.min(...vals);

  const chartData = history.map((h, i) => ({
    ...h,
    time: new Date(h.time).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }),
    index: i,
  }));

  return (
    <div style={{ padding: 24, maxWidth: 1400, margin: '0 auto', animation: 'fadeSlideIn 0.4s ease' }}>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontFamily: 'Rajdhani, sans-serif', fontWeight: 800, fontSize: 28, letterSpacing: 3, color: '#e8e8e8' }}>
          ANALYTICS
        </h1>
        <div style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: 11, color: '#444', marginTop: 2 }}>
          HISTORICAL DATA · TREND ANALYSIS · PREDICTIVE MAINTENANCE
        </div>
      </div>

      {/* Sensor selector */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 24 }}>
        {SENSORS_CONFIG.map(s => (
          <button key={s.key} onClick={() => setSelected(s.key)} style={{
            background: selected === s.key ? `${s.color}20` : '#111',
            border: `1px solid ${selected === s.key ? s.color : '#2a2a2a'}`,
            borderRadius: 6,
            color: selected === s.key ? s.color : '#666',
            padding: '6px 14px',
            fontFamily: 'Rajdhani, sans-serif',
            fontWeight: 600, fontSize: 12, letterSpacing: 1.5,
            cursor: 'pointer', transition: 'all 0.2s',
          }}>{s.label.toUpperCase()}</button>
        ))}
      </div>

      {/* Stats row */}
      <div className="stat-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 20 }}>
        <StatBox label="CURRENT" value={sensors[selected]} unit={cfg.unit} color={cfg.color} />
        <StatBox label="AVERAGE" value={avg} unit={cfg.unit} color="#888" />
        <StatBox label="MAX" value={mx} unit={cfg.unit} color="#ff6d00" />
        <StatBox label="MIN" value={mn} unit={cfg.unit} color="#00b4ff" />
      </div>

      {/* Main chart */}
      <div style={{ background: '#0f0f0f', border: '1px solid #1e1e1e', borderRadius: 10, padding: '20px 16px 12px', marginBottom: 20 }}>
        <div style={{ fontFamily: 'Rajdhani, sans-serif', fontWeight: 600, fontSize: 11, letterSpacing: 2, color: '#555', marginBottom: 12 }}>
          {cfg.label.toUpperCase()} — REAL-TIME LOG ({history.length} READINGS)
        </div>
        <ResponsiveContainer width="100%" height={260}>
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="mainGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={cfg.color} stopOpacity={0.25} />
                <stop offset="95%" stopColor={cfg.color} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1a1a1a" />
            <XAxis dataKey="time" tick={{ fontSize: 9, fontFamily: 'Share Tech Mono, monospace', fill: '#444' }} interval={Math.floor(chartData.length / 8)} />
            <YAxis tick={{ fontSize: 9, fontFamily: 'Share Tech Mono, monospace', fill: '#444' }} domain={['auto', 'auto']} />
            <Tooltip content={<CustomTooltip />} />
            <ReferenceLine y={cfg.warnVal} stroke="#ff9800" strokeDasharray="4 4" label={{ value: 'WARN', fill: '#ff9800', fontSize: 9 }} />
            <ReferenceLine y={cfg.dangerVal} stroke="#ff1744" strokeDasharray="4 4" label={{ value: 'CRIT', fill: '#ff1744', fontSize: 9 }} />
            <Area type="monotone" dataKey={selected} stroke={cfg.color} strokeWidth={2}
              fill="url(#mainGrad)" dot={false} isAnimationActive={false} name={cfg.label} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Multi-sensor comparison */}
      <div style={{ background: '#0f0f0f', border: '1px solid #1e1e1e', borderRadius: 10, padding: '20px 16px 12px' }}>
        <div style={{ fontFamily: 'Rajdhani, sans-serif', fontWeight: 600, fontSize: 11, letterSpacing: 2, color: '#555', marginBottom: 12 }}>
          MULTI-SENSOR OVERVIEW
        </div>
        <div className="sensor-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          {SENSORS_CONFIG.slice(0, 4).map(s => (
            <div key={s.key} style={{ background: '#0a0a0a', borderRadius: 6, padding: '10px 12px' }}>
              <div style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: 9, color: s.color, marginBottom: 6, letterSpacing: 1 }}>
                {s.label.toUpperCase()}
              </div>
              <ResponsiveContainer width="100%" height={80}>
                <LineChart data={chartData.slice(-30)}>
                  <Line type="monotone" dataKey={s.key} stroke={s.color} strokeWidth={1.5} dot={false} isAnimationActive={false} />
                  <ReferenceLine y={s.dangerVal} stroke="#ff174444" strokeDasharray="2 2" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          ))}
        </div>
      </div>

      {/* Predictive maintenance */}
      <div style={{ background: '#0f0f0f', border: '1px solid #1e3a1e', borderRadius: 10, padding: 20, marginTop: 20 }}>
        <div style={{ fontFamily: 'Rajdhani, sans-serif', fontWeight: 700, fontSize: 13, letterSpacing: 2, color: '#00c853', marginBottom: 14 }}>
          ✓ PREDICTIVE MAINTENANCE ASSESSMENT
        </div>
        <div className="maint-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
          {[
            { label: 'Scaling Risk', value: sensors.conductivity > 3000 ? 'HIGH' : sensors.conductivity > 2000 ? 'MEDIUM' : 'LOW', color: sensors.conductivity > 3000 ? '#ff1744' : sensors.conductivity > 2000 ? '#ff9800' : '#00c853' },
            { label: 'Corrosion Risk', value: sensors.phLevel > 9.5 || sensors.phLevel < 7 ? 'HIGH' : 'LOW', color: sensors.phLevel > 9.5 ? '#ff9800' : '#00c853' },
            { label: 'Overheat Risk', value: sensors.temperature > 180 ? 'HIGH' : sensors.temperature > 160 ? 'MEDIUM' : 'LOW', color: sensors.temperature > 180 ? '#ff1744' : sensors.temperature > 160 ? '#ff9800' : '#00c853' },
            { label: 'Gas Leak Risk', value: sensors.gasLevel > 200 ? 'DETECTED' : 'CLEAR', color: sensors.gasLevel > 200 ? '#ff1744' : '#00c853' },
            { label: 'Pressure Risk', value: sensors.pressure > 12 ? 'ELEVATED' : 'NORMAL', color: sensors.pressure > 12 ? '#ff9800' : '#00c853' },
            { label: 'Water Risk', value: sensors.waterLevel < 25 ? 'CRITICAL LOW' : sensors.waterLevel < 40 ? 'LOW' : 'NORMAL', color: sensors.waterLevel < 25 ? '#ff1744' : sensors.waterLevel < 40 ? '#ff9800' : '#00c853' },
          ].map(({ label, value, color }) => (
            <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', background: '#111', borderRadius: 6, border: `1px solid ${color}22` }}>
              <span style={{ fontFamily: 'Rajdhani, sans-serif', fontWeight: 600, fontSize: 12, color: '#666' }}>{label}</span>
              <span style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: 11, color, fontWeight: 700 }}>{value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
