import React from 'react';

export default function EnergySavings({ data }) {
  return (
    <div className="card energy-saving">
      <div className="card-header">Energy Savings</div>
      <h2>{data.percentage}% <span>🔻 {Math.abs(data.change)}%</span></h2>
      <div style={{color: '#64748b', fontSize: 12, marginTop: 8}}>Last Day</div>
    </div>
  );
}
