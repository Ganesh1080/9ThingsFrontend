import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { User, Phone, MapPin, Shield, Check, AlertCircle, Save } from 'lucide-react';

export default function SettingsView({ user, onUpdateProfile, theme, toggleTheme }) {
  
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    username: user?.username || '',
    phone_number: user?.profile?.phone_number || '',
    location: user?.profile?.location || ''
  });
  const [saveSuccess, setSaveSuccess] = useState('');
  const [saveError, setSaveError] = useState('');

  useEffect(() => {
    setEditForm({
      username: user?.username || '',
      phone_number: user?.profile?.phone_number || '',
      location: user?.profile?.location || ''
    });
  }, [user]);

  const handleSave = async () => {
    try {
      setSaveError('');
      setSaveSuccess('');
      const res = await axios.patch('http://127.0.0.1:8000/api/user/profile/update/', editForm);
      // Wait for 1s to feel natural, though it is usually fast
      if (onUpdateProfile && res.data) {
        onUpdateProfile(res.data.profile || res.data); // Support whether backend returns nested profile or flat
      }
      setIsEditing(false);
      setSaveSuccess('Profile updated successfully!');
      setTimeout(() => setSaveSuccess(''), 3000);
    } catch (err) {
      console.error(err);
      setSaveError('Failed to save profile changes.');
    }
  };

  return (
    <>
    <style>
      {`
        .settings-grid {
          display: grid;
          grid-template-columns: minmax(300px, 1fr) 1fr;
          gap: 40px;
        }
        .inner-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }
        @media (max-width: 768px) {
          .settings-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }
          .inner-grid {
            grid-template-columns: 1fr;
            gap: 12px;
          }
        }
      `}
    </style>
    <div style={{padding: 24, height: '100%', overflowY: 'auto', display: 'flex', gap: 24, flexDirection: 'column'}}>
      
      <div className="card">
        <div className="card-header" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
           <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
             <User size={18} /> User Profile Information
           </div>
         </div>
        
        {saveError && <div style={{padding: '12px', marginBottom: '16px', backgroundColor: '#fee2e2', color: '#991b1b', borderRadius: '8px', fontSize: '13px', textAlign: 'center', border: '1px solid #fecaca'}}>{saveError}</div>}
        {saveSuccess && <div style={{padding: '12px', marginBottom: '16px', backgroundColor: '#dcfce7', color: '#166534', borderRadius: '8px', fontSize: '13px', textAlign: 'center', border: '1px solid #bbf7d0'}}>{saveSuccess}</div>}

        <div className="settings-grid">
           <div style={{display: 'flex', flexDirection: 'column', gap: 20}}>
              <div>
                <label style={{fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 8}}>User System ID (Non-Editable)</label>
                <div style={{
                  padding: '12px', borderRadius: 8, backgroundColor: 'var(--bg-color)', 
                  border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', gap: 10,
                  color: 'var(--text-secondary)', cursor: 'not-allowed'
                }}>
                  <Shield size={16} />
                  <span style={{fontWeight: 700, letterSpacing: 1}}>{user?.profile?.system_id || 'Generating...'}</span>
                  <span style={{fontSize: 10, marginLeft: 'auto', backgroundColor: 'var(--border-color)', padding: '2px 6px', borderRadius: 4}}>STRICT AUTH</span>
                </div>
              </div>

              <div className="inner-grid">
                <div>
                  <label style={{fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 8}}>Username</label>
                  <input type="text" value={editForm.username} onChange={e => setEditForm({...editForm, username: e.target.value})} style={{width: '100%', padding: '10px', borderRadius: 8, border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-color)', color: 'var(--text-primary)'}} />
                </div>
                <div>
                  <label style={{fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 8}}>Email Address</label>
                  <input type="email" value={user?.email || ''} disabled style={{width: '100%', padding: '10px', borderRadius: 8, border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-color)', cursor: 'not-allowed'}} />
                </div>
              </div>
              
              <div className="inner-grid">
                <div>
                  <label style={{fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 8}}>Phone Number</label>
                  <input type="text" value={editForm.phone_number} onChange={e => setEditForm({...editForm, phone_number: e.target.value})} placeholder="Enter phone number" style={{width: '100%', padding: '10px', borderRadius: 8, border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-color)', color: 'var(--text-primary)'}} />
                </div>
                <div>
                  <label style={{fontSize: 13, fontWeight: 600, display: 'block', marginBottom: 8}}>Location / Ward</label>
                  <input type="text" value={editForm.location} onChange={e => setEditForm({...editForm, location: e.target.value})} placeholder="Enter location" style={{width: '100%', padding: '10px', borderRadius: 8, border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-color)', color: 'var(--text-primary)'}} />
                </div>
              </div>

                  <div style={{display: 'flex', justifyContent: 'flex-end', marginTop: '10px'}}>
                    <button onClick={handleSave} style={{padding: '10px 20px', borderRadius: '8px', border: 'none', backgroundColor: 'var(--accent-blue)', color: 'white', cursor: 'pointer', fontSize: 13, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8}}>
                      <Save size={16} /> Save Profile Changes
                    </button>
                  </div>
           </div>

           <div style={{backgroundColor: 'var(--bg-color)', padding: 24, borderRadius: 12, border: '1px solid var(--border-color)'}}>
              <h4 style={{fontSize: 14, fontWeight: 700, marginBottom: 16}}>System Settings</h4>
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20}}>
                <span style={{fontSize: 13, fontWeight: 500}}>Visual Theme ({theme.toUpperCase()})</span>
                <button 
                  onClick={toggleTheme}
                  style={{
                    padding: '8px 16px', borderRadius: 20, cursor: 'pointer', border: '1px solid var(--border-color)',
                    backgroundColor: 'var(--card-bg)', color: 'var(--text-primary)',
                    fontWeight: 600, fontSize: 12
                  }}
                >
                  Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
                </button>
              </div>
              <div style={{paddingTop: 16, borderTop: '1px solid var(--border-color)'}}>
                 <p style={{fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5}}>
                    Your Unique ID is assigned by the system administrator and cannot be changed. This ID is used to track all your service requests and reports.
                 </p>
              </div>
           </div>
        </div>
      </div>

    </div>
    </>
  );
}
