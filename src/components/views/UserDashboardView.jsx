import React, { useState } from 'react';
import axios from 'axios';
import { AlertTriangle, Map, Zap, CheckCircle2, Moon, Sun, Activity, Battery } from 'lucide-react';
import EnergySavings from '../widgets/EnergySavings';
import SmartSchedule from '../widgets/SmartSchedule';
import InstallationMap from '../widgets/InstallationMap';
import EnergyPhaseCharts from '../widgets/EnergyPhaseCharts';
import PhaseStatusCards from '../widgets/PhaseStatusCards';
import IndiaZoneOverview from '../widgets/IndiaZoneOverview';
import DeviceManagerModule from '../widgets/DeviceManagerModule';



export default function UserDashboardView({ data }) {
  const [issueDesc, setIssueDesc] = useState('');
  const [nodeId, setNodeId] = useState('');
  const [reportStatus, setReportStatus] = useState(null); // null, 'loading', 'success', 'error'
  const isMobile = window.innerWidth < 768;

  // Simulated IoT Data for Residents
  const neighborhoodLights = 50; 
  const activeLights = neighborhoodLights - (data.lightStatus?.fault || 0);

  const handleSubmitIssue = async (e) => {
    e.preventDefault();
    setReportStatus('loading');
    try {
      await axios.post('http://127.0.0.1:8000/api/issues/', {
        node_id: nodeId,
        description: issueDesc
      });
      setReportStatus('success');
      setIssueDesc('');
      setNodeId('');
      setTimeout(() => setReportStatus(null), 3000);
    } catch (err) {
      console.error(err);
      setReportStatus('error');
    }
  };

  return (
    <div style={{padding: isMobile ? '16px' : '24px', display: 'flex', flexDirection: 'column', gap: '24px', height: '100%', overflowY: 'auto'}}>
      
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
         <h2 style={{fontSize: 18, fontWeight: 700}}>Neighborhood IoT Monitor</h2>
         <div style={{display: 'flex', gap: 12}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--text-secondary)'}}>
              <span style={{width: 8, height: 8, borderRadius: '50%', backgroundColor: 'var(--accent-green)'}}></span> Active
            </div>
            <div style={{display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--text-secondary)'}}>
              <span style={{width: 8, height: 8, borderRadius: '50%', backgroundColor: 'var(--accent-blue)'}}></span> Syncing
            </div>
         </div>
      </div>

      {/* IoT Status Grid */}
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px'}}>
        <div className="card" style={{padding: '20px', display: 'flex', alignItems: 'center', gap: '16px'}}>
          <div style={{padding: 12, borderRadius: 12, backgroundColor: 'rgba(16, 185, 129, 0.1)', color: 'var(--accent-green)'}}>
            <Sun size={24} />
          </div>
          <div>
            <div style={{fontSize: 12, color: 'var(--text-secondary)', fontWeight: 600}}>LIVE LIGHTING STATUS</div>
            <div style={{fontSize: 20, fontWeight: 700}}>{activeLights} / {neighborhoodLights} ON</div>
          </div>
        </div>

        <div className="card" style={{padding: '20px', display: 'flex', alignItems: 'center', gap: '16px'}}>
          <div style={{padding: 12, borderRadius: 12, backgroundColor: 'rgba(37, 99, 235, 0.1)', color: 'var(--accent-blue)'}}>
            <Battery size={24} />
          </div>
          <div>
            <div style={{fontSize: 12, color: 'var(--text-secondary)', fontWeight: 600}}>ENERGY CONSUMPTION</div>
            <div style={{fontSize: 20, fontWeight: 700}}>14.2 kWh</div>
          </div>
        </div>

        <div className="card" style={{padding: '20px', display: 'flex', alignItems: 'center', gap: '16px'}}>
          <div style={{padding: 12, borderRadius: 12, backgroundColor: 'rgba(245, 158, 11, 0.1)', color: 'var(--accent-yellow)'}}>
            <Moon size={24} />
          </div>
          <div>
            <div style={{fontSize: 12, color: 'var(--text-secondary)', fontWeight: 600}}>AVG DIMMING LEVEL</div>
            <div style={{fontSize: 20, fontWeight: 700}}>75%</div>
          </div>
        </div>
      </div>
      
      <div style={{gridColumn: 'span 12', marginBottom: '24px'}}>
         <h3 style={{fontSize: 16, fontWeight: 700, marginBottom: 16}}>Local Connectivity</h3>
         <div style={{minHeight: '400px'}}>
             <DeviceManagerModule />
         </div>
      </div>

      <div style={{display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1.2fr 1fr', gap: '24px'}}>

         {/* Left Side: Real-time Phase Analytics */}
         <div style={{display: 'flex', flexDirection: 'column', gap: 20}}>
            <PhaseStatusCards r={3.42} y={4.11} b={3.85} />
            <EnergyPhaseCharts title="Instant Phase Loading Profile" />
         </div>

         {/* Right Side: Geo-Spatial Intelligence */}
         <div style={{display: 'flex', flexDirection: 'column', gap: 16}}>
            <IndiaZoneOverview zoneStats={data.zoneStats} style={{gridColumn: 'span 12', minHeight: '300px'}} />
            <div className="card" style={{padding: 24, flex: 1, display: 'flex', flexDirection: 'column'}}>

               <h3 style={{fontSize: 16, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16}}>
                  <Map size={18} color="var(--accent-blue)" />
                  Community Installation Map (Live)
               </h3>
               <div style={{flex: 1, minHeight: 350, borderRadius: 12, overflow: 'hidden', border: '1px solid var(--border-color)'}}>
                  <InstallationMap />
               </div>
            </div>
         </div>
      </div>


      <div style={{display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '24px'}}>


        {/* Report an Issue Form */}
        <div style={{backgroundColor: 'var(--card-bg)', padding: '24px', borderRadius: '12px', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-md)'}}>
          <h3 style={{fontSize: 16, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20}}>
            <AlertTriangle size={18} color="#f97316" />
            Report Local Issue
          </h3>
          <form onSubmit={handleSubmitIssue} style={{display: 'flex', flexDirection: 'column', gap: 16}}>
            <div>
              <label style={{fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 6}}>Pole ID (Optional)</label>
              <input 
                type="text" 
                value={nodeId}
                onChange={e => setNodeId(e.target.value)}
                placeholder="e.g. L-1234"
                style={{width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-color)', color: 'var(--text-primary)'}}
              />
            </div>
            <div>
              <label style={{fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 6}}>Problem Description *</label>
              <textarea 
                value={issueDesc}
                onChange={e => setIssueDesc(e.target.value)}
                required
                placeholder="Where is the fault?"
                style={{width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-color)', minHeight: '80px', resize: 'vertical', color: 'var(--text-primary)'}}
              />
            </div>
            <button 
              type="submit" 
              disabled={reportStatus === 'loading'}
              style={{
                padding: '12px', backgroundColor: 'var(--accent-blue)', color: 'white', 
                border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 600,
                opacity: reportStatus === 'loading' ? 0.7 : 1
              }}
            >
              {reportStatus === 'loading' ? 'Submitting...' : 'Send Report'}
            </button>
            {reportStatus === 'success' && <div style={{color: 'var(--accent-green)', fontSize: 13, textAlign: 'center'}}>Successfully Reported.</div>}
          </form>
        </div>

        {/* System Performance */}
        <div style={{backgroundColor: 'var(--card-bg)', padding: '24px', borderRadius: '12px', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-md)'}}>
          <h3 style={{fontSize: 16, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20}}>
            <Activity size={18} color="var(--accent-blue)" />
            System Performance
          </h3>
          <div style={{display: 'flex', flexDirection: 'column', gap: 16}}>
             <div style={{display: 'flex', justifyContent: 'space-between', padding: '12px', backgroundColor: 'var(--bg-color)', borderRadius: 8}}>
                <span style={{fontSize: 13, color: 'var(--text-secondary)'}}>Network Health</span>
                <span style={{fontSize: 13, fontWeight: 700, color: 'var(--accent-green)'}}>EXCELLENT</span>
             </div>
             <div style={{display: 'flex', justifyContent: 'space-between', padding: '12px', backgroundColor: 'var(--bg-color)', borderRadius: 8}}>
                <span style={{fontSize: 13, color: 'var(--text-secondary)'}}>Connection Type</span>
                <span style={{fontSize: 13, fontWeight: 700}}>NB-IoT Node</span>
             </div>
             <div style={{display: 'flex', justifyContent: 'space-between', padding: '12px', backgroundColor: 'var(--bg-color)', borderRadius: 8}}>
                <span style={{fontSize: 13, color: 'var(--text-secondary)'}}>System Uptime</span>
                <span style={{fontSize: 13, fontWeight: 700}}>99.98%</span>
             </div>
          </div>
          <div style={{marginTop: 20, fontSize: 12, color: 'var(--text-secondary)', fontStyle: 'italic', textAlign: 'center'}}>
             * Sharing real-time location creates a personalized neighborhood map.
          </div>
        </div>
      </div>

    </div>
  )
}
