import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Ticket, CheckCircle2 } from 'lucide-react';

export default function UserTicketsView() {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  const showToast = (msg, type='success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const fetchIssues = () => {
    setLoading(true);
    axios.get('http://127.0.0.1:8000/api/issues/me/')
      .then(res => {
        setIssues(res.data);
      })
      .catch(err => {
        console.error(err);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const handleFixIssue = async (id) => {
    try {
      await axios.patch(`http://127.0.0.1:8000/api/issues/${id}/`, { status: 'Completed' });
      fetchIssues(); // Refresh list automatically
      showToast("Awesome! The issue has been marked correctly.", "success");
    } catch (e) {
      console.error(e.response ? e.response.data : e);
      showToast("Failed to update status on the server.", "error");
    }
  };

  useEffect(() => {
    fetchIssues();
  }, []);

  return (
    <div style={{padding: '24px'}}>
      <h2 style={{fontSize: 20, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24}}>
        <Ticket size={24} color="var(--accent-blue)" /> My Reported Issues
      </h2>

      <div className="card" style={{padding: 0, overflow: 'hidden'}}>
        {loading && issues.length === 0 ? (
          <div style={{padding: 40, textAlign: 'center', color: 'var(--text-secondary)'}}>Loading your tickets...</div>
        ) : (
          <div className="table-container">
            <table style={{width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: 14}}>
              <thead style={{backgroundColor: 'var(--data-row-alt)', color: 'var(--text-secondary)'}}>
                <tr>
                  <th style={{padding: '16px', fontWeight: 600}}>Reported On</th>
                  <th style={{padding: '16px', fontWeight: 600}}>Node Area</th>
                  <th style={{padding: '16px', fontWeight: 600}}>Description</th>
                  <th style={{padding: '16px', fontWeight: 600}}>Status</th>
                  <th style={{padding: '16px', fontWeight: 600, textAlign: 'right'}}>Action</th>
                </tr>
              </thead>
              <tbody>
                {issues.length === 0 ? (
                  <tr>
                     <td colSpan="5" style={{padding: 30, textAlign: 'center', color: 'var(--text-secondary)'}}>
                       You have not reported any issues yet.
                     </td>
                  </tr>
                ) : (
                  issues.map(issue => (
                    <tr key={issue.id} style={{borderBottom: '1px solid var(--border-color)'}}>
                      <td style={{padding: '16px', color: 'var(--text-secondary)'}}>
                        {new Date(issue.created_at).toLocaleDateString()}
                      </td>
                      <td style={{padding: '16px', fontWeight: 500}}>
                        {issue.node_id || <span style={{opacity: 0.5}}>Unspecified</span>}
                      </td>
                      <td style={{padding: '16px', maxWidth: '300px'}}>
                        {issue.description}
                      </td>
                      <td style={{padding: '16px'}}>
                        <span style={{
                          padding: '4px 8px', borderRadius: '4px', fontSize: 12, fontWeight: 600,
                          backgroundColor: issue.status === 'Pending' ? 'rgba(245, 158, 11, 0.1)' : 'rgba(59, 130, 246, 0.1)',
                          color: issue.status === 'Pending' ? 'var(--accent-yellow)' : 'var(--accent-blue)'
                        }}>
                          {issue.status}
                        </span>
                      </td>
                      <td style={{padding: '16px', textAlign: 'right'}}>
                        {issue.status === 'Pending' ? (
                          <button 
                            onClick={() => handleFixIssue(issue.id)}
                            style={{
                              padding: '6px 12px', border: '1px solid var(--accent-green)', color: 'var(--accent-green)',
                              backgroundColor: 'transparent', borderRadius: 4, cursor: 'pointer', fontWeight: 600,
                              display: 'inline-flex', alignItems: 'center', gap: 6, transition: '0.2s'
                            }}
                          >
                            <CheckCircle2 size={16} /> Mark Fixed
                          </button>
                        ) : (
                          <span style={{color: 'var(--text-secondary)', fontSize: 12, fontStyle: 'italic'}}>Resolved</span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {toast && (
        <div style={{
          position: 'fixed', bottom: 30, right: 30, zIndex: 9999,
          backgroundColor: toast.type === 'error' ? '#ef4444' : '#10b981', color: '#fff',
          padding: '12px 24px', borderRadius: '8px', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.3)',
          fontWeight: 600, fontSize: 14, animation: 'fadeIn 0.3s ease-out'
        }}>
          {toast.msg}
        </div>
      )}

    </div>
  )
}
