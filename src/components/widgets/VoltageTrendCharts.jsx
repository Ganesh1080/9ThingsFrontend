import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const TrendChart = ({ data, title, dataKey, color, strokeColor, unit }) => {
  const isMobile = window.innerWidth < 768;
  
  return (
    <div className="card" style={{padding: '32px', flex: 1, minWidth: isMobile ? '100%' : '450px'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24}}>
        <div>
          <h3 style={{fontSize: 14, fontWeight: 700, color: 'var(--text-secondary)', opacity: 0.8}}>{title}</h3>
          <div style={{fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)', opacity: 0.5, marginTop: 4}}>Historical Average</div>
          <div style={{fontSize: 26, fontWeight: 900, marginTop: 8}}>{data.length > 0 ? data[data.length-1].value : 0} <span style={{fontSize: 14, fontWeight: 400}}>{unit}</span></div>
        </div>
        <div style={{fontSize: 10, fontWeight: 800, color: 'var(--text-secondary)', opacity: 0.5, backgroundColor: 'rgba(0,0,0,0.05)', padding: '6px 12px', borderRadius: 6}}>LAST 24 HOURS</div>
      </div>
      
      <div style={{height: 220, width: '100%'}}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -30, bottom: 0 }}>
            <defs>
              <linearGradient id={`color-${dataKey}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={color} stopOpacity={0.4}/>
                <stop offset="95%" stopColor={color} stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" opacity={0.3} />
            <XAxis dataKey="time" hide />
            <YAxis hide domain={['dataMin - 10', 'dataMax + 10']} />
            <Tooltip 
              contentStyle={{backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-color)', borderRadius: 12, fontSize: 11}}
              itemStyle={{color: strokeColor, fontWeight: 700}}
            />
            <Area 
              type="monotone" 
              dataKey="value" 
              stroke={strokeColor} 
              strokeWidth={3} 
              fillOpacity={1} 
              fill={`url(#color-${dataKey})`} 
              animationDuration={1500}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div style={{fontSize: 9, color: 'var(--text-secondary)', marginTop: 12, borderTop: '1px solid var(--border-color)', paddingTop: 12, opacity: 0.4, display: 'flex', justifyContent: 'space-between'}}>
         <span>🕒 1 minute ago</span>
         <span>⛶</span>
      </div>
    </div>
  );
};

export default function VoltageTrendCharts({ vlnTrend, vllTrend }) {
  return (
    <>
      <TrendChart 
        data={vlnTrend || []} 
        title="VLN" 
        dataKey="vln" 
        color="#f59e0b" 
        strokeColor="#f97316" 
        unit="V"
      />
      <TrendChart 
        data={vllTrend || []} 
        title="VLL" 
        dataKey="vll" 
        color="#ec4899" 
        strokeColor="#db2777" 
        unit="V"
      />
    </>
  );
}
