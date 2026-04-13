import React from 'react';
import StatusCards from '../widgets/StatusCards';
import InstallationMap from '../widgets/InstallationMap';
import AlertsSidebar from '../widgets/AlertsSidebar';
import EnergySavings from '../widgets/EnergySavings';
import SmartSchedule from '../widgets/SmartSchedule';
import DeviceLifeSpan from '../widgets/DeviceLifeSpan';
import InventoryCount from '../widgets/InventoryCount';
import EnergyPhaseCharts from '../widgets/EnergyPhaseCharts';
import PhaseStatusCards from '../widgets/PhaseStatusCards';
import IndiaZoneOverview from '../widgets/IndiaZoneOverview';
import DeviceManagerModule from '../widgets/DeviceManagerModule';


import { Play, Square, Users } from 'lucide-react';
import axios from 'axios';
import { useState, useEffect } from 'react';

export default function DashboardView({ data, isSimulating, toggleSim }) {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1024);
    window.addEventListener('resize', handleResize);
    fetchUsers();
    return () => window.removeEventListener('resize', handleResize);
  }, []);


  const fetchUsers = async () => {
    try {
      const resp = await axios.get('http://127.0.0.1:8000/api/register/'); // Or a dedicated list endpoint if exists
      // For now, let's assume we can fetch user profiles or similar. 
      // Simplified: Just show the charts.
    } catch (e) {}
  };

  return (
    <div className="dashboard-grid">
      <div style={{gridColumn: 'span 12', marginBottom: '24px'}}>
         <h3 style={{fontSize: 16, fontWeight: 700, marginBottom: 16}}>Local Connectivity</h3>
         <div style={{minHeight: '400px'}}>
             <DeviceManagerModule />
         </div>
      </div>

      <div style={{gridColumn: 'span 12', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10}}>
         <h2 style={{fontSize: 18, fontWeight: 700}}>Operations Overview</h2>
         <div style={{display: 'flex', gap: 12}}>
            <button 
              onClick={toggleSim}
              style={{
                display: 'flex', alignItems: 'center', gap: 8, padding: '8px 16px', borderRadius: 20, border: 'none',
                backgroundColor: isSimulating ? '#ef4444' : '#2563eb', color: 'white', fontWeight: 600, cursor: 'pointer', fontSize: 13
              }}
            >
              {isSimulating ? <><Square size={14} /> Stop Simulation</> : <><Play size={14} /> Start Demo Simulation</>}
            </button>
         </div>
      </div>
      
      <StatusCards statusData={data.lightStatus} alertCount={data.alerts.length} />

      <div style={{gridColumn: 'span 12', display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(12, 1fr)', gap: '20px'}}>
        <EnergyPhaseCharts title="City-Wide Phase Balance Monitor" style={{gridColumn: isMobile ? 'span 1' : 'span 6'}} />
        <IndiaZoneOverview zoneStats={data.zoneStats} style={{gridColumn: isMobile ? 'span 1' : 'span 6'}} />
      </div>




      <div className="metrics-row" style={{gridColumn: 'span 12'}}>
        <EnergySavings data={data.energySavings} />
        <SmartSchedule data={data.smartSchedule} />
        <DeviceLifeSpan lifespan={data.deviceLifespan} />
        <InventoryCount inventory={data.inventory} />
      </div>

       <div style={{gridColumn: 'span 12', marginTop: 30}}>
          <PhaseStatusCards r={42.8} y={38.4} b={41.2} />
       </div>
       <div style={{gridColumn: 'span 12', marginTop: 30}}>
          <AlertsSidebar alerts={data.alerts} />
       </div>
    </div>
  );
}
