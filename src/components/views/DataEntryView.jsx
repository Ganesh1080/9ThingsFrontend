import React from 'react';

export default function DataEntryView() {
  return (
    <div style={{ padding: 24, height: '100%', overflowY: 'auto', display: 'flex', gap: 24, flexDirection: 'column' }}>
      <div className="card">
        <div className="card-header">Data Entry</div>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)', margin: 0, marginBottom: 20 }}>
          Manual entry for readings, maintenance notes, or asset updates. Wire fields to your API when ready.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 480 }}>
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 6 }}>Asset / Node ID</label>
            <input
              type="text"
              placeholder="e.g. L-AAGAMI-1001"
              style={{ width: '100%', padding: '10px', borderRadius: 8, border: '1px solid var(--border-color)' }}
            />
          </div>
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 6 }}>Notes</label>
            <textarea
              rows={4}
              placeholder="Enter details…"
              style={{ width: '100%', padding: '10px', borderRadius: 8, border: '1px solid var(--border-color)', resize: 'vertical' }}
            />
          </div>
          <button
            type="button"
            style={{
              alignSelf: 'flex-start',
              padding: '10px 20px',
              backgroundColor: 'var(--accent-green)',
              color: 'white',
              border: 'none',
              borderRadius: 6,
              cursor: 'pointer',
              fontWeight: 600,
              fontSize: 14,
            }}
          >
            Save (placeholder)
          </button>
        </div>
      </div>
    </div>
  );
}
