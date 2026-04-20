import React from 'react';

const TEAM = [
  { name: 'Mayasha',    role: 'Team Leader',            detail: 'Project overview & system design' },
  { name: 'Adeesh',     role: 'Data & Sensors',          detail: 'Sensor integration & statistics' },
  { name: 'Anushka',    role: 'Research & Analysis',     detail: 'Incident data & regional analysis' },
  { name: 'Ranveer',    role: 'Monitoring & Display',    detail: 'Dashboard & real-time systems' },
  { name: 'Jasleen',    role: 'System Architecture',     detail: 'Boiler diagram & fault taxonomy' },
  { name: 'Atharv',     role: 'Safety & Advantages',     detail: 'Environmental & safety analysis' },
  { name: 'Kushal',     role: 'Working Principle',       detail: 'Controller logic & sensor flow' },
  { name: 'Saubhagya',  role: 'Controller & Alerts',     detail: 'Microcontroller & alert systems' },
  { name: 'Deepali',    role: 'Limitations & Scope',     detail: 'Challenges & future scope' },
  { name: 'Trisha',     role: 'Future Vision',           detail: 'AI integration & smart industry' },
];

const STATS = [
  { value: '23,000+', label: 'Boiler accidents globally\nin the last decade' },
  { value: '28,000+', label: 'Lives lost to boiler\nexplosions worldwide' },
  { value: '34%',     label: 'India\'s share of\nglobal fatalities' },
  { value: '83%',     label: 'Incidents linked to\noperator error' },
  { value: '76%',     label: 'Fatalities from India,\nBangladesh & Pakistan' },
];

const SENSORS = [
  { name: 'DS18B20', type: 'Temperature Sensor', desc: 'Monitors heat at feed water inlet, steam outlet, and boiler shell' },
  { name: 'Pressure Transducer', type: 'Pressure', desc: 'Measures absolute pressure and rate of change for surge detection' },
  { name: 'Water Level Sensor', type: 'Level', desc: 'Prevents most common accident cause — critically low water levels' },
  { name: 'pH & Conductivity', type: 'Chemical', desc: 'Detects impurities causing scaling and corrosion' },
  { name: 'MQ-2 / MQ-7', type: 'Gas Sensor', desc: 'Catches methane, LPG, and carbon monoxide leaks' },
];

export default function About() {
  return (
    <div className="page animate-in" style={{ paddingTop: 24, maxWidth: 900 }}>
      <div style={{ marginBottom: 32 }}>
        <div style={{ fontFamily: "'Share Tech Mono'", fontSize: 11, color: '#555', letterSpacing: 3, marginBottom: 4 }}>
          PROJECT DOCUMENTATION
        </div>
        <h1 style={{ fontFamily: "'Barlow Condensed'", fontSize: 36, fontWeight: 900, letterSpacing: 2 }}>
          ABOUT THE PROJECT
        </h1>
        <p style={{ marginTop: 12, color: '#888', lineHeight: 1.7, maxWidth: 600, fontSize: 15 }}>
          Smart Sensor-Based Boiler Safety & Efficiency Monitoring System — designed to prevent accidents,
          improve energy efficiency, and protect both workers and the environment through real-time automated monitoring.
        </p>
      </div>

      {/* Problem stats */}
      <div style={{ marginBottom: 32 }}>
        <div style={{ fontFamily: "'Barlow Condensed'", fontWeight: 700, fontSize: 18, letterSpacing: 2, marginBottom: 14, color: '#e63030' }}>
          THE PROBLEM
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 10 }}>
          {STATS.map(({ value, label }) => (
            <div key={value} style={{
              background: 'rgba(230,48,48,0.06)',
              border: '1px solid rgba(230,48,48,0.15)',
              borderRadius: 4, padding: '16px 12px', textAlign: 'center',
            }}>
              <div style={{ fontFamily: "'Share Tech Mono'", fontSize: 22, color: '#e63030', fontWeight: 'bold', marginBottom: 6 }}>
                {value}
              </div>
              <div style={{ fontFamily: "'Barlow Condensed'", fontSize: 11, color: '#666', letterSpacing: 1, whiteSpace: 'pre-line', lineHeight: 1.5 }}>
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sensors used */}
      <div style={{ marginBottom: 32 }}>
        <div style={{ fontFamily: "'Barlow Condensed'", fontWeight: 700, fontSize: 18, letterSpacing: 2, marginBottom: 14 }}>
          SENSOR ARRAY
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {SENSORS.map(({ name, type, desc }) => (
            <div key={name} style={{
              background: '#111', border: '1px solid #1e1e1e', borderRadius: 4,
              padding: '12px 16px', display: 'flex', gap: 16, alignItems: 'center',
            }}>
              <div style={{
                width: 8, height: 8, borderRadius: '50%', background: '#30e67a',
                flexShrink: 0, boxShadow: '0 0 6px #30e67a',
              }}/>
              <div style={{ flex: 1 }}>
                <span style={{ fontFamily: "'Barlow Condensed'", fontWeight: 700, fontSize: 15, letterSpacing: 1 }}>{name}</span>
                <span style={{ fontFamily: "'Share Tech Mono'", fontSize: 10, color: '#555', marginLeft: 10 }}>{type.toUpperCase()}</span>
              </div>
              <div style={{ fontFamily: "'Barlow'", fontSize: 13, color: '#666', maxWidth: 400 }}>{desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* System flow */}
      <div style={{ marginBottom: 32 }}>
        <div style={{ fontFamily: "'Barlow Condensed'", fontWeight: 700, fontSize: 18, letterSpacing: 2, marginBottom: 14 }}>
          SYSTEM FLOW
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 0, flexWrap: 'wrap' }}>
          {['Sensors', 'Microcontroller\n(Arduino / RPi)', 'Threshold\nAnalysis', 'Alert /\nShutdown', 'Dashboard\n& Logs'].map((step, i, arr) => (
            <React.Fragment key={step}>
              <div style={{
                background: '#111', border: '1px solid #2a2a2a', borderRadius: 4,
                padding: '12px 16px', textAlign: 'center',
                fontFamily: "'Barlow Condensed'", fontSize: 13, fontWeight: 600, letterSpacing: 1.5,
                color: '#aaa', whiteSpace: 'pre-line', lineHeight: 1.4,
              }}>
                <div style={{ fontSize: 18, marginBottom: 4 }}>
                  {['◈', '⚙', '⬡', '⚠', '◉'][i]}
                </div>
                {step}
              </div>
              {i < arr.length - 1 && (
                <div style={{ color: '#30e67a', fontSize: 18, padding: '0 8px' }}>→</div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Team */}
      <div style={{ marginBottom: 32 }}>
        <div style={{ fontFamily: "'Barlow Condensed'", fontWeight: 700, fontSize: 18, letterSpacing: 2, marginBottom: 14 }}>
          THE TEAM
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 10 }}>
          {TEAM.map(({ name, role, detail }, i) => (
            <div key={name} style={{
              background: '#111', border: '1px solid #1e1e1e', borderRadius: 4,
              padding: '14px 12px',
            }}>
              <div style={{
                width: 32, height: 32, borderRadius: '50%',
                background: `hsl(${i * 36}, 50%, 20%)`,
                border: `1px solid hsl(${i * 36}, 60%, 35%)`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: "'Barlow Condensed'", fontWeight: 700, fontSize: 14,
                color: `hsl(${i * 36}, 80%, 70%)`,
                marginBottom: 8,
              }}>
                {name[0]}
              </div>
              <div style={{ fontFamily: "'Barlow Condensed'", fontWeight: 700, fontSize: 15, letterSpacing: 1, marginBottom: 2 }}>
                {name}
              </div>
              <div style={{ fontFamily: "'Share Tech Mono'", fontSize: 9, color: `hsl(${i * 36}, 60%, 50%)`, letterSpacing: 1, marginBottom: 4 }}>
                {role.toUpperCase()}
              </div>
              <div style={{ fontFamily: "'Barlow'", fontSize: 11, color: '#555', lineHeight: 1.4 }}>
                {detail}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Future scope */}
      <div style={{
        background: 'rgba(48,200,230,0.04)', border: '1px solid rgba(48,200,230,0.15)',
        borderRadius: 4, padding: '20px 24px',
      }}>
        <div style={{ fontFamily: "'Barlow Condensed'", fontWeight: 700, fontSize: 18, letterSpacing: 2, marginBottom: 12, color: '#30c8e6' }}>
          FUTURE SCOPE
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          {[
            { title: 'AI-Powered Prediction', desc: 'Machine learning models to predict failures before threshold breach using pattern recognition' },
            { title: 'National Dashboard', desc: 'Centralized monitoring of hundreds of boilers across plants from a single control center' },
            { title: 'Smart Industry Integration', desc: 'IoT platform integration with instant alerts to operators and emergency services' },
            { title: 'Efficiency Optimization', desc: 'Reduce fuel use, cut emissions, and lower operational costs through continuous optimization' },
          ].map(({ title, desc }) => (
            <div key={title}>
              <div style={{ fontFamily: "'Barlow Condensed'", fontWeight: 600, fontSize: 14, letterSpacing: 1, color: '#30c8e6', marginBottom: 4 }}>
                {title}
              </div>
              <div style={{ fontFamily: "'Barlow'", fontSize: 13, color: '#666', lineHeight: 1.6 }}>{desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
