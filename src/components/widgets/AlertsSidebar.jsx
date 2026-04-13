import React, { useState, useEffect } from 'react';
import { Bell, CheckCircle } from 'lucide-react';

export default function AlertsSidebar({ alerts }) {
  const [activeAlerts, setActiveAlerts] = useState(alerts);

  useEffect(() => {
    setActiveAlerts(alerts);
  }, [alerts]);

  const resolveTicket = (id) => {
    setActiveAlerts(prev => prev.filter(a => a.id !== id));
  };

  return (
    <div className="card alerts-sidebar" style={{ maxHeight: '600px', display: 'flex', flexDirection: 'column' }}>
      <div className="card-header" style={{ paddingBottom: '12px', borderBottom: '1px solid var(--border-color)', color: 'var(--text-primary)', display: 'flex', alignItems: 'center' }}>
        <Bell size={18} style={{ marginRight: '8px', color: 'var(--accent-red)' }} />
        Maintenance Ticketing
      </div>
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {activeAlerts.map(a => (
          <div key={a.id} className="alert-item">
            <div className="alert-icon"><Bell size={18} /></div>
            <div className="alert-content" style={{flex: 1}}>
              <p>{a.message}</p>
              <span className="alert-time">{a.time}</span>
            </div>
            <button 
              onClick={() => resolveTicket(a.id)}
              style={{
                backgroundColor: 'transparent', border: '1px solid #10b981', color: '#10b981', 
                borderRadius: 4, padding: '4px 8px', fontSize: 11, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4
              }}
              title="Acknowledge & Resolve Ticket"
            >
              <CheckCircle size={12} /> Resolve
            </button>
          </div>
        ))}
        {activeAlerts.length === 0 && (
          <div style={{padding: 20, textAlign: 'center', color: 'var(--text-secondary)', fontSize: 13}}>
            No active faults. All clear!
          </div>
        )}
      </div>
    </div>
  );
}
