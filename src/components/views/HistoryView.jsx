import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Calendar, Download, Filter } from 'lucide-react';

export default function HistoryView() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const resp = await axios.get('http://127.0.0.1:8000/api/energy/history/');
      setHistory(resp.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 24, height: '100%', overflowY: 'auto', display: 'flex', gap: 24, flexDirection: 'column' }}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
         <div>
            <h2 style={{fontSize: 20, fontWeight: 800}}>Operational History</h2>
            <p style={{fontSize: 12, color: 'var(--text-secondary)', marginTop: 4}}>Log of recent system-wide telemetry events</p>
         </div>
         <div style={{display: 'flex', gap: 12}}>
            <button className="btn-secondary-sm"><Filter size={14} /> Filter Logs</button>
            <button className="btn-secondary-sm" style={{borderColor: 'var(--accent-blue)', color: 'var(--accent-blue)'}}><Download size={14} /> Export CSV</button>
         </div>
      </div>

      <div className="card" style={{padding: 0, overflow: 'hidden'}}>
        <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
           <span style={{fontSize: 14, fontWeight: 700}}>Recent Readings (Last 100)</span>
           <span style={{fontSize: 12, color: 'var(--accent-blue)', fontWeight: 600}}>1-Phase / 3-Phase Auto Sync</span>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ textAlign: 'left', backgroundColor: 'rgba(255,255,255,0.02)', borderBottom: '1px solid var(--border-color)' }}>
                <th style={{ padding: '16px 20px', color: 'var(--text-secondary)', fontWeight: 600 }}>Timestamp</th>
                <th style={{ padding: '16px 20px', color: 'var(--text-secondary)', fontWeight: 600 }}>Total Load (kW)</th>
                <th style={{ padding: '16px 20px', color: 'var(--text-secondary)', fontWeight: 600 }}>Voltage (VLN/VLL)</th>
                <th style={{ padding: '16px 20px', color: 'var(--text-secondary)', fontWeight: 600 }}>Efficiency (PF)</th>
                <th style={{ padding: '16px 20px', color: 'var(--text-secondary)', fontWeight: 600 }}>Status</th>
                <th style={{ padding: '16px 20px', color: 'var(--text-secondary)', fontWeight: 600 }}>Environment</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="6" style={{padding: 40, textAlign: 'center'}}>Syncing historical data cluster...</td></tr>
              ) : history.map((row, i) => (
                <tr key={i} className="table-row-hover" style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '16px 20px', fontWeight: 600 }}>
                     <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
                        <Calendar size={14} opacity={0.5} />
                        {row.time}
                     </div>
                  </td>
                  <td style={{ padding: '16px 20px' }}>
                     <span style={{color: 'var(--accent-blue)', fontWeight: 700}}>{row.total_kw}</span> kW
                  </td>
                  <td style={{ padding: '16px 20px' }}>
                     {row.vln}V / {row.vll}V
                  </td>
                  <td style={{ padding: '16px 20px' }}>
                     <span style={{padding: '4px 8px', borderRadius: 4, backgroundColor: 'rgba(34, 197, 94, 0.1)', color: 'var(--accent-green)', fontWeight: 700}}>
                        {row.pf}
                     </span>
                  </td>
                  <td style={{ padding: '16px 20px' }}>
                     <div style={{display: 'flex', alignItems: 'center', gap: 6}}>
                        <div style={{width: 6, height: 6, borderRadius: '50%', backgroundColor: row.status_color}}></div>
                        <span style={{fontSize: 11, fontWeight: 700, color: row.status_color}}>{row.status.toUpperCase()}</span>
                     </div>
                  </td>
                  <td style={{ padding: '16px 20px', color: 'var(--text-secondary)' }}>
                     {row.ret_temp}°C / {row.duct_temp}°C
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
