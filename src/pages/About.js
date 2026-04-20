import React from 'react';

const TEAM = [
  { name: 'Mayasha', role: 'Team Leader · Presenter', color: '#ff3d00' },
  { name: 'Deepali', role: 'Voice-Over · Research', color: '#ff9800' },
  { name: 'Saubhagya', role: 'Controller Systems', color: '#ffd600' },
  { name: 'Trisha', role: 'Automation & Scripting', color: '#00c853' },
  { name: 'Adeesh', role: 'Sensor Architecture', color: '#00b4ff' },
  { name: 'Anushka', role: 'Research & Statistics', color: '#00e5ff' },
  { name: 'Ranveer', role: 'Display & Monitoring', color: '#7c4dff' },
  { name: 'Jasleen', role: 'Problem Analysis', color: '#ff4081' },
  { name: 'Atharv', role: 'Advantages & Impact', color: '#f06292' },
  { name: 'Kushal', role: 'Working Principle', color: '#4dd0e1' },
];

const STATS = [
  { val: '23,000+', label: 'Boiler accidents globally (last decade)', color: '#ff1744' },
  { val: '28,000+', label: 'Lives lost to boiler explosions', color: '#ff3d00' },
  { val: '34%', label: 'India\'s share of global boiler deaths', color: '#ff9800' },
  { val: '76%', label: 'Deaths from 3 countries: India, Bangladesh, Pakistan', color: '#ffd600' },
  { val: '83%', label: 'Accidents linked to operator error', color: '#ff6d00' },
];

const SENSORS = [
  { name: 'DS18B20', type: 'Temperature Sensor', desc: 'Monitors heat at feed water inlet, steam outlet, and boiler shell', color: '#ff6d00' },
  { name: 'Pressure Transducer', type: 'Pressure Sensor', desc: 'Measures absolute pressure and rate-of-change for surge detection', color: '#ff1744' },
  { name: 'Water Level Sensor', type: 'Level Sensor', desc: 'Prevents accidents from low water — the most common failure cause', color: '#00b4ff' },
  { name: 'Conductivity + pH', type: 'Chemical Sensors', desc: 'Detects impurities causing scaling and corrosion inside the boiler', color: '#00c853' },
  { name: 'MQ-2 / MQ-7', type: 'Gas Sensors', desc: 'Catches leaks of methane, LPG, and carbon monoxide', color: '#ffd600' },
];

export default function About() {
  return (
    <div style={{ padding: 24, maxWidth: 1200, margin: '0 auto', animation: 'fadeSlideIn 0.4s ease' }}>
      {/* Hero */}
      <div style={{
        background: 'linear-gradient(135deg, #0f0f0f, #1a0a00)',
        border: '1px solid #ff3d0022',
        borderRadius: 12,
        padding: '40px 40px',
        marginBottom: 32,
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', top: -40, right: -40,
          width: 200, height: 200,
          background: 'radial-gradient(circle, #ff3d0015, transparent 70%)',
          borderRadius: '50%',
        }} />
        <h1 style={{
          fontFamily: 'Rajdhani, sans-serif', fontWeight: 800,
          fontSize: 32, letterSpacing: 4, color: '#e8e8e8',
          marginBottom: 8,
        }}>
          SMART SENSOR-BASED<br />
          <span style={{ color: '#ff3d00' }}>BOILER SAFETY &</span> EFFICIENCY<br />
          MONITORING SYSTEM
        </h1>
        <p style={{ fontFamily: 'Exo 2, sans-serif', fontSize: 14, color: '#666', maxWidth: 600, lineHeight: 1.7, marginTop: 12 }}>
          A real-time automated safety system using industrial sensors, microcontrollers,
          and intelligent threshold monitoring to prevent boiler accidents, protect human lives,
          and improve energy efficiency across industrial facilities.
        </p>
        <div style={{ display: 'flex', gap: 20, marginTop: 20, flexWrap: 'wrap' }}>
          {['Arduino Mega / Raspberry Pi', 'Real-Time Monitoring', 'Automatic Shutdown', 'Predictive Maintenance'].map(tag => (
            <span key={tag} style={{
              background: '#ff3d0015', border: '1px solid #ff3d0033',
              borderRadius: 4, padding: '3px 10px',
              fontFamily: 'Share Tech Mono, monospace', fontSize: 10,
              color: '#ff6d00', letterSpacing: 1,
            }}>{tag}</span>
          ))}
        </div>
      </div>

      <div className="about-split" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 24 }}>
        {/* Problem Stats */}
        <div style={{ background: '#0f0f0f', border: '1px solid #1e1e1e', borderRadius: 10, padding: 24 }}>
          <div style={{ fontFamily: 'Rajdhani, sans-serif', fontWeight: 700, fontSize: 14, letterSpacing: 2, color: '#ff1744', marginBottom: 16 }}>
            THE PROBLEM — BY THE NUMBERS
          </div>
          {STATS.map(({ val, label, color }) => (
            <div key={val} style={{ display: 'flex', gap: 16, alignItems: 'flex-start', marginBottom: 14, paddingBottom: 14, borderBottom: '1px solid #1a1a1a' }}>
              <div style={{ fontFamily: 'Rajdhani, sans-serif', fontWeight: 800, fontSize: 24, color, lineHeight: 1, flexShrink: 0, minWidth: 80 }}>{val}</div>
              <div style={{ fontFamily: 'Exo 2, sans-serif', fontSize: 12, color: '#666', lineHeight: 1.5 }}>{label}</div>
            </div>
          ))}
        </div>

        {/* Sensor list */}
        <div style={{ background: '#0f0f0f', border: '1px solid #1e1e1e', borderRadius: 10, padding: 24 }}>
          <div style={{ fontFamily: 'Rajdhani, sans-serif', fontWeight: 700, fontSize: 14, letterSpacing: 2, color: '#00e5ff', marginBottom: 16 }}>
            SENSOR ARRAY
          </div>
          {SENSORS.map(({ name, type, desc, color }) => (
            <div key={name} style={{ marginBottom: 14, paddingBottom: 14, borderBottom: '1px solid #1a1a1a' }}>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 4 }}>
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: color, boxShadow: `0 0 6px ${color}` }} />
                <span style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: 11, color, letterSpacing: 1 }}>{name}</span>
                <span style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: 10, color: '#444', letterSpacing: 1 }}>{type}</span>
              </div>
              <div style={{ fontFamily: 'Exo 2, sans-serif', fontSize: 12, color: '#555', lineHeight: 1.5, paddingLeft: 14 }}>{desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* How it works */}
      <div style={{ background: '#0f0f0f', border: '1px solid #1e1e1e', borderRadius: 10, padding: 24, marginBottom: 24 }}>
        <div style={{ fontFamily: 'Rajdhani, sans-serif', fontWeight: 700, fontSize: 14, letterSpacing: 2, color: '#ffd600', marginBottom: 20 }}>
          HOW IT WORKS — SYSTEM FLOW
        </div>
        <div className="flow-steps" style={{ display: 'flex', alignItems: 'center', gap: 0, overflowX: 'auto' }}>
          {[
            { step: '01', label: 'Sensors', desc: 'Monitor temp, pressure, water, gas, pH, conductivity' },
            { step: '02', label: 'Microcontroller', desc: 'Arduino Mega / Raspberry Pi processes all data' },
            { step: '03', label: 'Threshold Check', desc: 'Compares readings to predefined safe limits' },
            { step: '04', label: 'Alert / Shutdown', desc: 'Triggers alarms or automatic shutdown instantly' },
            { step: '05', label: 'Dashboard', desc: 'Operators view trends and logs remotely' },
          ].map(({ step, label, desc }, i) => (
            <React.Fragment key={step}>
              <div style={{ flexShrink: 0, textAlign: 'center', width: 140 }}>
                <div style={{
                  width: 44, height: 44, borderRadius: '50%',
                  background: '#111', border: '2px solid #ff3d00',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 8px',
                  fontFamily: 'Share Tech Mono, monospace', fontSize: 14, color: '#ff3d00',
                }}>{step}</div>
                <div style={{ fontFamily: 'Rajdhani, sans-serif', fontWeight: 700, fontSize: 13, color: '#ccc', marginBottom: 4 }}>{label}</div>
                <div style={{ fontFamily: 'Exo 2, sans-serif', fontSize: 10, color: '#555', lineHeight: 1.4 }}>{desc}</div>
              </div>
              {i < 4 && <div className="flow-arrow" style={{ width: 40, height: 1, background: '#ff3d0033', flexShrink: 0, margin: '0 4px', marginTop: -30 }}>
                <div style={{ textAlign: 'center', marginTop: -6, color: '#ff3d0055', fontSize: 10 }}>→</div>
              </div>}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Team */}
      <div style={{ background: '#0f0f0f', border: '1px solid #1e1e1e', borderRadius: 10, padding: 24 }}>
        <div style={{ fontFamily: 'Rajdhani, sans-serif', fontWeight: 700, fontSize: 14, letterSpacing: 2, color: '#e8e8e8', marginBottom: 20 }}>
          THE TEAM
        </div>
        <div className="team-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12 }}>
          {TEAM.map(({ name, role, color }) => (
            <div key={name} style={{
              background: `${color}08`,
              border: `1px solid ${color}22`,
              borderRadius: 8, padding: '14px 12px', textAlign: 'center',
            }}>
              <div style={{
                width: 36, height: 36, borderRadius: '50%',
                background: `${color}20`, border: `1.5px solid ${color}55`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 8px',
                fontFamily: 'Rajdhani, sans-serif', fontWeight: 800, fontSize: 14, color,
              }}>{name[0]}</div>
              <div style={{ fontFamily: 'Rajdhani, sans-serif', fontWeight: 700, fontSize: 14, color: '#ccc', letterSpacing: 0.5 }}>{name}</div>
              <div style={{ fontFamily: 'Exo 2, sans-serif', fontSize: 9, color: '#555', marginTop: 3, lineHeight: 1.4 }}>{role}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
