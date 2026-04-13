import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { ShieldAlert, RefreshCw, Trash2, CheckCircle } from 'lucide-react';

export default function IssueReportsView() {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [toast, setToast] = useState(null);
  const [deleteModal, setDeleteModal] = useState(null); // stores ID

  const showToast = (msg, type='success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const fetchIssues = () => {
    setLoading(true);
    axios.get('http://127.0.0.1:8000/api/issues/admin/')
      .then(res => {
        setIssues(res.data);
        setError(null);
      })
      .catch(err => {
        console.error(err);
        setError('Failed to load issue reports. Make sure you are an admin.');
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const handleComplete = async (id) => {
    try {
      await axios.patch(`http://127.0.0.1:8000/api/issues/${id}/`, { status: 'Completed' });
      fetchIssues();
      showToast("Issue successfully marked as completed!", "success");
    } catch (e) {
      console.error(e.response ? e.response.data : e);
      showToast("Failed to update status on server.", "error");
    }
  };

  const executeDelete = async () => {
    if (!deleteModal) return;
    try {
      await axios.delete(`http://127.0.0.1:8000/api/issues/${deleteModal}/`);
      fetchIssues();
      setDeleteModal(null);
      showToast("Issue permanently deleted.", "success");
    } catch (e) {
      console.error(e.response ? e.response.data : e);
      setDeleteModal(null);
      showToast("Failed to delete issue on server.", "error");
    }
  };

  useEffect(() => {
    fetchIssues();
  }, []);

  return (
    <div style={{padding: '24px', display: 'flex', flexDirection: 'column', gap: '24px'}}>
      
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <h2 style={{fontSize: 20, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 10, margin: 0}}>
          <ShieldAlert size={24} color="var(--accent-red)" /> Support Tickets
        </h2>
        <button 
          onClick={fetchIssues}
          style={{padding: '8px 16px', borderRadius: 6, border: '1px solid var(--border-color)', backgroundColor: 'var(--card-bg)', cursor: 'pointer', display: 'flex', gap: 6, alignItems: 'center', color: 'var(--text-primary)'}}
        >
          <RefreshCw size={14} className={loading ? 'spinning' : ''} /> Refresh
        </button>
      </div>

      <div className="card" style={{padding: 0, overflow: 'hidden'}}>
        {error ? (
          <div style={{padding: 24, color: 'var(--accent-red)', textAlign: 'center'}}>{error}</div>
        ) : loading && issues.length === 0 ? (
          <div style={{padding: 40, textAlign: 'center', color: 'var(--text-secondary)'}}>Loading user issues...</div>
        ) : (
          <div className="table-container">
            <table style={{width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: 14}}>
              <thead style={{backgroundColor: 'var(--data-row-alt)', color: 'var(--text-secondary)'}}>
                <tr>
                  <th style={{padding: '16px', fontWeight: 600}}>Date</th>
                  <th style={{padding: '16px', fontWeight: 600}}>User Info</th>
                  <th style={{padding: '16px', fontWeight: 600}}>Node ID</th>
                  <th style={{padding: '16px', fontWeight: 600}}>Issue Description</th>
                  <th style={{padding: '16px', fontWeight: 600}}>Status</th>
                  <th style={{padding: '16px', fontWeight: 600, textAlign: 'right'}}>Manage</th>
                </tr>
              </thead>
              <tbody>
                {issues.length === 0 ? (
                  <tr>
                    <td colSpan="6" style={{padding: 30, textAlign: 'center', color: 'var(--text-secondary)'}}>
                      No issues have been reported.
                    </td>
                  </tr>
                ) : (
                  issues.map(issue => (
                    <tr key={issue.id} style={{borderBottom: '1px solid var(--border-color)'}}>
                      <td style={{padding: '16px', color: 'var(--text-secondary)', whiteSpace: 'nowrap'}}>
                        {new Date(issue.created_at).toLocaleString()}
                      </td>
                      <td style={{padding: '16px'}}>
                        <div style={{fontWeight: 600}}>{issue.reported_by_username}</div>
                        <div style={{fontSize: 12, color: 'var(--text-secondary)'}}>{issue.reported_by_phone}</div>
                        <div style={{fontSize: 12, color: 'var(--text-secondary)'}}>{issue.reported_by_location}</div>
                      </td>
                      <td style={{padding: '16px', fontWeight: 500}}>
                        {issue.node_id || <span style={{color: 'var(--text-secondary)', opacity: 0.5}}>Not Specifed</span>}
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
                      <td style={{padding: '16px', textAlign: 'right', whiteSpace: 'nowrap'}}>
                        {issue.status === 'Pending' && (
                          <button 
                            onClick={() => handleComplete(issue.id)}
                            style={{background: 'none', border: 'none', cursor: 'pointer', color: 'var(--accent-green)', padding: 4, marginRight: 8}}
                            title="Mark as Completed"
                          >
                            <CheckCircle size={18} />
                          </button>
                        )}
                        <button 
                          onClick={() => setDeleteModal(issue.id)}
                          style={{background: 'none', border: 'none', cursor: 'pointer', color: 'var(--accent-red)', padding: 4}}
                          title="Permanently Delete"
                        >
                          <Trash2 size={18} />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Custom Toast Notification */}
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

      {/* Custom Delete Confirmation Modal */}
      {deleteModal && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 10000,
          display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
          <div style={{
            backgroundColor: 'var(--card-bg)', width: '400px', padding: '24px', 
            borderRadius: '12px', boxShadow: 'var(--shadow-md)', color: 'var(--text-primary)'
          }}>
            <h3 style={{fontSize: 18, fontWeight: 700, marginBottom: 12}}>Delete Record?</h3>
            <p style={{fontSize: 14, color: 'var(--text-secondary)', marginBottom: 24}}>
              This will permanently delete the selected issue. This action cannot be undone. Are you sure?
            </p>
            <div style={{display: 'flex', justifyContent: 'flex-end', gap: 12}}>
              <button 
                onClick={() => setDeleteModal(null)}
                style={{padding: '8px 16px', borderRadius: 6, border: 'noen', backgroundColor: 'transparent', cursor: 'pointer', fontWeight: 600, color: 'var(--text-secondary)'}}
              >
                Cancel
              </button>
              <button 
                onClick={executeDelete}
                style={{padding: '8px 16px', borderRadius: 6, border: 'none', backgroundColor: '#ef4444', color: '#fff', cursor: 'pointer', fontWeight: 600}}
              >
                Delete Forever
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
