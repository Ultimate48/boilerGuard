import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';

const SensorContext = createContext();

export const THRESHOLDS = {
  temperature: { safe: [0, 180], warn: [180, 210], danger: [210, 999] },
  pressure:    { safe: [0, 8],   warn: [8, 11],   danger: [11, 999] },
  waterLevel:  { safe: [40, 100], warn: [20, 40],  danger: [0, 20] },
  gasLevel:    { safe: [0, 200],  warn: [200, 400], danger: [400, 999] },
  ph:          { safe: [7, 9],    warn: [6, 7],     danger: [0, 6] },
  conductivity:{ safe: [0, 400],  warn: [400, 600], danger: [600, 999] },
};

export const UNITS = {
  temperature: '°C',
  pressure: 'bar',
  waterLevel: '%',
  gasLevel: 'ppm',
  ph: 'pH',
  conductivity: 'µS/cm',
};

export const LABELS = {
  temperature: 'Temperature',
  pressure: 'Pressure',
  waterLevel: 'Water Level',
  gasLevel: 'Gas Level',
  ph: 'pH Level',
  conductivity: 'Conductivity',
};

const DEFAULT_VALUES = {
  temperature: 145,
  pressure: 5.5,
  waterLevel: 72,
  gasLevel: 80,
  ph: 7.8,
  conductivity: 250,
};

const FLUCTUATION = {
  temperature: 2,
  pressure: 0.2,
  waterLevel: 0.5,
  gasLevel: 10,
  ph: 0.05,
  conductivity: 8,
};

function getStatus(key, value) {
  const t = THRESHOLDS[key];
  if (value >= t.danger[0] && value <= t.danger[1] &&
      (t.danger[0] > t.safe[1] ? value >= t.danger[0] : value < t.safe[0])) {
    return 'danger';
  }
  // Simpler approach
  if (key === 'waterLevel' || key === 'ph') {
    if (value < t.danger[1]) return 'danger';
    if (value < t.warn[1]) return 'warn';
    return 'safe';
  }
  if (value >= t.danger[0]) return 'danger';
  if (value >= t.warn[0]) return 'warn';
  return 'safe';
}

export function SensorProvider({ children }) {
  const [values, setValues] = useState({ ...DEFAULT_VALUES });
  const [overrides, setOverrides] = useState({});
  const [history, setHistory] = useState(() => {
    const now = Date.now();
    return Array.from({ length: 30 }, (_, i) => ({
      time: now - (29 - i) * 5000,
      temperature: 140 + Math.random() * 15,
      pressure: 4.5 + Math.random() * 2,
      waterLevel: 68 + Math.random() * 10,
      gasLevel: 60 + Math.random() * 40,
      ph: 7.5 + Math.random() * 0.6,
      conductivity: 220 + Math.random() * 60,
    }));
  });
  const [alerts, setAlerts] = useState([]);
  const alertIdRef = useRef(100);
  const prevStatusRef = useRef({});

  const fluctuate = useCallback((key, current) => {
    const f = FLUCTUATION[key];
    const delta = (Math.random() - 0.5) * 2 * f;
    const base = DEFAULT_VALUES[key];
    const min = base * 0.7;
    const max = base * 1.3;
    return Math.max(min, Math.min(max, current + delta));
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setValues(prev => {
        const next = {};
        Object.keys(DEFAULT_VALUES).forEach(key => {
          next[key] = overrides[key] !== undefined
            ? overrides[key]
            : fluctuate(key, prev[key]);
        });

        // Check for status changes → generate alerts
        const newAlerts = [];
        Object.keys(next).forEach(key => {
          const status = getStatus(key, next[key]);
          if (status !== prevStatusRef.current[key] && status !== 'safe') {
            newAlerts.push({
              id: ++alertIdRef.current,
              key,
              label: LABELS[key],
              value: next[key],
              unit: UNITS[key],
              status,
              time: Date.now(),
              acknowledged: false,
              message: status === 'danger'
                ? `CRITICAL: ${LABELS[key]} exceeded danger threshold (${next[key].toFixed(1)} ${UNITS[key]})`
                : `WARNING: ${LABELS[key]} approaching unsafe level (${next[key].toFixed(1)} ${UNITS[key]})`,
            });
          }
          prevStatusRef.current[key] = status;
        });

        if (newAlerts.length > 0) {
          setAlerts(prev => [...newAlerts, ...prev].slice(0, 50));
        }

        setHistory(prev => {
          const point = { time: Date.now(), ...next };
          return [...prev.slice(-59), point];
        });

        return next;
      });
    }, 1500);
    return () => clearInterval(interval);
  }, [overrides, fluctuate]);

  const setOverride = (key, value) => {
    setOverrides(prev => ({ ...prev, [key]: value }));
  };

  const clearOverride = (key) => {
    setOverrides(prev => { const n = { ...prev }; delete n[key]; return n; });
  };

  const triggerEmergency = () => {
    setOverrides({
      temperature: 235,
      pressure: 13.5,
      waterLevel: 12,
      gasLevel: 520,
      ph: 5.2,
      conductivity: 680,
    });
  };

  const resetAll = () => {
    setOverrides({});
  };

  const acknowledgeAlert = (id) => {
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, acknowledged: true } : a));
  };

  const statuses = {};
  Object.keys(values).forEach(key => {
    statuses[key] = getStatus(key, values[key]);
  });

  const systemStatus = Object.values(statuses).includes('danger') ? 'danger'
    : Object.values(statuses).includes('warn') ? 'warn' : 'safe';

  const unacknowledgedCount = alerts.filter(a => !a.acknowledged).length;

  return (
    <SensorContext.Provider value={{
      values, statuses, systemStatus,
      history, alerts, unacknowledgedCount,
      overrides, setOverride, clearOverride,
      triggerEmergency, resetAll,
      acknowledgeAlert,
    }}>
      {children}
    </SensorContext.Provider>
  );
}

export function useSensor() {
  return useContext(SensorContext);
}

export { getStatus };
