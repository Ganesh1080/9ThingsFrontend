import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';

const TempGauge = ({ value, label, color }) => {
  const percentage = (value - 0) / (50 - 0);
  const rotation = percentage * 180 - 180;

  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1, minWidth: '180px'}}>
      <div style={{position: 'relative', width: 160, height: 100, display: 'flex', justifyContent: 'center'}}>
        <svg width="160" height="100" viewBox="0 0 160 100">
          <path d="M 20 80 A 60 60 0 0 1 140 80" fill="none" stroke="var(--bg-color)" strokeWidth="10" strokeLinecap="round" />
          <path d="M 20 80 A 60 60 0 0 1 140 80" fill="none" stroke={color} strokeWidth="10" strokeLinecap="round" strokeDasharray={`${percentage * 188.5} 188.5`} />
           
           {/* Scale Labels - TOP SIDE Outside */}
           <text x="15" y="85" fontSize="9" fill="var(--text-secondary)" textAnchor="end" opacity="0.8">0</text>
           <text x="80" y="15" fontSize="9" fill="var(--text-secondary)" textAnchor="middle" opacity="0.8">25</text>
           <text x="145" y="85" fontSize="9" fill="var(--text-secondary)" textAnchor="start" opacity="0.8">50</text>

           <line x1="80" y1="80" x2={80 + 55 * Math.cos((rotation * Math.PI) / 180)} y2={80 + 55 * Math.sin((rotation * Math.PI) / 180)} stroke="var(--text-primary)" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="80" cy="80" r="5" fill="var(--text-primary)" />
        </svg>
      </div>
      <div style={{marginTop: 15, textAlign: 'center'}}>
        <div style={{fontSize: 22, fontWeight: 900}}>{value}°C</div>
        <div style={{fontSize: 11, color: 'var(--text-secondary)', fontWeight: 700, opacity: 0.6}}>{label}</div>
      </div>
    </div>
  );
};

const TempTrend = ({ data, title, dataKey, strokeColor, maxVal, minVal }) => {
  return (
    <div className="card" style={{padding: '24px', flex: 1, minWidth: '350px'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20}}>
        <div>
          <h3 style={{fontSize: 14, fontWeight: 700, color: strokeColor}}>{title}</h3>
          <div style={{fontSize: 24, fontWeight: 800, marginTop: 4}}>{data.length > 0 ? data[data.length-1].value : 0}°C</div>
        </div>
      </div>
      <div style={{height: 180, width: '100%'}}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
            <XAxis dataKey="time" hide />
            <YAxis hide domain={[0, 40]} />
            <Tooltip contentStyle={{backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-color)', borderRadius: 8}} />
            <ReferenceLine y={maxVal} label={{value: `Max: ${maxVal}°C`, position: 'right', fontSize: 10, fill: 'var(--text-secondary)'}} stroke="var(--text-secondary)" strokeDasharray="3 3" />
            <ReferenceLine y={minVal} label={{value: `Min: ${minVal}°C`, position: 'right', fontSize: 10, fill: 'var(--text-secondary)'}} stroke="var(--text-secondary)" strokeDasharray="3 3" />
            <Line type="monotone" dataKey="value" stroke={strokeColor} strokeWidth={3} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default function TemperatureAnalytics({ retTemp = 0, ductTemp = 0, retTrend = [], ductTrend = [] }) {
  return (
    <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '24px'}}>
      <div className="card" style={{padding: '32px 24px', display: 'flex', flexWrap: 'wrap', gap: '32px', justifyContent: 'center'}}>
        <div style={{flex: '1 1 200px', maxWidth: '300px'}}>
           <TempGauge value={parseFloat(retTemp) || 0} label="Return Air Temperature" color="#ef4444" />
        </div>
        <div style={{flex: '1 1 200px', maxWidth: '300px'}}>
           <TempGauge value={parseFloat(ductTemp) || 0} label="Duct Temperature" color="#f59e0b" />
        </div>
      </div>
      <div style={{display: 'flex', flexDirection: 'column', gap: '24px'}}>
        <TempTrend data={retTrend || []} title="Temperature Performance" strokeColor="#22c55e" maxVal={27} minVal={20} />
      </div>
    </div>
  );
}
