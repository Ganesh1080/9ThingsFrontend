import React from 'react';

const Gauge = ({ value, min, max, label, unit, color }) => {
  const normalizedValue = Math.min(Math.max(value, min), max);
  const percentage = (normalizedValue - min) / (max - min);
  const rotation = percentage * 180 - 180; // Sweeps from left (-180) to right (0) via top (-90)

  return (
    <div className="card" style={{padding: '32px 24px', flex: 1, minWidth: '280px', display: 'flex', flexDirection: 'column', alignItems: 'center', transition: 'all 0.3s ease'}}>
      <div style={{position: 'relative', width: '100%', height: 130, display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
        <svg width="200" height="120" viewBox="0 0 200 120">
          <defs>
             <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#2563eb" />
                <stop offset="100%" stopColor="#3b82f6" />
             </linearGradient>
          </defs>
          {/* Background Arc */}
          <path
            d="M 20 100 A 80 80 0 0 1 180 100"
            fill="none"
            stroke="var(--bg-color)"
            strokeWidth="4"
            strokeLinecap="round"
            opacity="0.3"
          />
          {/* Active Arc (Progress) */}
          <path
            d="M 20 100 A 80 80 0 0 1 180 100"
            fill="none"
            stroke={color || "url(#gaugeGradient)"}
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={`${percentage * 251.3} 251.3`}
          />
          
          {/* Scale Labels - Positioned Outside Arc */}
          <text x="15" y="105" fontSize="10" fill="var(--text-secondary)" textAnchor="end" opacity="0.8">{min}</text>
          <text x="100" y="10" fontSize="10" fill="var(--text-secondary)" textAnchor="middle" opacity="0.8">{(max+min)/2}</text>
          <text x="185" y="105" fontSize="10" fill="var(--text-secondary)" textAnchor="start" opacity="0.8">{max}</text>

          {/* Needle - Synchronized with Thermal style */}
          <line 
            x1="100" y1="100" 
            x2={100 + 75 * Math.cos((rotation * Math.PI) / 180)} 
            y2={100 + 75 * Math.sin((rotation * Math.PI) / 180)} 
            stroke="var(--accent-blue)" 
            strokeWidth="3" 
            strokeLinecap="round" 
            style={{transition: 'all 0.5s ease-out'}}
          />
          {/* Base Circle - Moved away from number text */}
          <circle cx="100" cy="100" r="5" fill="var(--text-primary)" />
        </svg>
        {/* Value Display - Increased space significantly as requested */}
        <div style={{position: 'absolute', bottom: -15, textAlign: 'center', width: '100%'}}>
           <div style={{fontSize: 24, fontWeight: 900}}>{value} <span style={{fontSize: 14, fontWeight: 400, opacity: 0.7}}>{unit}</span></div>
        </div>
      </div>
      <div style={{fontSize: 11, color: 'var(--text-secondary)', fontWeight: 700, marginTop: 32, opacity: 0.6}}>
         {label}
      </div>
      <div style={{fontSize: 9, color: 'var(--text-secondary)', marginTop: 8, opacity: 0.4}}>
         🕒 1 minute ago
      </div>
    </div>
  );
};

export default function EnergyMeters({ vln = 0, vll = 0, pf = 1.0 }) {
  return (
    <>
      <Gauge value={parseFloat(vll) || 0} min={0} max={440} label="VLL Average" unit="V" />
      <Gauge value={parseFloat(vln) || 0} min={0} max={240} label="VLN Average" unit="V" />
      <Gauge value={parseFloat(pf) || 1.0} min={-1} max={1} label="Power Factor" unit="" />
    </>
  );
}
