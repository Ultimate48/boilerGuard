import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';

const SensorContext = createContext();

const THRESHOLDS = {
  temperature: { warn: 180, danger: 220, min: 0, max: 300, unit: '°C', label: 'Temperature' },
  pressure:    { warn: 12,  danger: 16,  min: 0, max: 20,  unit: 'bar', label: 'Pressure' },
  waterLevel:  { warn: 25,  danger: 15,  min: 0, max: 100, unit: '%',   label: 'Water Level', inverse: true },
  gasLevel:    { warn: 200, danger: 400, min: 0, max: 500, unit: 'ppm', label: 'Gas Level' },
  phLevel:     { warn: 9.5, danger: 10.5,min: 6, max: 12,  unit: 'pH',  label: 'pH Level' },
  conductivity:{ warn: 3000,danger: 4000,min: 0, max: 5000,unit: 'µS/cm',label: 'Conductivity' },
};

const BASE_VALUES = {
  temperature: 145, pressure: 8.5, waterLevel: 72,
  gasLevel: 45, phLevel: 8.2, conductivity: 1800,
};

function clamp(v, min, max) { return Math.min(max, Math.max(min, v)); }

function getStatus(key, value) {
  const t = THRESHOLDS[key];
  if (!t) return 'safe';
  if (t.inverse) {
    if (value <= t.danger) return 'danger';
    if (value <= t.warn) return 'warn';
    return 'safe';
  }
  if (value >= t.danger) return 'danger';
  if (value >= t.warn) return 'warn';
  return 'safe';
}

export function SensorProvider({ children }) {
  const [sensors, setSensors] = useState({ ...BASE_VALUES });
  const [overrides, setOverrides] = useState({});
  const [history, setHistory] = useState(() => {
    const now = Date.now();
    return Array.from({ length: 30 }, (_, i) => ({
      time: now - (29 - i) * 2000,
      temperature: 140 + Math.random() * 10,
      pressure: 8 + Math.random() * 1.5,
      waterLevel: 70 + Math.random() * 5,
      gasLevel: 40 + Math.random() * 20,
      phLevel: 8.0 + Math.random() * 0.4,
      conductivity: 1700 + Math.random() * 200,
    }));
  });
  const [alerts, setAlerts] = useState([]);
  const [emergencyMode, setEmergencyMode] = useState(false);
  const prevStatus = useRef({});
  const alertId = useRef(0);
  const emergencyRef = useRef(false);

  const triggerEmergency = useCallback(() => {
    emergencyRef.current = true;
    setEmergencyMode(true);
    setTimeout(() => {
      emergencyRef.current = false;
      setEmergencyMode(false);
      setSensors({ ...BASE_VALUES });
      setOverrides({});
    }, 15000);
  }, []);

  const resetAll = useCallback(() => {
    emergencyRef.current = false;
    setEmergencyMode(false);
    setSensors({ ...BASE_VALUES });
    setOverrides({});
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setSensors(prev => {
        const next = { ...prev };
        Object.keys(BASE_VALUES).forEach(key => {
          if (overrides[key] !== undefined) {
            next[key] = overrides[key];
            return;
          }
          if (emergencyRef.current) {
            const targets = { temperature: 255, pressure: 17.5, waterLevel: 8, gasLevel: 460, phLevel: 10.8, conductivity: 4200 };
            next[key] = clamp(prev[key] + (targets[key] - prev[key]) * 0.08 + (Math.random() - 0.4) * 2, THRESHOLDS[key].min, THRESHOLDS[key].max);
          } else {
            const drift = (BASE_VALUES[key] - prev[key]) * 0.02;
            const noise = (Math.random() - 0.5) * (key === 'temperature' ? 1.5 : key === 'pressure' ? 0.1 : key === 'gasLevel' ? 8 : 0.5);
            next[key] = clamp(prev[key] + drift + noise, THRESHOLDS[key].min, THRESHOLDS[key].max);
          }
        });
        return next;
      });
    }, 800);
    return () => clearInterval(interval);
  }, [overrides]);

  useEffect(() => {
    setHistory(prev => {
      const entry = { time: Date.now(), ...sensors };
      return [...prev.slice(-59), entry];
    });
    Object.keys(sensors).forEach(key => {
      const status = getStatus(key, sensors[key]);
      const prev = prevStatus.current[key];
      if (status !== 'safe' && status !== prev) {
        const newAlert = {
          id: ++alertId.current,
          key,
          label: THRESHOLDS[key]?.label || key,
          value: sensors[key],
          unit: THRESHOLDS[key]?.unit || '',
          status,
          time: Date.now(),
          acknowledged: false,
          message: status === 'danger'
            ? `CRITICAL: ${THRESHOLDS[key]?.label} at dangerous level!`
            : `WARNING: ${THRESHOLDS[key]?.label} approaching limit`,
        };
        setAlerts(prev => [newAlert, ...prev].slice(0, 50));
      }
      prevStatus.current[key] = status;
    });
  }, [sensors]);

  const acknowledgeAlert = useCallback((id) => {
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, acknowledged: true } : a));
  }, []);

  const activeAlerts = alerts.filter(a => !a.acknowledged);
  const systemStatus = activeAlerts.some(a => a.status === 'danger') ? 'danger'
    : activeAlerts.some(a => a.status === 'warn') ? 'warn' : 'safe';

  return (
    <SensorContext.Provider value={{
      sensors, overrides, setOverrides, history, alerts, activeAlerts,
      systemStatus, thresholds: THRESHOLDS, acknowledgeAlert,
      triggerEmergency, resetAll, emergencyMode, getStatus,
    }}>
      {children}
    </SensorContext.Provider>
  );
}

export function useSensors() { return useContext(SensorContext); }
export { THRESHOLDS };
