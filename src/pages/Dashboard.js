import React from 'react';
import { useSensors } from '../context/SensorContext';
import GaugeCard from '../components/GaugeCard';
import BoilerDiagram from '../components/BoilerDiagram';
import { AreaChart, Area, ResponsiveContainer, Tooltip, XAxis } from 'recharts';

function MiniSparkline({ dataKey, color }) {
  const { history } = useSensors();
  const data = history.slice(-20);
  return (
    <ResponsiveContainer width="100%" height={40}>
      <AreaChart data={data}>
        <defs>
          <linearGradient id={`grad-${dataKey}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={color} stopOpacity={0.3} />
            <stop offset="95%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <Area type="monotone" dataKey={dataKey} stroke={color} strokeWidth={1.5}
          fill={`url(#grad-${dataKey})`} dot={false} isAnimationActive={false} />
      </AreaChart>
    </ResponsiveContainer>
  );
}

function StatRow({ label, value, unit, color }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 0', borderBottom: '1px solid #1a1a1a' }}>
      <span style={{ fontFamily: 'Rajdhani, sans-serif', fontWeight: 600, fontSize: 12, color: '#555', letterSpacing: 1 }}>{label}</span>
      <span style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: 13, color: color || '#aaa' }}>
        {typeof value === 'number' ? value.toFixed(1) : value} <span style={{ fontSize: 10, color: '#444' }}>{unit}</span>
      </span>
    </div>
  );
}

export default function Dashboard() {
  const { sensors, systemStatus, activeAlerts, emergencyMode, history } = useSensors();
  const sColor = systemStatus === 'danger' ? '#ff1744' : systemStatus === 'warn' ? '#ff9800' : '#00c853';

  return (
    <div style={{ padding: 24, maxWidth: 1400, margin: '0 auto', animation: 'fadeSlideIn 0.4s ease' }}>
      {/* Header */}
      <div className="dash-header" style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontFamily: 'Rajdhani, sans-serif', fontWeight: 800, fontSize: 28, letterSpacing: 3, color: '#e8e8e8' }}>
            LIVE DASHBOARD
          </h1>
          <div style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: 11, color: '#444', marginTop: 2 }}>
            {new Date().toLocaleString('en-IN', { hour12: false })} · UNIT-01 BOILER STATION
          </div>
        </div>
        <div style={{
          background: `${sColor}15`,
          border: `1px solid ${sColor}44`,
          borderRadius: 8,
          padding: '10px 20px',
          textAlign: 'center',
          animation: emergencyMode ? 'pulse-danger 0.8s infinite' : 'none',
        }}>
          <div style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: 9, color: '#555', letterSpacing: 2 }}>SYSTEM STATUS</div>
          <div style={{ fontFamily: 'Rajdhani, sans-serif', fontWeight: 800, fontSize: 18, color: sColor, letterSpacing: 2 }}>
            {emergencyMode ? 'EMERGENCY' : systemStatus.toUpperCase()}
          </div>
          <div style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: 9, color: '#555' }}>
            {activeAlerts.length} ACTIVE ALERT{activeAlerts.length !== 1 ? 'S' : ''}
          </div>
        </div>
      </div>

      <div className="dash-layout" style={{ display: 'grid', gridTemplateColumns: '1fr 200px', gap: 20 }}>
        <div>
          {/* Gauges Grid */}
          <div className="gauge-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 20 }}>
            {['temperature', 'pressure', 'waterLevel', 'gasLevel', 'phLevel', 'conductivity'].map(key => (
              <GaugeCard key={key} sensorKey={key} />
            ))}
          </div>

          {/* Live feed charts */}
          <div className="spark-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            {[
              { key: 'temperature', color: '#ff6d00', label: 'TEMPERATURE TREND' },
              { key: 'pressure', color: '#ff1744', label: 'PRESSURE TREND' },
              { key: 'waterLevel', color: '#00b4ff', label: 'WATER LEVEL TREND' },
              { key: 'gasLevel', color: '#ffd600', label: 'GAS LEVEL TREND' },
            ].map(({ key, color, label }) => (
              <div key={key} style={{
                background: '#0f0f0f', border: '1px solid #1e1e1e', borderRadius: 8, padding: '12px 16px'
              }}>
                <div style={{ fontFamily: 'Rajdhani, sans-serif', fontWeight: 600, fontSize: 10, letterSpacing: 2, color: '#555', marginBottom: 6 }}>
                  {label}
                </div>
                <MiniSparkline dataKey={key} color={color} />
              </div>
            ))}
          </div>
        </div>

        {/* Right column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <BoilerDiagram />

          {/* Quick Stats */}
          <div style={{ background: '#0f0f0f', border: '1px solid #1e1e1e', borderRadius: 8, padding: 14 }}>
            <div style={{ fontFamily: 'Rajdhani, sans-serif', fontWeight: 600, fontSize: 10, letterSpacing: 2, color: '#555', marginBottom: 8 }}>
              QUICK STATS
            </div>
            <StatRow label="TEMP" value={sensors.temperature} unit="°C" color="#ff6d00" />
            <StatRow label="PRESSURE" value={sensors.pressure} unit="bar" color="#ff1744" />
            <StatRow label="WATER" value={sensors.waterLevel} unit="%" color="#00b4ff" />
            <StatRow label="GAS" value={sensors.gasLevel} unit="ppm" color="#ffd600" />
            <StatRow label="pH" value={sensors.phLevel} unit="pH" color="#00c853" />
          </div>
        </div>
      </div>
    </div>
  );
}
