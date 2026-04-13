import React, { useState } from 'react';
import { 
  Eye, Settings, Zap, Lightbulb, MessageSquare, History, Search, 
  ChevronDown, MapPin, Power, RefreshCw, BarChart2 
} from 'lucide-react';

export default function ControlCenterView() {
  const [entries, setEntries] = useState(10);
  const [search, setSearch] = useState('');
  
  const [selectedAction, setSelectedAction] = useState(null);
  const [locationPromptOpen, setLocationPromptOpen] = useState(false);
  const [exactLocation, setExactLocation] = useState('');
  const [showNearby, setShowNearby] = useState(false);

  const handleRemoteAction = (actionTitle) => {
    setSelectedAction(actionTitle);
    setLocationPromptOpen(true);
    setShowNearby(false);
    setExactLocation('');
  };

  const isMobile = window.innerWidth < 1024;

  const devices = [
    {
      sno: 1,
      id: '31230-ctv 51-sozhabahal',
      address: 'Near Alankar Theater, East Block, Pune',
      commId: '3401',
      uid: '15391',
      path: 'path1',
      version: '2.1.2',
      group: '9ine_Cluster_1',
      lastSync: '2026-04-10 15:57:30',
      lights: 'ON',
      timer: 'ON AT 18:00, OFF AT 06:00',
      phase: 1,
      voltage: '228.92V',
      current: '0.06A',
      power: '0.00 kW',
      status: 'Connected'
    },
    {
      sno: 2,
      id: 'L-AAGAMI-9359',
      address: 'Sozhabahal temple area, near nagar',
      commId: '3402',
      uid: '20513',
      path: 'path1',
      version: '1.1.40',
      group: '9ine_Cluster_1',
      lastSync: '2026-04-10 15:47:03',
      lights: 'OFF',
      timer: 'OFF AT 18:00, OFF AT 06:00',
      phase: 1,
      voltage: '231.00V',
      current: '1.40A',
      power: '0.32 kW',
      status: 'Mains Failure'
    },
    {
      sno: 3,
      id: 'L-BNDR-112',
      address: 'Street 4, Bandra West, Mumbai',
      commId: '3403',
      uid: '24022',
      path: 'path1',
      version: '2.1.2',
      group: 'Western_Zone',
      lastSync: '2026-04-10 15:37:33',
      lights: 'ON',
      timer: 'ON AT 18:00, OFF AT 06:00',
      phase: 1,
      voltage: '232.71V',
      current: '0.00A',
      power: '0.00 kW',
      status: 'Connected'
    }
  ];

  const ActionIcon = ({ Icon, color = "var(--text-secondary)", title, onClick }) => (
    <div title={title} onClick={onClick} style={{
      cursor: 'pointer', padding: 6, borderRadius: 4, 
      backgroundColor: 'var(--bg-color)', color: color,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      transition: 'all 0.2s'
    }} className="action-hover">
      <Icon size={16} />
    </div>
  );

  return (
    <div style={{padding: isMobile ? 16 : 24, display: 'flex', flexDirection: 'column', gap: 20, height: '100%', overflowY: 'auto'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16}}>
        <h2 style={{fontSize: 22, fontWeight: 800, color: 'var(--accent-blue)'}}>9ine Things Control Center</h2>
        <div style={{fontSize: 14, color: 'var(--text-secondary)', fontWeight: 500}}>
          System Sync: <span style={{color: 'var(--accent-green)'}}>Healthy</span>
        </div>
      </div>

      <div className="card" style={{padding: 16}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 16}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 10, fontSize: 14}}>
            Show 
            <select value={entries} onChange={e => setEntries(e.target.value)} style={{
              padding: '4px 8px', borderRadius: 4, border: '1px solid var(--border-color)', 
              backgroundColor: 'var(--card-bg)', color: 'var(--text-primary)'
            }}>
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
            </select>
            entries
          </div>
          
          <div style={{position: 'relative', width: isMobile ? '100%' : 300}}>
            <Search size={16} style={{position: 'absolute', left: 10, top: 10, color: 'var(--text-secondary)'}} />
            <input 
              type="text" 
              placeholder="Search detailed logs..." 
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{
                width: '100%', padding: '8px 12px 8px 34px', borderRadius: 6, 
                border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-color)',
                color: 'var(--text-primary)'
              }}
            />
          </div>
        </div>

        <div className="table-container" style={{overflowX: 'auto'}}>
          <table style={{width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: 1000}}>
            <thead>
              <tr style={{borderBottom: '2px solid var(--border-color)', backgroundColor: 'var(--bg-color)', fontSize: 13, textTransform: 'uppercase'}}>
                <th style={{padding: '12px 10px'}}><input type="checkbox" /></th>
                <th style={{padding: '12px 10px', color: 'var(--text-secondary)'}}>S.No</th>
                <th style={{padding: '12px 10px', color: 'var(--text-secondary)', width: 250}}>Device Details</th>
                <th style={{padding: '12px 10px', color: 'var(--text-secondary)'}}>Deployment Group</th>
                <th style={{padding: '12px 10px', color: 'var(--text-secondary)'}}>Control Status</th>
                <th style={{padding: '12px 10px', color: 'var(--text-secondary)'}}>Energy Telemetry (P1)</th>
                <th style={{padding: '12px 10px', color: 'var(--text-secondary)', textAlign: 'center'}}>Remote Actions</th>
              </tr>
            </thead>
            <tbody>
              {devices.map((device, idx) => (
                <tr key={idx} style={{borderBottom: '1px solid var(--border-color)', verticalAlign: 'top', backgroundColor: idx % 2 === 0 ? 'var(--card-bg)' : 'var(--data-row-alt)'}}>
                  <td style={{padding: '16px 10px'}}><input type="checkbox" /></td>
                  <td style={{padding: '16px 10px', fontWeight: 600, fontSize: 13}}>{device.sno}</td>
                  <td style={{padding: '16px 10px'}}>
                    <div style={{display: 'flex', flexDirection: 'column', gap: 4}}>
                      <span style={{fontWeight: 700, color: 'var(--accent-blue)', fontSize: 14}}>{device.id}</span>
                      <span style={{fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.4}}>
                        <MapPin size={10} style={{display: 'inline', marginRight: 4}} /> {device.address}
                      </span>
                      <div style={{display: 'flex', gap: 10, marginTop: 4, fontSize: 11, color: 'var(--text-secondary)'}}>
                        <span>Comm: <strong>{device.commId}</strong></span>
                        <span>UID: <strong>{device.uid}</strong></span>
                        <span>v{device.version}</span>
                      </div>
                    </div>
                  </td>
                  <td style={{padding: '16px 10px', fontSize: 13, fontWeight: 500}}>{device.group}</td>
                  <td style={{padding: '16px 10px'}}>
                    <div style={{display: 'flex', flexDirection: 'column', gap: 6}}>
                      <div style={{display: 'flex', alignItems: 'center', gap: 6}}>
                        <RefreshCw size={12} color="var(--accent-green)" />
                        <span style={{fontSize: 11, fontWeight: 600}}>{device.lastSync}</span>
                      </div>
                      <span style={{
                        fontSize: 11, padding: '2px 8px', borderRadius: 4, width: 'fit-content',
                        backgroundColor: device.lights === 'ON' ? '#dcfce7' : '#fee2e2',
                        color: device.lights === 'ON' ? '#166534' : '#991b1b',
                        fontWeight: 700
                      }}>
                        LIGHTS_{device.lights}
                      </span>
                      <span style={{fontSize: 11, opacity: 0.7}}>{device.timer}</span>
                    </div>
                  </td>
                  <td style={{padding: '16px 10px'}}>
                    <div style={{display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '4px 12px', fontSize: 12}}>
                      <div style={{color: 'var(--text-secondary)'}}>Phase: <strong style={{color: 'var(--text-primary)'}}>{device.phase}</strong></div>
                      <div style={{color: 'var(--text-secondary)'}}>V: <strong style={{color: 'var(--text-primary)'}}>{device.voltage}</strong></div>
                      <div style={{color: 'var(--text-secondary)'}}>I: <strong style={{color: 'var(--text-primary)'}}>{device.current}</strong></div>
                      <div style={{color: 'var(--text-secondary)'}}>kW: <strong style={{color: 'var(--text-primary)'}}>{device.power}</strong></div>
                    </div>
                  </td>
                  <td style={{padding: '16px 10px'}}>
                    <div style={{display: 'flex', gap: 8, justifyContent: 'center'}}>
                      <ActionIcon Icon={Settings} title="Control Settings" onClick={() => handleRemoteAction("Control Settings")} />
                      <ActionIcon Icon={Zap} title="Meter Settings" onClick={() => handleRemoteAction("Meter Settings")} />
                      <ActionIcon Icon={Lightbulb} title="Lamp Details" onClick={() => handleRemoteAction("Lamp Details")} />
                      <ActionIcon Icon={MessageSquare} title="Message Log" onClick={() => handleRemoteAction("Message Log")} />
                      <ActionIcon Icon={History} title="Device History" onClick={() => handleRemoteAction("Device History")} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {locationPromptOpen && (
        <div style={{
          position:'fixed', top:0, left:0, width:'100vw', height:'100vh', 
          backgroundColor:'rgba(0,0,0,0.5)', zIndex:9999, display:'flex', 
          justifyContent:'center', alignItems:'center'
        }}>
          <div style={{backgroundColor:'var(--card-bg)', padding:24, borderRadius:12, width:'90%', maxWidth: 400, border:'1px solid var(--border-color)', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.5)'}}>
             {!showNearby ? (
               <>
                 <h3 style={{marginTop:0, color:'var(--text-primary)', display: 'flex', alignItems:'center', gap: 8}}>
                   <MapPin size={20} color="var(--accent-blue)" /> Location Required
                 </h3>
                 <p style={{fontSize:13, color:'var(--text-secondary)'}}>To perform <b>{selectedAction}</b> remotely, please provide your exact location to scan for nearby devices.</p>
                 <input 
                   type="text" 
                   placeholder="Enter exact location (e.g. Ward 45, Pole 12)" 
                   value={exactLocation} 
                   onChange={e => setExactLocation(e.target.value)} 
                   style={{width:'100%', padding:'10px 12px', margin:'12px 0 16px 0', borderRadius:6, border:'1px solid var(--border-color)', backgroundColor:'var(--bg-color)', color:'var(--text-primary)'}}
                 />
                 <div style={{display:'flex', gap:10, justifyContent:'flex-end'}}>
                    <button 
                      onClick={() => setLocationPromptOpen(false)}
                      style={{padding:'8px 16px', borderRadius:6, border:'1px solid var(--border-color)', backgroundColor:'transparent', color:'var(--text-primary)', cursor:'pointer'}}>
                      Cancel
                    </button>
                    <button 
                      onClick={() => {
                        if(exactLocation.trim()) setShowNearby(true)
                      }}
                      style={{padding:'8px 16px', borderRadius:6, border:'none', backgroundColor:'var(--accent-blue)', color:'white', cursor: exactLocation.trim() ? 'pointer' : 'not-allowed', opacity: exactLocation.trim() ? 1 : 0.5}}>
                      Find Nearby Devices
                    </button>
                 </div>
               </>
             ) : (
               <>
                 <h3 style={{marginTop:0, color:'var(--text-primary)', display: 'flex', alignItems:'center', gap: 8}}>
                   <Power size={20} color="var(--accent-green)" /> Nearby Devices Found
                 </h3>
                 <p style={{fontSize:13, color:'var(--text-secondary)', marginBottom: 16}}>Verified location: <b>{exactLocation}</b></p>
                 <ul style={{listStyle:'none', padding:0, fontSize:13, color:'var(--text-primary)', display: 'flex', flexDirection: 'column', gap: 8}}>
                   <li style={{padding:12, border:'1px solid var(--border-color)', borderRadius:6, display:'flex', justifyContent:'space-between', alignItems: 'center', backgroundColor: 'var(--bg-color)'}}>
                     <span style={{fontWeight: 600}}>L-AAGAMI-BT1</span> <span style={{color:'#166534', fontSize: 11, fontWeight: 700, padding: '2px 8px', backgroundColor: '#dcfce7', borderRadius: 4}}>Connected</span>
                   </li>
                   <li style={{padding:12, border:'1px solid var(--border-color)', borderRadius:6, display:'flex', justifyContent:'space-between', alignItems: 'center', backgroundColor: 'var(--bg-color)'}}>
                     <span style={{fontWeight: 600}}>9ine_Cluster_Local</span> <span style={{color:'#166534', fontSize: 11, fontWeight: 700, padding: '2px 8px', backgroundColor: '#dcfce7', borderRadius: 4}}>Connected</span>
                   </li>
                 </ul>
                 <div style={{display:'flex', gap:10, justifyContent:'flex-end', marginTop:20}}>
                    <button 
                      onClick={() => setLocationPromptOpen(false)}
                      style={{padding:'8px 16px', borderRadius:6, border:'1px solid var(--border-color)', backgroundColor:'transparent', color:'var(--text-primary)', cursor:'pointer'}}>
                      Cancel
                    </button>
                    <button 
                      onClick={() => setLocationPromptOpen(false)}
                      style={{padding:'8px 16px', borderRadius:6, border:'none', backgroundColor:'var(--accent-green)', color:'white', cursor:'pointer'}}>
                      Execute {selectedAction}
                    </button>
                 </div>
               </>
             )}
          </div>
        </div>
      )}
    </div>
  );
}
