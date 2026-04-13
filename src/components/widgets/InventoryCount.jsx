import React from 'react';

export default function InventoryCount({ inventory }) {
  return (
    <div className="card">
      <div className="card-header">Inventory Count</div>
      <div style={{display: 'flex', flexDirection: 'column', gap: 12, marginTop: 20}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, fontWeight: 500}}>
          <div style={{width: 12, height: 12, borderRadius: '50%', backgroundColor: '#facc15'}}></div>
          Light - {inventory.light}
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, fontWeight: 500}}>
          <div style={{width: 12, height: 12, borderRadius: '50%', backgroundColor: '#22c55e'}}></div>
          CCMS - {inventory.ccms}
        </div>
      </div>
    </div>
  );
}
