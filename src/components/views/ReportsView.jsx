import React from 'react';
import { Download } from 'lucide-react';
import * as XLSX from 'xlsx';
import { PieChart, Pie, Cell, AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export default function ReportsView({ data }) {
  const isMobile = window.innerWidth < 1024;
  // Enhanced data for charts
  const healthData = [
    { name: 'Optimal', value: 75, color: '#10b981' },
    { name: 'Warning', value: 15, color: '#f59e0b' },
    { name: 'Faulty', value: 10, color: '#ef4444' },
  ];

  const trendData = [
    { day: 'Mon', usage: 4100 },
    { day: 'Tue', usage: 4300 },
    { day: 'Wed', usage: 3800 },
    { day: 'Thu', usage: 4600 },
    { day: 'Fri', usage: 4200 },
    { day: 'Sat', usage: 3900 },
    { day: 'Sun', usage: 4103 },
  ];

  const reportRows = [
    { date: 'Today', totalEnergy: '4,103 kWh', status: 'Optimal', lifespanImp: '0.0%', onTime: '18:30 (IST)', offTime: '06:15 (IST)' },
    { date: 'Yesterday', totalEnergy: '4,285 kWh', status: 'Warning', lifespanImp: '-0.1%', onTime: '18:31 (IST)', offTime: '06:14 (IST)' },
    { date: '2 Days Ago', totalEnergy: '4,300 kWh', status: 'Alert Recorded', lifespanImp: '-0.5%', onTime: '18:30 (IST)', offTime: '06:18 (IST)' },
    { date: '3 Days Ago', totalEnergy: '4,100 kWh', status: 'Optimal', lifespanImp: '0.0%', onTime: '18:28 (IST)', offTime: '06:15 (IST)' },
  ];

  const downloadExcel = () => {
    // ... (Excel logic remains the same)
    const dataForExcel = reportRows.map(row => ({
      "Date": row.date,
      "Controller ON Time": row.onTime,
      "Controller OFF Time": row.offTime,
      "Energy Consumption": row.totalEnergy,
      "System Status": row.status,
      "Lifespan Impact": row.lifespanImp
    }));
    const worksheet = XLSX.utils.json_to_sheet(dataForExcel);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "System Reports");
    const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
    const blob = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "9ine_things_report.xlsx");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div style={{padding: isMobile ? 16 : 24, height: '100%', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 24}}>
      
      {/* Visual Analytics Row */}
      <div style={{display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 2fr', gap: 24}}>
        <div className="card" style={{height: 250}}>
          <div className="card-header">System Health Distribution</div>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={healthData} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                {healthData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="card" style={{height: 250}}>
          <div className="card-header">7-Day Energy Usage Trend (kWh)</div>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={trendData}>
              <defs>
                <linearGradient id="colorUsage" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--accent-blue)" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="var(--accent-blue)" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="day" hide />
              <YAxis hide />
              <Tooltip />
              <Area type="monotone" dataKey="usage" stroke="var(--accent-blue)" fillOpacity={1} fill="url(#colorUsage)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card">
        <div className="card-header" style={{marginBottom: 0, display: 'flex', justifyContent: 'space-between', alignItems: isMobile ? 'flex-start' : 'center', flexDirection: isMobile ? 'column' : 'row', gap: 12}}>
          <span>Historical Operations Report</span>
          <button 
            onClick={downloadExcel}
            style={{
              padding: '8px 16px', backgroundColor: '#107c41', color: 'white', 
              border: 'none', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, fontWeight: 600, fontSize: 13
            }}>
            <Download size={16} /> Export to Excel
          </button>
        </div>
        
        <div className="table-container">
          <table style={{width: '100%', borderCollapse: 'collapse', marginTop: 16}}>
          <thead>
            <tr style={{borderBottom: '2px solid var(--border-color)', textAlign: 'left', color: 'var(--text-secondary)', backgroundColor: 'var(--bg-color)'}}>
              <th style={{padding: 12}}>Date</th>
              <th style={{padding: 12}}>ON Time</th>
              <th style={{padding: 12}}>OFF Time</th>
              <th style={{padding: 12}}>Energy Consumption</th>
              <th style={{padding: 12}}>System Status</th>
              <th style={{padding: 12}}>Lifespan Impact</th>
            </tr>
          </thead>
          <tbody>
            {reportRows.map((row, idx) => (
              <tr key={idx} style={{borderBottom: '1px solid var(--border-color)', fontSize: 14, backgroundColor: idx % 2 === 0 ? 'var(--card-bg)' : 'var(--data-row-alt)'}}>
                <td style={{padding: '16px 12px'}}>{row.date}</td>
                <td style={{padding: '16px 12px'}}>{row.onTime}</td>
                <td style={{padding: '16px 12px'}}>{row.offTime}</td>
                <td style={{padding: '16px 12px', fontWeight: 600}}>{row.totalEnergy}</td>
                <td style={{padding: '16px 12px'}}>
                  <span style={{
                    padding: '4px 8px', borderRadius: 4, 
                    backgroundColor: row.status === 'Optimal' ? '#dcfce7' : '#fee2e2',
                    color: row.status === 'Optimal' ? '#166534' : '#991b1b'
                  }}>
                    {row.status}
                  </span>
                </td>
                <td style={{padding: '16px 12px'}}>{row.lifespanImp}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
    </div>
  );
}
