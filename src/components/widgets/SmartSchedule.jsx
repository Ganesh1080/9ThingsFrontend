import React from 'react';
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer } from 'recharts';

export default function SmartSchedule({ data }) {
  return (
    <div className="card">
      <div className="card-header">Smart Schedule</div>
      <div className="metric-chart">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis dataKey="time" fontSize={10} tickLine={false} axisLine={false} />
            <Tooltip cursor={{fill: '#f1f5f9'}} />
            <Bar dataKey="level" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
