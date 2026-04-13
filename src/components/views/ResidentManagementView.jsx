import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Users, Search, TrendingUp, DollarSign, Activity, Mail, MapPin } from 'lucide-react';

import EnergyManagementView from './EnergyManagementView';

export default function ResidentManagementView() {
  const [residents, setResidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedResidentId, setSelectedResidentId] = useState(null);

  useEffect(() => {
    fetchResidents();
  }, []);

  const fetchResidents = async () => {
    try {
      const resp = await axios.get('http://127.0.0.1:8000/api/residents/stats/');
      setResidents(resp.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (selectedResidentId) {
    return <EnergyManagementView userId={selectedResidentId} onBack={() => setSelectedResidentId(null)} />;
  }

  const filteredResidents = residents.filter(r => 
    r.username.toLowerCase().includes(searchTerm.toLowerCase()) || 
    r.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ padding: 24, height: '100%', overflowY: 'auto', display: 'flex', gap: 24, flexDirection: 'column' }}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16}}>
         <div>
            <h2 style={{fontSize: 20, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 10}}>
               <Users size={24} color="var(--accent-blue)" /> Resident Command Center
            </h2>
            <p style={{fontSize: 12, color: 'var(--text-secondary)', marginTop: 4}}>Management of unique User IDs and per-resident energy metering</p>
         </div>
         <div style={{position: 'relative', minWidth: '300px'}}>
            <Search style={{position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', opacity: 0.5}} size={16} />
            <input 
               type="text" 
               placeholder="Search by User ID or Email..." 
               value={searchTerm}
               onChange={(e) => setSearchTerm(e.target.value)}
               style={{
                  width: '100%', 
                  padding: '12px 12px 12px 40px', 
                  borderRadius: 12, 
                  border: '1px solid var(--border-color)', 
                  backgroundColor: 'var(--card-bg)', 
                  color: 'var(--text-primary)',
                  fontSize: 14
               }}
            />
         </div>
      </div>

      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 24}}>
         {loading ? (
            <div style={{gridColumn: '1/-1', textAlign: 'center', padding: 40}}>Synchronizing Resident Telemetry...</div>
         ) : filteredResidents.map((r) => (
            <div key={r.id} className="card" style={{padding: 24, position: 'relative', overflow: 'hidden'}}>
               <div style={{position: 'absolute', top: 0, right: 0, padding: '8px 16px', backgroundColor: r.units > 0 ? 'rgba(16, 185, 129, 0.1)' : 'rgba(148, 163, 184, 0.1)', color: r.units > 0 ? 'var(--accent-green)' : 'var(--text-secondary)', fontSize: 10, fontWeight: 800, borderRadius: '0 0 0 12px'}}>
                  {r.status.toUpperCase()}
               </div>
               
               <div style={{display: 'flex', gap: 16, alignItems: 'center', marginBottom: 20}}>
                  <div style={{width: 48, height: 48, borderRadius: 12, backgroundColor: 'rgba(37, 99, 235, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, fontWeight: 700, color: 'var(--accent-blue)'}}>
                     {r.username.charAt(0).toUpperCase()}
                  </div>
                  <div>
                     <div style={{fontSize: 16, fontWeight: 800}}>{r.username}</div>
                     <div style={{fontSize: 12, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 4}}>
                        <Mail size={12} /> {r.email}
                     </div>
                  </div>
               </div>

               <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, borderTop: '1px solid var(--border-color)', paddingTop: 20}}>
                  <div>
                     <div style={{fontSize: 10, fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 4}}>
                        <TrendingUp size={12} /> TOTAL UNITS
                     </div>
                     <div style={{fontSize: 18, fontWeight: 800}}>{r.units.toLocaleString()} <span style={{fontSize: 11, fontWeight: 400}}>kWh</span></div>
                  </div>
                  <div>
                     <div style={{fontSize: 10, fontWeight: 700, color: 'var(--accent-green)', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 4}}>
                        <DollarSign size={12} /> BALANCE
                     </div>
                     <div style={{fontSize: 18, fontWeight: 800, color: 'var(--accent-green)'}}>₹ {r.cost.toLocaleString()}</div>
                  </div>
               </div>

               <div style={{marginTop: 16, paddingTop: 16, borderTop: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                   <div style={{display: 'flex', flexDirection: 'column', gap: 4}}>
                      <div style={{fontSize: 11, fontWeight: 600, color: 'var(--text-secondary)'}}>Efficiency: <span style={{color: 'var(--text-primary)'}}>{r.pf}</span></div>
                      <div style={{fontSize: 10, color: 'var(--text-secondary)'}}><MapPin size={10} /> {r.location || 'N/A'}</div>
                   </div>
                   <button 
                     className="btn-secondary-sm" 
                     style={{padding: '6px 14px', fontSize: 11}}
                     onClick={() => setSelectedResidentId(r.id)}
                   >
                     View Profile
                   </button>
               </div>
            </div>
         ))}
      </div>
    </div>
  );
}
