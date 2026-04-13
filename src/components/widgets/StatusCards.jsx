import React from 'react';

export default function StatusCards({ statusData, alertCount }) {
  return (
    <div className="status-row">
      <div className="card status-card">
        <div className="card-header">Light Status</div>
        <div style={{height: 8, backgroundColor: '#2563eb', borderRadius: 4, marginBottom: 12}}></div>
        <div style={{display: 'flex', gap: 16, fontSize: 12}}>
          <span><span style={{color: '#94a3b8'}}>●</span> Unknown: {statusData.unknown}</span>
          <span><span style={{color: '#ef4444'}}>●</span> Fault: {statusData.fault}</span>
          <span><span style={{color: '#3b82f6'}}>●</span> Disconnected: {statusData.disconnected}</span>
        </div>
      </div>
      <div className="card status-card">
        <div className="card-header">CCMS Status (2)</div>
        <div style={{height: 8, backgroundColor: '#3b82f6', borderRadius: 4, marginBottom: 12}}></div>
        <div style={{display: 'flex', fontSize: 12}}>
          <span><span style={{color: '#3b82f6'}}>●</span> Disconnected: 2</span>
        </div>
      </div>
      <div className="card status-card">
        <div className="card-header">Alert Status</div>
        <div style={{height: 8, backgroundColor: '#ef4444', borderRadius: 4, marginBottom: 12}}></div>
        <div style={{display: 'flex', fontSize: 12}}>
          <span><span style={{color: '#ef4444'}}>●</span> Asset Fault: {alertCount}</span>
        </div>
      </div>
    </div>
  );
}
