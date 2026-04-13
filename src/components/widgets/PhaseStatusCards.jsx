import React from 'react';
import { Zap, Activity, Info } from 'lucide-react';

export default function PhaseStatusCards({ r = 0, y = 0, b = 0 }) {
  const isMobile = window.innerWidth < 768;
  const isThreePhase = (r > 0 && y > 0 && b > 0);
  const totalKw = (parseFloat(r) + parseFloat(y) + parseFloat(b)).toFixed(2);

  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: 16, width: '100%', marginBottom: 12}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
         <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
            <Zap size={18} color="var(--accent-blue)" />
            <h4 style={{fontSize: 14, fontWeight: 700}}>Live Power Distribution</h4>
         </div>
         <div style={{
            padding: '4px 12px', borderRadius: 20, fontSize: 11, fontWeight: 700,
            backgroundColor: isThreePhase ? 'rgba(16, 185, 129, 0.1)' : 'rgba(245, 158, 11, 0.1)',
            color: isThreePhase ? 'var(--accent-green)' : 'var(--accent-yellow)',
            border: `1px solid ${isThreePhase ? 'var(--accent-green)' : 'var(--accent-yellow)'}44`
         }}>
           {isThreePhase ? '3-PHASE BALANCED' : '1-PHASE ACTIVE'}
         </div>
      </div>

      <div style={{display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(4, 1fr)', gap: '16px'}}>
        {/* Total Consumption Card */}
        <div className="card" style={{padding: '24px', backgroundColor: 'rgba(37, 99, 235, 0.05)', border: '1px solid var(--accent-blue)', display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
           <div style={{display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8}}>
              <Activity size={14} color="var(--accent-blue)" />
              <div style={{fontSize: 10, fontWeight: 800, color: 'var(--accent-blue)', letterSpacing: '0.05em'}}>SYSTEM LOAD</div>
           </div>
           <div style={{fontSize: 28, fontWeight: 900}}>{totalKw} <span style={{fontSize: 14, fontWeight: 400}}>kW</span></div>
           <div style={{fontSize: 10, color: 'var(--text-secondary)', marginTop: 4, fontWeight: 600}}>Cumulative Analytics</div>
        </div>

        {[
          { label: 'R-PHASE', val: r, color: '#ef4444' },
          { label: 'Y-PHASE', val: y, color: '#f59e0b' },
          { label: 'B-PHASE', val: b, color: '#3b82f6' }
        ].map((p, idx) => (
          <div key={idx} className="card" style={{padding: '20px', borderLeft: `4px solid ${p.color}`, display: 'flex', flexDirection: 'column', gap: 6}}>
             <div style={{fontSize: 10, fontWeight: 800, color: 'var(--text-secondary)', letterSpacing: '0.05em'}}>{p.label}</div>
             <div style={{fontSize: 22, fontWeight: 900}}>{p.val} <span style={{fontSize: 12, fontWeight: 400, opacity: 0.7}}>kW</span></div>
             <div style={{marginTop: 4, height: 4, backgroundColor: 'rgba(0,0,0,0.05)', borderRadius: 2}}>
                <div style={{height: '100%', width: `${Math.min((p.val/10)*100, 100)}%`, backgroundColor: p.color, borderRadius: 2}}></div>
             </div>
          </div>
        ))}
      </div>
      
      <div style={{fontSize: 12, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 6, opacity: 0.8}}>
         <Info size={14} /> Real-time measurements validated by neighborhood IoT nodes.
      </div>
    </div>
  );
}
