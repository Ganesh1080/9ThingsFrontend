import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

export default function DeviceLifeSpan({ lifespan }) {
  const deviceLifeData = [
    { name: 'Used', value: 100 - lifespan },
    { name: 'Remaining', value: lifespan },
  ];
  const COLORS = ['#ef4444', '#cbd5e1'];

  return (
    <div className="card">
      <div className="card-header">Device Life Span</div>
      <div className="metric-chart" style={{position: 'relative'}}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={deviceLifeData}
              innerRadius={40}
              outerRadius={60}
              paddingAngle={5}
              dataKey="value"
              stroke="none"
            >
              {deviceLifeData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div style={{position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', fontWeight: 'bold', fontSize: 20}}>
          {lifespan}
        </div>
      </div>
    </div>
  );
}
