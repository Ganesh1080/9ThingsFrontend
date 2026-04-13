import React, { useState } from 'react';
import { Search, Server, Power, Zap } from 'lucide-react';

export default function AssetManagementView() {
  const [searchTerm, setSearchTerm] = useState('');
  const [zoneFilter, setZoneFilter] = useState('All Zones');
  const isMobile = window.innerWidth < 1024;

  // ... (assets data remains the same)
  const assets = [
    { id: 'MAST-1001', type: 'CCMS', zone: 'Sector 4', location: 'Main Rd', status: 'Connected', power: 'Normal', energy: '230V / 2.1A', lamp: 'ON', dim: '100%' },
    { id: 'L-AAGAMI-9359', type: 'Node', zone: 'Sector 4', location: 'Cross 2', status: 'Disconnected', power: 'Mains Failure', energy: '0V / 0.0A', lamp: 'OFF', dim: '0%' },
    { id: 'L-AAGAMI-4880', type: 'Node', zone: 'Industrial Park', location: 'East Gate', status: 'Disconnected', power: 'Mains Failure', energy: '0V / 0.0A', lamp: 'OFF', dim: '0%' },
    { id: 'MAST-1002', type: 'CCMS', zone: 'Pune Central', location: 'Shivaji Nagar', status: 'Connected', power: 'Normal', energy: '228V / 5.4A', lamp: 'ON', dim: '70%' },
    { id: 'L-BNDR-112', type: 'Node', zone: 'Bandra West', location: 'Street 4', status: 'Connected', power: 'Normal', energy: '232V / 0.4A', lamp: 'ON', dim: '100%' },
    { id: 'L-BNDR-113', type: 'Node', zone: 'Bandra West', location: 'Street 5', status: 'Connected', power: 'Normal', energy: '230V / 0.5A', lamp: 'ON', dim: '100%' },
  ];

  const zones = ['All Zones', ...new Set(assets.map(a => a.zone))];
  
  const filtered = assets.filter(a => {
    const matchesSearch = a.id.toLowerCase().includes(searchTerm.toLowerCase()) || a.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesZone = zoneFilter === 'All Zones' || a.zone === zoneFilter;
    return matchesSearch && matchesZone;
  });

  return (
    <div style={{padding: isMobile ? 16 : 24, height: '100%', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 20}}>
      
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: isMobile ? 'flex-start' : 'center', flexDirection: isMobile ? 'column' : 'row', gap: 16}}>
        <h2 style={{fontSize: 20, fontWeight: 700}}>Hardware Asset Management</h2>
        
        <div style={{display: 'flex', gap: 12, width: isMobile ? '100%' : 'auto', flexDirection: isMobile ? 'column' : 'row'}}>
          <select 
            value={zoneFilter} 
            onChange={e => setZoneFilter(e.target.value)}
            style={{padding: '10px 16px', borderRadius: 8, border: '1px solid var(--border-color)', backgroundColor: 'var(--card-bg)', color: 'var(--text-primary)', fontWeight: 600, width: isMobile ? '100%' : 'auto'}}
          >
            {zones.map(z => <option key={z} value={z}>{z}</option>)}
          </select>
          <div style={{position: 'relative', width: isMobile ? '100%' : 260}}>
            <Search size={18} style={{position: 'absolute', left: 10, top: 10, color: 'var(--text-secondary)'}} />
            <input 
              type="text" 
              placeholder="Search ID..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{width: '100%', padding: '10px 10px 10px 36px', borderRadius: 8, border: '1px solid var(--border-color)', backgroundColor: 'var(--card-bg)', color: 'var(--text-primary)'}}
            />
          </div>
        </div>
      </div>

      <div className="card" style={{padding: 0, overflow: 'hidden'}}>
        <div className="table-container">
          <table style={{width: '100%', borderCollapse: 'collapse', textAlign: 'left'}}>
          <thead style={{backgroundColor: 'var(--bg-color)', borderBottom: '2px solid var(--border-color)'}}>
            <tr>
              <th style={{padding: '16px 20px', fontWeight: 600, color: 'var(--text-secondary)'}}>Node Identity</th>
              <th style={{padding: '16px 20px', fontWeight: 600, color: 'var(--text-secondary)'}}>Zone Group</th>
              <th style={{padding: '16px 20px', fontWeight: 600, color: 'var(--text-secondary)'}}>Location</th>
              <th style={{padding: '16px 20px', fontWeight: 600, color: 'var(--text-secondary)'}}>Communication</th>
              <th style={{padding: '16px 20px', fontWeight: 600, color: 'var(--text-secondary)'}}>Lamp State</th>
              <th style={{padding: '16px 20px', fontWeight: 600, color: 'var(--text-secondary)'}}>Power Alert</th>
              <th style={{padding: '16px 20px', fontWeight: 600, color: 'var(--text-secondary)'}}>Electrical Parameters</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((asset, i) => (
              <tr key={i} style={{borderBottom: '1px solid var(--border-color)', backgroundColor: i % 2 === 0 ? 'var(--card-bg)' : 'var(--data-row-alt)'}}>
                <td style={{padding: '16px 20px', fontWeight: 600}}>
                   <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
                    <Server size={16} color="var(--text-secondary)" /> {asset.id}
                   </div>
                </td>
                <td style={{padding: '16px 20px', fontWeight: 500}}>{asset.zone}</td>
                <td style={{padding: '16px 20px'}}>{asset.location}</td>
                <td style={{padding: '16px 20px'}}>
                  <span style={{
                    padding: '6px 10px', borderRadius: 20, fontSize: 12, fontWeight: 600,
                    backgroundColor: asset.status === 'Connected' ? '#dcfce7' : '#fee2e2',
                    color: asset.status === 'Connected' ? '#166534' : '#991b1b'
                  }}>
                    {asset.status === 'Connected' ? '● Online' : '● Disconnected'}
                  </span>
                </td>
                <td style={{padding: '16px 20px'}}>
                  <div style={{display: 'flex', flexDirection: 'column', gap: 2}}>
                    <span style={{
                      fontSize: 12, fontWeight: 700, 
                      color: asset.lamp === 'ON' ? 'var(--accent-green)' : 'var(--text-secondary)'
                    }}>
                      {asset.lamp}
                    </span>
                    <span style={{fontSize: 11, color: 'var(--text-secondary)'}}>{asset.dim} Dimming</span>
                  </div>
                </td>
                <td style={{padding: '16px 20px'}}>
                  <div style={{display: 'flex', alignItems: 'center', gap: 6, color: asset.power === 'Normal' ? 'var(--text-primary)' : '#dc2626', fontWeight: asset.power === 'Normal' ? 400 : 700}}>
                    <Power size={16} /> {asset.power}
                  </div>
                </td>
                <td style={{padding: '16px 20px'}}>
                  <div style={{display: 'flex', alignItems: 'center', gap: 6, opacity: asset.status === 'Disconnected' ? 0.3 : 1}}>
                    <Zap size={14} color="#f59e0b" /> <span style={{fontFamily: 'monospace', fontSize: 13}}>{asset.energy}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>

    </div>
  );
}
