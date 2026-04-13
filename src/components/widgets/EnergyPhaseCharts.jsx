import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area
} from 'recharts';
import { Activity, Calendar, Zap, Info } from 'lucide-react';

export default function EnergyPhaseCharts({ userId = null, title = "3-Phase Power Analytics", style = {} }) {
  const [range, setRange] = useState('day');
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchData();
  }, [range, userId]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const url = `http://127.0.0.1:8000/api/energy/stats/?range=${range}${userId ? `&user_id=${userId}` : ''}`;
      const response = await axios.get(url);
      setData(response.data);
    } catch (err) {
      console.error("Failed to fetch energy stats:", err);
    } finally {
      setLoading(false);
    }
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div style={{
          backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-color)', 
          padding: '12px', borderRadius: '8px', boxShadow: 'var(--shadow-md)'
        }}>
          <p style={{fontSize: 12, fontWeight: 700, marginBottom: 8, color: 'var(--text-secondary)'}}>{label}</p>
          {payload.map((entry, index) => (
            <div key={index} style={{display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4}}>
              <div style={{width: 8, height: 8, borderRadius: '50%', backgroundColor: entry.color}}></div>
              <span style={{fontSize: 13, fontWeight: 600}}>{entry.name}: {entry.value} kW</span>
            </div>
          ))}
          <div style={{marginTop: 8, paddingTop: 8, borderTop: '1px solid var(--border-color)', fontSize: 11, color: 'var(--text-secondary)'}}>
             Total Load: {payload.reduce((sum, e) => sum + e.value, 0).toFixed(2)} kW
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="card" style={{gridColumn: 'span 12', padding: '24px', ...style}}>

      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, flexWrap: 'wrap', gap: 16}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
          <div style={{width: 40, height: 40, borderRadius: 10, backgroundColor: 'rgba(37, 99, 235, 0.1)', color: 'var(--accent-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <Activity size={20} />
          </div>
          <div>
            <h3 style={{fontSize: 16, fontWeight: 700}}>{title}</h3>
            <p style={{fontSize: 12, color: 'var(--text-secondary)'}}>Real-time R-Y-B Phase Balance Monitoring</p>
          </div>
        </div>

        <div style={{display: 'flex', backgroundColor: 'var(--bg-color)', padding: 4, borderRadius: 8}}>
          {['day', 'week', 'month', 'year'].map((r) => (
            <button
              key={r}
              onClick={() => setRange(r)}
              style={{
                padding: '6px 16px', borderRadius: 6, border: 'none', cursor: 'pointer',
                fontSize: 12, fontWeight: 600, transition: '0.2s',
                backgroundColor: range === r ? 'var(--card-bg)' : 'transparent',
                color: range === r ? 'var(--accent-blue)' : 'var(--text-secondary)',
                boxShadow: range === r ? '0 2px 4px rgba(0,0,0,0.05)' : 'none'
              }}
            >
              {r.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <div style={{height: 350, width: '100%', position: 'relative'}}>
        {loading && (
          <div style={{position: 'absolute', inset: 0, zIndex: 10, backgroundColor: 'rgba(255,255,255,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 12}}>
             <div style={{fontSize: 14, fontWeight: 600, color: 'var(--accent-blue)'}}>Syncing Phase Data...</div>
          </div>
        )}
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorR" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.1}/>
                <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorY" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.1}/>
                <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorB" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
            <XAxis 
              dataKey="time" 
              axisLine={false} 
              tickLine={false} 
              tick={{fontSize: 11, fill: 'var(--text-secondary)'}}
              dy={10}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{fontSize: 11, fill: 'var(--text-secondary)'}}
              tickFormatter={(value) => `${value}kW`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="R" name="R-Phase" stroke="#ef4444" strokeWidth={3} fillOpacity={1} fill="url(#colorR)" />
            <Area type="monotone" dataKey="Y" name="Y-Phase" stroke="#f59e0b" strokeWidth={3} fillOpacity={1} fill="url(#colorY)" />
            <Area type="monotone" dataKey="B" name="B-Phase" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorB)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div style={{marginTop: 24, padding: '16px', backgroundColor: 'var(--bg-color)', borderRadius: 12, display: 'flex', gap: 16, alignItems: 'center'}}>
        <Info size={18} color="var(--accent-blue)" />
        <p style={{fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5}}>
          The chart above displays the real-time load distribution across the three electrical phases (Red, Yellow, Blue). Significant imbalances between phases can lead to system inefficiencies and should be monitored.
        </p>
      </div>
    </div>
  );
}
