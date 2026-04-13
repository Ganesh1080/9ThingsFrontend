import React from 'react';
import { Globe, MapPin, Activity, Zap } from 'lucide-react';

export default function IndiaZoneOverview({ zoneStats, style = {} }) {
  if (!zoneStats) return null;

  const totalConnections = zoneStats.reduce((acc, curr) => acc + curr.value, 0);

  // Define premium colors for each zone
  const zoneConfig = {
    'North': { color: '#ef4444', icon: '📍' },
    'South': { color: '#10b981', icon: '📍' },
    'East': { color: '#f59e0b', icon: '📍' },
    'West': { color: '#3b82f6', icon: '📍' },
    'Central': { color: '#8b5cf6', icon: '📍' },
    'North-East': { color: '#ec4899', icon: '📍' }
  };

  return (
    <div className="card zone-overview-card" style={style}>

      <div className="card-header">
        <span>India Zone Distribution</span>
        <div className="badge-live-blue" style={{textTransform: 'none'}}>
          <Activity size={12} className="pulse-icon" /> 
          Live Connections
        </div>
      </div>

      <div className="zone-summary-main">
        <div className="total-display">
          <h1>{totalConnections}</h1>
          <p>Total Active Nodes</p>
        </div>
        
        <div className="india-mini-map">
          {/* A stylized SVG representation of India with pulsing dots for zones */}
          <svg viewBox="0 0 200 240" fill="none" xmlns="http://www.w3.org/2000/svg">
             {/* Simplified India Path */}
             <path d="M100 20 L130 40 L160 80 L180 120 L160 200 L100 230 L40 200 L20 120 L40 80 L70 40 Z" 
                   fill="var(--bg-color)" 
                   stroke="var(--border-color)" 
                   strokeWidth="2" 
                   opacity="0.5" />
             
             {/* North */}
             <circle cx="100" cy="50" r="4" fill={zoneConfig['North'].color} className="pulse-dot" />
             {/* South */}
             <circle cx="100" cy="180" r="4" fill={zoneConfig['South'].color} className="pulse-dot" />
             {/* West */}
             <circle cx="50" cy="120" r="4" fill={zoneConfig['West'].color} className="pulse-dot" />
             {/* East */}
             <circle cx="150" cy="120" r="4" fill={zoneConfig['East'].color} className="pulse-dot" />
             {/* Central */}
             <circle cx="100" cy="110" r="4" fill={zoneConfig['Central'].color} className="pulse-dot" />
             {/* NE */}
             <circle cx="170" cy="80" r="4" fill={zoneConfig['North-East'].color} className="pulse-dot" />
          </svg>
        </div>
      </div>

      <div className="zone-grid">
        {zoneStats.map((zone) => {
          const config = zoneConfig[zone.name] || { color: '#94a3b8' };
          const percentage = totalConnections > 0 ? (zone.value / totalConnections) * 100 : 0;
          
          return (
            <div key={zone.name} className="zone-item">
              <div className="zone-info">
                <div style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
                  <div className="zone-color-dot" style={{backgroundColor: config.color}}></div>
                  <span className="zone-name">{zone.name}</span>
                </div>
                <span className="zone-value">{zone.value} <small>Nodes</small></span>
              </div>
              <div className="zone-progress-bg">
                <div 
                  className="zone-progress-fill" 
                  style={{ width: `${percentage}%`, backgroundColor: config.color }}
                ></div>
              </div>
            </div>
          );
        })}
      </div>

      <style>{`
        .zone-overview-card {
           grid-column: span 6;
           min-height: 400px;
        }
        .zone-summary-main {
          display: flex;
          align-items: center;
          justify-content: space-around;
          padding: 20px 0;
          border-bottom: 1px solid var(--border-color);
          margin-bottom: 20px;
        }
        .total-display h1 {
          font-size: 48px;
          font-weight: 700;
          color: var(--text-primary);
          margin: 0;
          line-height: 1;
        }
        .total-display p {
          font-size: 14px;
          color: var(--text-secondary);
          margin: 4px 0 0 0;
        }
        .india-mini-map {
          width: 120px;
          height: 140px;
        }
        .zone-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }
        .zone-item {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .zone-info {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .zone-color-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
        }
        .zone-name {
          font-size: 13px;
          font-weight: 600;
          color: var(--text-primary);
        }
        .zone-value {
          font-size: 13px;
          font-weight: 700;
          color: var(--text-primary);
        }
        .zone-value small {
          font-weight: 400;
          color: var(--text-secondary);
        }
        .zone-progress-bg {
          height: 6px;
          background-color: var(--bg-color);
          border-radius: 3px;
          overflow: hidden;
        }
        .zone-progress-fill {
          height: 100%;
          border-radius: 3px;
          transition: width 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .pulse-dot {
          animation: mapPulse 2s infinite;
        }
        @keyframes mapPulse {
          0% { r: 3; opacity: 1; }
          70% { r: 7; opacity: 0; }
          100% { r: 3; opacity: 0; }
        }
        .pulse-icon {
          animation: rotatePulse 2s infinite linear;
        }
        @keyframes rotatePulse {
          0% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.2); opacity: 0.7; }
          100% { transform: scale(1); opacity: 1; }
        }

        @media (max-width: 1024px) {
           .zone-overview-card {
             grid-column: span 12;
           }
        }
      `}</style>
    </div>
  );
}
