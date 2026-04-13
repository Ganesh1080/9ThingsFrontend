import React, { useState, useEffect } from 'react';
import { Activity, Zap, Thermometer, ShieldCheck, Wifi } from 'lucide-react';

export default function LiveView() {
  const [liveData, setLiveData] = useState({
    vln: 230.4,
    vll: 398.2,
    kw: 14.5,
    temp: 24.2,
    pf: 0.98,
    status: 'Operational',
    uptime: '14d 06h'
  });

  // Live Heartbeat Simulation
  useEffect(() => {
    const timer = setInterval(() => {
      setLiveData(prev => ({
        ...prev,
        vln: round(prev.vln + (Math.random() - 0.5) * 0.4, 2),
        vll: round(prev.vll + (Math.random() - 0.5) * 0.8, 2),
        kw: round(prev.kw + (Math.random() - 0.5) * 1.2, 2),
        temp: round(prev.temp + (Math.random() - 0.5) * 0.1, 2),
        pf: round(Math.min(0.999, Math.max(0.95, prev.pf + (Math.random() - 0.5) * 0.005)), 3)
      }));
    }, 3000); // 3-second heartbeat

    return () => clearInterval(timer);
  }, []);

  const round = (val, dec) => parseFloat(val.toFixed(dec));

  const stats = [
    { label: 'Voltage LN', value: `${liveData.vln}V`, icon: <Activity size={18} color="#f97316" />, sub: 'Stable' },
    { label: 'Voltage LL', value: `${liveData.vll}V`, icon: <Activity size={18} color="#ec4899" />, sub: 'Nominal' },
    { label: 'Total Load', value: `${liveData.kw}kW`, icon: <Zap size={18} color="#3b82f6" />, sub: '+1.2% Trend' },
    { label: 'Return Temp', value: `${liveData.temp}°C`, icon: <Thermometer size={18} color="#ef4444" />, sub: 'Optimal' },
  ];

  return (
    <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 24, height: '100%', overflowY: 'auto' }}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
         <div>
            <h2 style={{fontSize: 20, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 10}}>
               <div className="status-dot-live"></div>
               Live Asset Command Center
            </h2>
            <p style={{fontSize: 12, color: 'var(--text-secondary)', marginTop: 4}}>Telemetry stream from Node Cluster 9T-Alpha</p>
         </div>
         <div style={{display: 'flex', gap: 12}}>
            <div className="badge-live-green"><Wifi size={14} /> Connected</div>
            <div className="badge-live-blue"><ShieldCheck size={14} /> Secured</div>
         </div>
      </div>

      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20}}>
         {stats.map((s, i) => (
            <div key={i} className="card" style={{padding: 24}}>
               <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: 16}}>
                  <div style={{width: 36, height: 36, borderRadius: 10, backgroundColor: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                     {s.icon}
                  </div>
                  <div style={{fontSize: 10, fontWeight: 700, opacity: 0.6}}>LIVE</div>
               </div>
               <div style={{fontSize: 24, fontWeight: 800}}>{s.value}</div>
               <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 8, alignItems: 'center'}}>
                  <span style={{fontSize: 12, color: 'var(--text-secondary)'}}>{s.label}</span>
                  <span style={{fontSize: 10, fontWeight: 700, color: 'var(--accent-green)'}}>{s.sub}</span>
               </div>
            </div>
         ))}
      </div>

      <div className="card" style={{padding: 32, flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', border: '1px dashed var(--border-color)', backgroundColor: 'transparent'}}>
         <div className="pulse-container">
            <div className="pulse-ring"></div>
            <Activity className="pulse-icon" size={48} color="var(--accent-blue)" />
         </div>
         <h3 style={{fontSize: 18, fontWeight: 700, marginTop: 32}}>Monitoring active data streams...</h3>
         <p style={{fontSize: 14, color: 'var(--text-secondary)', marginTop: 8, textAlign: 'center', maxWidth: 400}}>
            System is currently tracking 142 individual nodes with a latency of 42ms. All phases are synchronized.
         </p>
      </div>
    </div>
  );
}
