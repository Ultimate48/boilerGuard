import React, { useState } from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, AreaChart, Area, ReferenceLine
} from 'recharts';
import { useSensor, LABELS, UNITS, THRESHOLDS } from '../context/SensorContext';

const STATUS_COLOR = { safe: '#30e67a', warn: '#e6b030', danger: '#e63030' };
const SENSOR_COLORS = {
  temperature: '#e67830',
  pressure: '#e63030',
  waterLevel: '#30c8e6',
  gasLevel: '#e6b030',
  ph: '#a030e6',
  conductivity: '#30e67a',
};

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: '#0f0f0f', border: '1px solid #2a2a2a', borderRadius: 3,
      padding: '10px 14px', fontFamily: "'Share Tech Mono'", fontSize: 11,
    }}>
      <div style={{ color: '#555', marginBottom: 6 }}>
        {new Date(label).toLocaleTimeString()}
      </div>
      {payload.map(p => (
        <div key={p.dataKey} style={{ color: p.color, marginBottom: 2 }}>
          {LABELS[p.dataKey]}: {typeof p.value === 'number' ? p.value.toFixed(1) : p.value} {UNITS[p.dataKey]}
        </div>
      ))}
    </div>
  );
}

export default function Analytics() {
  const { history, values, statuses } = useSensor();
  const [selected, setSelected] = useState('temperature');

  const formatted = history.map(h => ({
    ...h,
    timeLabel: new Date(h.time).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
  }));

  const t = THRESHOLDS[selected];
  const dangerLine = t.danger[0] < 900 ? t.danger[0] : null;
  const warnLine = t.warn[0] < 900 ? t.warn[0] : null;

  return (
    <div className="page animate-in" style={{ paddingTop: 24 }}>
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontFamily: "'Share Tech Mono'", fontSize: 11, color: '#555', letterSpacing: 3, marginBottom: 4 }}>
          SENSOR HISTORY & TREND ANALYSIS
        </div>
        <h1 style={{ fontFamily: "'Barlow Condensed'", fontSize: 36, fontWeight: 900, letterSpacing: 2 }}>
          ANALYTICS
        </h1>
      </div>

      {/* Sensor selector */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
        {Object.keys(SENSOR_COLORS).map(key => (
          <button key={key} onClick={() => setSelected(key)} style={{
            padding: '7px 14px', borderRadius: 3, cursor: 'pointer',
            fontFamily: "'Barlow Condensed'", fontSize: 13, fontWeight: 600,
            letterSpacing: 1.5,
            background: selected === key ? SENSOR_COLORS[key] + '22' : '#111',
            border: `1px solid ${selected === key ? SENSOR_COLORS[key] : '#2a2a2a'}`,
            color: selected === key ? SENSOR_COLORS[key] : '#666',
            transition: 'all 0.2s',
          }}>
            {LABELS[key].toUpperCase()}
          </button>
        ))}
      </div>

      {/* Main chart */}
      <div style={{ background: '#111', border: '1px solid #1e1e1e', borderRadius: 4, padding: 20, marginBottom: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div>
            <div style={{ fontFamily: "'Barlow Condensed'", fontWeight: 700, fontSize: 18, letterSpacing: 2 }}>
              {LABELS[selected].toUpperCase()} — LIVE TREND
            </div>
            <div style={{ fontFamily: "'Share Tech Mono'", fontSize: 11, color: '#555', marginTop: 2 }}>
              Last {formatted.length} readings · Auto-refreshing
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontFamily: "'Share Tech Mono'", fontSize: 24, color: SENSOR_COLORS[selected] }}>
              {values[selected]?.toFixed(selected === 'ph' || selected === 'pressure' ? 1 : 0)}
            </div>
            <div style={{ fontFamily: "'Share Tech Mono'", fontSize: 11, color: '#555' }}>{UNITS[selected]}</div>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={formatted} margin={{ top: 5, right: 10, bottom: 5, left: 0 }}>
            <defs>
              <linearGradient id={`grad-${selected}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={SENSOR_COLORS[selected]} stopOpacity={0.3}/>
                <stop offset="95%" stopColor={SENSOR_COLORS[selected]} stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1a1a1a" />
            <XAxis dataKey="timeLabel" tick={{ fill: '#444', fontSize: 9, fontFamily: "'Share Tech Mono'" }}
              tickLine={false} interval="preserveStartEnd"/>
            <YAxis tick={{ fill: '#444', fontSize: 9, fontFamily: "'Share Tech Mono'" }}
              tickLine={false} axisLine={false}/>
            <Tooltip content={<CustomTooltip />} />
            {dangerLine && <ReferenceLine y={dangerLine} stroke="#e63030" strokeDasharray="4 4" label={{ value: 'DANGER', fill: '#e63030', fontSize: 9, fontFamily: "'Share Tech Mono'" }}/>}
            {warnLine && <ReferenceLine y={warnLine} stroke="#e6b030" strokeDasharray="4 4" label={{ value: 'WARN', fill: '#e6b030', fontSize: 9, fontFamily: "'Share Tech Mono'" }}/>}
            <Area type="monotone" dataKey={selected}
              stroke={SENSOR_COLORS[selected]} strokeWidth={2}
              fill={`url(#grad-${selected})`}
              dot={false} activeDot={{ r: 4, fill: SENSOR_COLORS[selected] }}
              isAnimationActive={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Multi-sensor overview */}
      <div style={{ background: '#111', border: '1px solid #1e1e1e', borderRadius: 4, padding: 20, marginBottom: 16 }}>
        <div style={{ fontFamily: "'Barlow Condensed'", fontWeight: 700, fontSize: 16, letterSpacing: 2, marginBottom: 16 }}>
          TEMPERATURE & PRESSURE CORRELATION
        </div>
        <ResponsiveContainer width="100%" height={160}>
          <LineChart data={formatted} margin={{ top: 5, right: 10, bottom: 5, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1a1a1a" />
            <XAxis dataKey="timeLabel" tick={{ fill: '#444', fontSize: 8, fontFamily: "'Share Tech Mono'" }} tickLine={false} interval="preserveStartEnd"/>
            <YAxis tick={{ fill: '#444', fontSize: 8, fontFamily: "'Share Tech Mono'" }} tickLine={false} axisLine={false} yAxisId="left"/>
            <YAxis yAxisId="right" orientation="right" tick={{ fill: '#444', fontSize: 8, fontFamily: "'Share Tech Mono'" }} tickLine={false} axisLine={false}/>
            <Tooltip content={<CustomTooltip />} />
            <Line yAxisId="left" type="monotone" dataKey="temperature" stroke={SENSOR_COLORS.temperature} strokeWidth={1.5} dot={false} isAnimationActive={false}/>
            <Line yAxisId="right" type="monotone" dataKey="pressure" stroke={SENSOR_COLORS.pressure} strokeWidth={1.5} dot={false} isAnimationActive={false}/>
          </LineChart>
        </ResponsiveContainer>
        <div style={{ display: 'flex', gap: 16, marginTop: 8 }}>
          {['temperature', 'pressure'].map(k => (
            <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 6, fontFamily: "'Share Tech Mono'", fontSize: 10, color: '#666' }}>
              <span style={{ display: 'inline-block', width: 16, height: 2, background: SENSOR_COLORS[k] }}/>
              {LABELS[k]}
            </div>
          ))}
        </div>
      </div>

      {/* Predictive maintenance flags */}
      <div style={{ background: '#111', border: '1px solid #1e1e1e', borderRadius: 4, padding: 20 }}>
        <div style={{ fontFamily: "'Barlow Condensed'", fontWeight: 700, fontSize: 16, letterSpacing: 2, marginBottom: 14 }}>
          PREDICTIVE MAINTENANCE FLAGS
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
          {[
            { label: 'Pressure Valve Check', status: 'safe', due: '12 days' },
            { label: 'Water Filter Flush', status: 'warn', due: '3 days' },
            { label: 'Gas Seal Inspection', status: 'safe', due: '18 days' },
            { label: 'Sensor Calibration', status: 'safe', due: '7 days' },
            { label: 'Corrosion Scan', status: 'warn', due: '1 day' },
            { label: 'Emergency Shutdown Test', status: 'safe', due: '30 days' },
          ].map(({ label, status, due }) => (
            <div key={label} style={{
              background: '#0d0d0d', border: `1px solid ${STATUS_COLOR[status]}33`,
              borderRadius: 3, padding: '10px 12px',
            }}>
              <div style={{ fontFamily: "'Barlow Condensed'", fontSize: 12, fontWeight: 600, letterSpacing: 1, color: '#aaa', marginBottom: 4 }}>
                {label.toUpperCase()}
              </div>
              <div style={{ fontFamily: "'Share Tech Mono'", fontSize: 11, color: STATUS_COLOR[status] }}>
                Due in {due}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
