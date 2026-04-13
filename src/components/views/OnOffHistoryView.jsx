import React from 'react';

const placeholderRows = [
  { date: '—', onTime: '—', offTime: '—', controller: '—', energy: '—' },
];

export default function OnOffHistoryView() {
  return (
    <div style={{ padding: 24, height: '100%', overflowY: 'auto', display: 'flex', gap: 24, flexDirection: 'column' }}>
      <div className="card">
        <div className="card-header">ON OFF History</div>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)', margin: 0, marginBottom: 16 }}>
          Scheduled and actual controller ON/OFF times and related energy summaries.
        </p>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border-color)' }}>
                <th style={{ padding: '10px 8px', color: 'var(--text-secondary)', fontWeight: 600 }}>Date</th>
                <th style={{ padding: '10px 8px', color: 'var(--text-secondary)', fontWeight: 600 }}>ON time</th>
                <th style={{ padding: '10px 8px', color: 'var(--text-secondary)', fontWeight: 600 }}>OFF time</th>
                <th style={{ padding: '10px 8px', color: 'var(--text-secondary)', fontWeight: 600 }}>Controller</th>
                <th style={{ padding: '10px 8px', color: 'var(--text-secondary)', fontWeight: 600 }}>Energy</th>
              </tr>
            </thead>
            <tbody>
              {placeholderRows.map((row, i) => (
                <tr key={i} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '10px 8px' }}>{row.date}</td>
                  <td style={{ padding: '10px 8px' }}>{row.onTime}</td>
                  <td style={{ padding: '10px 8px' }}>{row.offTime}</td>
                  <td style={{ padding: '10px 8px' }}>{row.controller}</td>
                  <td style={{ padding: '10px 8px', color: 'var(--text-secondary)' }}>{row.energy}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
