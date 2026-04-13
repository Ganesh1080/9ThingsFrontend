import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export default function SchedulesView({ data: initialData }) {
  const [scheduleType, setScheduleType] = useState('astro');
  const [alternateOff, setAlternateOff] = useState(true);
  const [allDim, setAllDim] = useState(false);
  const [data, setData] = useState(initialData);

  const isMobile = window.innerWidth < 768;
  const isTablet = window.innerWidth < 1024;

  const handleDimChange = (time, newLevel) => {
    setData(prev => prev.map(slot => 
      slot.time === time ? { ...slot, level: parseInt(newLevel) } : slot
    ));
  };

  const gridCols = isMobile ? '1fr' : (isTablet ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)');

  return (
    <div style={{padding: isMobile ? 16 : 24, gap: 24, display: 'flex', flexDirection: 'column', height: '100%', overflowY: 'auto'}}>
      
      <div className="card" style={{display: 'flex', flexDirection: 'column', gap: 16}}>
        <div className="card-header">Control Protocol Configuration</div>
        <div style={{display: 'flex', gap: isMobile ? 24 : 40, flexDirection: isMobile ? 'column' : 'row'}}>
          <div>
            <label style={{fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 8}}>Active Automation Profile</label>
            <div style={{display: 'flex', gap: 16, flexWrap: 'wrap'}}>
              <label style={{display: 'flex', alignItems: 'center', gap: 6, fontSize: 13}}>
                <input type="radio" name="profile" checked={scheduleType === 'astro'} onChange={() => setScheduleType('astro')} />
                ASTRO Timers
              </label>
              <label style={{display: 'flex', alignItems: 'center', gap: 6, fontSize: 13}}>
                <input type="radio" name="profile" checked={scheduleType === 'custom'} onChange={() => setScheduleType('custom')} />
                Customer Preference
              </label>
            </div>
          </div>
          <div>
            <label style={{fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 8}}>Power Saving Modes</label>
            <div style={{display: 'flex', gap: 24, flexWrap: 'wrap'}}>
              <label style={{display: 'flex', alignItems: 'center', gap: 6, fontSize: 13}}>
                <input type="checkbox" checked={alternateOff} onChange={(e) => setAlternateOff(e.target.checked)} />
                Alt-OFF
              </label>
              <label style={{display: 'flex', alignItems: 'center', gap: 6, fontSize: 13}}>
                <input type="checkbox" checked={allDim} onChange={(e) => setAllDim(e.target.checked)} />
                All-dim
              </label>
            </div>
          </div>
        </div>
      </div>

      <div className="card" style={{height: isMobile ? 250 : 350}}>
        <div className="card-header">Global Dimming Schedule (Live)</div>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis dataKey="time" hide={isMobile} />
            <YAxis hide={isMobile} />
            <Tooltip />
            <Bar dataKey="level" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="card">
        <div className="card-header">Time Configuration</div>
        <p style={{fontSize: 13, color: 'var(--text-secondary)'}}>Simulated interface for dynamic adjustment.</p>
        <div style={{marginTop: 16, display: 'grid', gridTemplateColumns: gridCols, gap: 16}}>
          {data.map(slot => (
            <div key={slot.time} style={{padding: 12, border: '1px solid var(--border-color)', borderRadius: 8}}>
              <div style={{fontWeight: 600, fontSize: 14}}>{slot.time}</div>
              <div style={{display: 'flex', alignItems: 'center', gap: 8, marginTop: 8}}>
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  value={slot.level} 
                  onChange={(e) => handleDimChange(slot.time, e.target.value)}
                  style={{flex: 1, cursor: 'pointer'}} 
                />
                <span style={{fontSize: 12, fontWeight: 'bold'}}>{slot.level}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
