import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';
import { Zap, Thermometer, User as UserIcon, MapPin, Phone, ArrowLeft } from 'lucide-react';
import EnergyMeters from '../widgets/EnergyMeters';
import VoltageTrendCharts from '../widgets/VoltageTrendCharts';
import TemperatureAnalytics from '../widgets/TemperatureAnalytics';

export default function EnergyManagementView({ userId = null, onBack = null }) {
  const [mgmtData, setMgmtData] = useState(null);
  const [loading, setLoading] = useState(true);
  const isMobile = window.innerWidth < 768;

  useEffect(() => {
    fetchData();
  }, [userId]);

  const fetchData = async () => {
    try {
      const url = userId 
        ? `http://127.0.0.1:8000/api/energy/management/?user_id=${userId}`
        : 'http://127.0.0.1:8000/api/energy/management/';
      const resp = await axios.get(url);
      setMgmtData(resp.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading || !mgmtData) {
    return <div style={{padding: 40, textAlign: 'center'}}>Syncing AI Energy Cluster...</div>;
  }

  const { current, vln_trend, vll_trend, periods, daily_chart, ret_temp_trend, duct_temp_trend, user_meta } = mgmtData;

  const summaryPeriods = [
    { label: 'Today', key: 'today', color: '#3b82f6' },
    { label: 'Week', key: 'week', color: '#10b981' },
    { label: 'Month', key: 'month', color: '#8b5cf6' },
    { label: 'Year', key: 'year', color: '#f59e0b' },
  ];

  return (
    <div style={{padding: isMobile ? '16px' : '24px', display: 'flex', flexDirection: 'column', gap: '32px', height: '100%', overflowY: 'auto'}}>
      {/* Dynamic Header Section */}
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16}}>
        <div>
           {onBack && (
             <button onClick={onBack} style={{background: 'none', border: 'none', color: 'var(--accent-blue)', display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer', fontSize: 13, fontWeight: 700, marginBottom: 12, padding: 0}}>
                <ArrowLeft size={16} /> Back to Dashboard
             </button>
           )}
           <h2 style={{fontSize: 22, fontWeight: 900}}>{user_meta ? `Resident Activity: ${user_meta.username}` : 'Energy & Environmental Center'}</h2>
           <p style={{fontSize: 12, color: 'var(--text-secondary)', marginTop: 4}}>
             {user_meta ? `System ID: ${user_meta.system_id}` : 'High-Fidelity IoT Command Dashboard'}
           </p>
        </div>
        
        {user_meta ? (
          <div style={{display: 'flex', gap: 24, backgroundColor: 'rgba(255,255,255,0.03)', padding: '12px 20px', borderRadius: 12, border: '1px solid var(--border-color)'}}>
             <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
                <MapPin size={16} color="var(--accent-blue)" />
                <div>
                   <div style={{fontSize: 10, fontWeight: 700, opacity: 0.6}}>LOCATION</div>
                   <div style={{fontSize: 13, fontWeight: 800}}>{user_meta.location}</div>
                </div>
             </div>
             <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
                <Phone size={16} color="var(--accent-green)" />
                <div>
                   <div style={{fontSize: 10, fontWeight: 700, opacity: 0.6}}>CONTACT</div>
                   <div style={{fontSize: 13, fontWeight: 800}}>{user_meta.phone}</div>
                </div>
             </div>
          </div>
        ) : (
          <div style={{textAlign: 'right'}}>
            <div style={{fontSize: 12, backgroundColor: 'rgba(37, 99, 235, 0.1)', color: 'var(--accent-blue)', padding: '6px 16px', borderRadius: 20, fontWeight: 700}}>
              Tariff Architecture: ₹ 8.50/kWh
            </div>
          </div>
        )}
      </div>

      {/* Financial Summary: Sleek Small v-Cards */}
      <div style={{display: 'grid', gridTemplateColumns: isMobile ? '1fr 1fr' : 'repeat(4, 1fr)', gap: '16px'}}>
         {summaryPeriods.map((p) => (
            <div key={p.key} className="card" style={{padding: '16px', borderLeft: `4px solid ${p.color}`, display: 'flex', flexDirection: 'column', gap: 4}}>
               <div style={{fontSize: 10, fontWeight: 800, color: 'var(--text-secondary)', letterSpacing: '0.05em'}}>{p.label.toUpperCase()}</div>
               <div style={{fontSize: 18, fontWeight: 900}}>{periods[p.key].units.toLocaleString()} <span style={{fontSize: 11, fontWeight: 400}}>kWh</span></div>
               <div style={{fontSize: 15, fontWeight: 700, color: 'var(--accent-green)'}}>₹ {periods[p.key].cost.toLocaleString()}</div>
            </div>
         ))}
      </div>

      {/* Power Load Dynamics: Refined Layout */}
      <section style={{display: 'flex', flexDirection: 'column', gap: 24}}>
         <h3 style={{fontSize: 16, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8}}>
            <Zap size={18} color="var(--accent-blue)" /> Power Load Dynamics
         </h3>
         
         {/* Row 1: Gauges */}
         <div style={{display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)', gap: '20px'}}>
            <EnergyMeters vln={current.vln} vll={current.vll} pf={current.pf} />
         </div>

         {/* Row 2: Large Trends (Side-by-Side) */}
         <div style={{display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '24px'}}>
            <VoltageTrendCharts vlnTrend={vln_trend} vllTrend={vll_trend} />
         </div>
      </section>

      {/* Structured Grid: Environmental Section */}
      <section style={{display: 'flex', flexDirection: 'column', gap: 20}}>
         <h3 style={{fontSize: 16, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8}}>
            <Thermometer size={18} color="#ef4444" /> Thermal Tracking
         </h3>
         <TemperatureAnalytics 
            retTemp={current.ret_temp} 
            ductTemp={current.duct_temp} 
            retTrend={ret_temp_trend} 
            ductTrend={duct_temp_trend} 
         />
      </section>

      {/* Performance Footer */}
      <div style={{display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 2fr', gap: '24px'}}>
         <div className="card" style={{padding: '32px', display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
            <div style={{fontSize: 13, fontWeight: 700, color: 'var(--text-secondary)'}}>System Load Factor</div>
            <div style={{fontSize: 36, fontWeight: 900, marginTop: 12, color: 'var(--accent-blue)'}}>{current.kw.toFixed(3)} <span style={{fontSize: 16, fontWeight: 400, color: 'var(--text-primary)'}}>kw</span></div>
            <div style={{fontSize: 11, color: 'var(--accent-green)', fontWeight: 700, marginTop: 8}}>↑ 0.8% efficiency gain since shift</div>
         </div>
         <div className="card" style={{padding: '32px'}}>
            <h3 style={{fontSize: 14, fontWeight: 700, marginBottom: 24}}>7-Day Cumulative Trends</h3>
            <div style={{height: 180, width: '100%'}}>
               <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={daily_chart}>
                     <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
                     <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fontSize: 11, fontWeight: 600}} />
                     <YAxis axisLine={false} tickLine={false} tick={{fontSize: 11}} />
                     <Tooltip 
                        contentStyle={{backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-color)', borderRadius: 12}}
                        cursor={{fill: 'rgba(255,255,255,0.05)'}}
                     />
                     <Bar dataKey="units" fill="var(--accent-blue)" radius={[6, 6, 0, 0]} />
                  </BarChart>
               </ResponsiveContainer>
            </div>
         </div>
      </div>
    </div>
  );
}
