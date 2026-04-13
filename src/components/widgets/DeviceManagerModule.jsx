import React, { useState } from 'react';
import { Bluetooth, Settings, Lock, Power, RefreshCw, X, ShieldAlert, Cpu, Edit3, Sun, Clock, Moon } from 'lucide-react';

export default function DeviceManagerModule() {
  const [viewState, setViewState] = useState('list'); // 'list', 'passkey', 'forgot', 'settings'
  const [selectedDevice, setSelectedDevice] = useState(null);
  const [passkey, setPasskey] = useState('');
  const [passkeyError, setPasskeyError] = useState('');
  
  // Settings State
  const [deviceName, setDeviceName] = useState('NA00032');
  const [devicePassword, setDevicePassword] = useState('1234');
  const [manual24On, setManual24On] = useState(false);
  const [manual24Off, setManual24Off] = useState(false);
  const [autoSchedule, setAutoSchedule] = useState(true);
  const [cycles, setCycles] = useState(1);
  const [switchMode, setSwitchMode] = useState('Astro Sensor mode');
  const [dimmingEnabled, setDimmingEnabled] = useState(true);
  const [dimmingValue, setDimmingValue] = useState(50);
  
  const handleConnectClick = (dev) => {
    setSelectedDevice(dev);
    setViewState('passkey');
    setPasskey('');
    setPasskeyError('');
  };

  const handlePasskeySubmit = () => {
    if (passkey === devicePassword) {
      setViewState('settings');
      setPasskeyError('');
    } else {
      setPasskeyError('Incorrect Passkey. Default is 1234.');
    }
  };

  const renderList = () => (
    <div className="device-manager-inner">
      <div className="dm-header">
        <h3 style={{ margin: 0, fontSize: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
          <Bluetooth size={18} /> Available Nature Switch-BT devices
        </h3>
        <RefreshCw size={16} className="spin-hover" style={{ cursor: 'pointer' }} />
      </div>
      <div className="dm-body" style={{ padding: '16px' }}>
        <div className="device-card">
          <div className="device-info">
            <strong>{deviceName}</strong>
            <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>AC:23:3F:9B:CA:95</span>
            <span style={{ fontSize: 11, color: 'var(--accent-green)', fontWeight: 600 }}>Connectable</span>
          </div>
          <button className="connect-btn" onClick={() => handleConnectClick({ name: deviceName, mac: 'AC:23:3F:9B:CA:95' })}>
            CONNECT
          </button>
        </div>
      </div>
    </div>
  );

  const renderPasskey = () => (
    <div className="device-manager-inner">
      <div className="dm-header">
        <h3 style={{ margin: 0, fontSize: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
          <Lock size={18} /> Device Connecting: {selectedDevice?.name}
        </h3>
        <button className="close-btn" onClick={() => setViewState('list')}><X size={18} /></button>
      </div>
      <div className="dm-body" style={{ padding: '32px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ backgroundColor: 'var(--bg-color)', padding: '24px', borderRadius: '12px', width: '100%', maxWidth: '300px', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-md)' }}>
          <label style={{ fontSize: 13, fontWeight: 700, display: 'block', marginBottom: 12 }}>Device Passkey</label>
          <input 
            type="password" 
            placeholder="Passkey (default 1234)" 
            value={passkey} 
            onChange={e => setPasskey(e.target.value)} 
            style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)', backgroundColor: 'var(--card-bg)', color: 'var(--text-primary)', marginBottom: 8 }}
            maxLength={4}
          />
          {passkeyError && <p style={{ fontSize: 12, color: 'var(--accent-red)', margin: '0 0 12px 0' }}>{passkeyError}</p>}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 16 }}>
            <span style={{ fontSize: 12, color: 'var(--text-secondary)', cursor: 'pointer', textDecoration: 'underline' }} onClick={() => setViewState('forgot')}>
              Forgot Passkey?
            </span>
            <div style={{ display: 'flex', gap: 8 }}>
              <button style={{ padding: '8px 16px', borderRadius: '6px', border: 'none', backgroundColor: 'transparent', color: 'var(--text-secondary)', fontWeight: 600, cursor: 'pointer' }} onClick={() => setViewState('list')}>
                CANCEL
              </button>
              <button style={{ padding: '8px 16px', borderRadius: '6px', border: 'none', backgroundColor: 'var(--accent-green)', color: 'white', fontWeight: 600, cursor: 'pointer' }} onClick={handlePasskeySubmit}>
                CONNECT
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderForgot = () => (
    <div className="device-manager-inner">
      <div className="dm-header" style={{ backgroundColor: 'var(--accent-yellow)', color: '#000' }}>
        <h3 style={{ margin: 0, fontSize: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
          <ShieldAlert size={18} /> Recover Device Passkey
        </h3>
        <button className="close-btn" style={{ color: '#000' }} onClick={() => setViewState('passkey')}><X size={18} /></button>
      </div>
      <div className="dm-body" style={{ padding: '24px' }}>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 20 }}>
          If you have forgotten your customized 4-digit device password, you will need to physically reset the Node locally.
        </p>
        <ul style={{ fontSize: 13, color: 'var(--text-primary)', paddingLeft: 16, marginBottom: 24, lineHeight: 1.8 }}>
          <li>Locate the <strong>Nature Switch-BT</strong> device box on the pole.</li>
          <li>Press and hold the orange "RESET" button for 10 seconds.</li>
          <li>The blue LED will flash rapidly, indicating a reset to default settings.</li>
          <li>Reconnect using the default passkey: <strong>1234</strong></li>
        </ul>
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button style={{ padding: '8px 16px', borderRadius: '6px', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-color)', color: 'var(--text-primary)', fontWeight: 600, cursor: 'pointer' }} onClick={() => setViewState('passkey')}>
            Back to Login
          </button>
        </div>
      </div>
    </div>
  );

  const renderSettings = () => (
    <div className="device-manager-inner">
      <div className="dm-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
         <h3 style={{ margin: 0, fontSize: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Settings size={18} /> {deviceName} Settings
         </h3>
         <button className="close-btn" onClick={() => setViewState('list')} title="Disconnect">
            <Power size={18} />
         </button>
      </div>
      <div className="dm-body settings-body" style={{ padding: '16px', overflowY: 'auto' }}>
        
        {/* Device Profile Section */}
        <div className="settings-section">
          <h4 className="sec-title"><Cpu size={14}/> Device Info</h4>
          <div className="setting-row" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 12 }}>
             <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
                <span className="lbl">Device Name</span>
                <div style={{ display: 'flex', gap: 8, flex: 1, minWidth: '150px', justifyContent: 'flex-end' }}>
                   <input type="text" value={deviceName} onChange={e => setDeviceName(e.target.value)} className="sm-input" style={{ width: '100%', maxWidth: '140px' }} />
                   <button className="sm-btn bg-teal">EDIT</button>
                </div>
             </div>
             <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
                <span className="lbl">Device Password</span>
                <div style={{ display: 'flex', gap: 8, flex: 1, minWidth: '150px', justifyContent: 'flex-end' }}>
                   <input type="password" value={devicePassword} onChange={e => setDevicePassword(e.target.value)} className="sm-input" style={{ width: '100%', maxWidth: '140px' }} />
                   <button className="sm-btn bg-teal">SAVE</button>
                </div>
             </div>

          </div>
        </div>

        {/* Operating Modes */}
        <div className="settings-section">
          <h4 className="sec-title"><Power size={14}/> Operation Modes</h4>
          
          <div className="setting-row">
            <div>
              <span className="lbl">Manual Override</span>
              <p className="sub-lbl">Bypasses automatic schedules</p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <label style={{ fontSize: 12, display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer' }}>
                <input type="checkbox" checked={manual24On} onChange={e => {setManual24On(e.target.checked); setManual24Off(false);}} /> 24 hours ON
              </label>
              <label style={{ fontSize: 12, display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer' }}>
                <input type="checkbox" checked={manual24Off} onChange={e => {setManual24Off(e.target.checked); setManual24On(false);}} /> 24 hours OFF
              </label>
            </div>
          </div>

          <div className="setting-row">
            <span className="lbl">Automatic schedule</span>
            <label className="switch">
              <input type="checkbox" checked={autoSchedule} onChange={e => setAutoSchedule(e.target.checked)} />
              <span className="slider round"></span>
            </label>
          </div>
        </div>

        {/* Automatic Schedule Configuration */}
        {autoSchedule && (
          <div className="settings-section" style={{ backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
            <div className="setting-row" style={{ borderBottom: 'none', paddingBottom: 0 }}>
              <span className="lbl">No of Switching Cycles</span>
              <div style={{ display: 'flex', gap: 12 }}>
                <label style={{ fontSize: 13, display: 'flex', alignItems: 'center', gap: 4 }}><input type="radio" name="cycle" checked={cycles === 1} onChange={() => setCycles(1)}/> 1</label>
                <label style={{ fontSize: 13, display: 'flex', alignItems: 'center', gap: 4 }}><input type="radio" name="cycle" checked={cycles === 2} onChange={() => setCycles(2)}/> 2</label>
              </div>
            </div>

            <div className="setting-row" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
              <span className="lbl" style={{ marginBottom: 12 }}>First Switching Cycle</span>
              
              <div style={{ marginBottom: 12 }}>
                 <label className="sub-lbl" style={{ display: 'block', marginBottom: 4 }}>Switching ON mode</label>
                 <select value={switchMode} onChange={e => setSwitchMode(e.target.value)} className="full-select">
                    <option>Pure Sensor Mode</option>
                    <option>Astro Timer mode</option>
                    <option>Pure Timer mode</option>
                 </select>
              </div>

              {switchMode === 'Pure Timer mode' && (
                <div style={{ marginBottom: 12 }}>
                  <label className="sub-lbl" style={{ display: 'block', marginBottom: 4 }}>Time</label>
                  <input type="time" defaultValue="18:00" className="full-select" />
                </div>
              )}
              {switchMode === 'Astro Timer mode' && (
                <div style={{ marginBottom: 12, padding: '12px', backgroundColor: 'var(--card-bg)', borderRadius: '6px' }}>
                  <p className="sub-lbl" style={{ margin: '0 0 8px 0' }}>Follows local Sunrise/Sunset</p>
                  <label className="sub-lbl" style={{ display: 'block', marginBottom: 4 }}>Offset in Minutes</label>
                  <input type="number" defaultValue="10" className="full-select" />
                </div>
              )}

              <div style={{ marginBottom: 12 }}>
                 <label className="sub-lbl" style={{ display: 'block', marginBottom: 4 }}>Switching OFF mode</label>
                 <select className="full-select">
                    <option>Pure Sensor Mode</option>
                    <option>Astro Timer mode</option>
                    <option>Pure Timer mode</option>
                 </select>
              </div>
            </div>

            {/* Dimming */}
            <div className="setting-row" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
               <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center', marginBottom: dimmingEnabled ? 12 : 0 }}>
                  <span className="lbl" style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Sun size={14} /> Dimming Option</span>
                  <label className="switch">
                    <input type="checkbox" checked={dimmingEnabled} onChange={e => setDimmingEnabled(e.target.checked)} />
                    <span className="slider round"></span>
                  </label>
               </div>
               
               {dimmingEnabled && (
                  <div style={{ padding: '12px', backgroundColor: 'var(--card-bg)', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                     <div style={{ display: 'flex', gap: 12, marginBottom: 16, flexWrap: 'wrap' }}>
                        <div style={{ flex: '1 1 120px' }}>
                           <label className="sub-lbl">Starts at</label>
                           <input type="time" defaultValue="22:30" className="sm-input" style={{ width: '100%' }} />
                        </div>
                        <div style={{ flex: '1 1 120px' }}>
                           <label className="sub-lbl">Ends at</label>
                           <input type="time" defaultValue="04:30" className="sm-input" style={{ width: '100%' }} />
                        </div>
                     </div>

                     <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                       <span className="lbl">Glowing %</span>
                       <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--accent-blue)' }}>{dimmingValue}%</span>
                     </div>
                     <input type="range" min="1" max="100" value={dimmingValue} onChange={e => setDimmingValue(e.target.value)} style={{ width: '100%' }} />
                  </div>
               )}
            </div>
            
            <div style={{ padding: '16px', display: 'flex', justifyContent: 'center' }}>
               <button className="connect-btn" style={{ padding: '10px 32px' }} onClick={() => setViewState('list')}>
                  APPLY SETTING
               </button>
            </div>

          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="device-manager-widget card" style={{ padding: 0, overflow: 'hidden', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <style>{`
        .device-manager-inner {
          display: flex;
          flex-direction: column;
          height: 100%;
        }
        .dm-header {
          background-color: var(--accent-green); /* The teal color from images */
          color: white;
          padding: 16px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .device-card {
          border: 1px solid var(--border-color);
          border-radius: 8px;
          padding: 16px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          background-color: var(--bg-color);
          transition: 0.2s;
        }
        .device-card:hover { border-color: var(--accent-green); box-shadow: 0 4px 12px rgba(16, 185, 129, 0.1); }
        .device-info { display: flex; flex-direction: column; gap: 4px; }
        .connect-btn { background-color: var(--accent-green); color: white; border: none; border-radius: 6px; padding: 8px 16px; font-weight: 700; cursor: pointer; transition: 0.2s; font-size: 11px; }
        .connect-btn:hover { background-color: #059669; }
        .bg-teal { background-color: var(--accent-green) !important; color: white !important; }
        .close-btn { background: none; border: none; color: white; cursor: pointer; display: flex; alignItems: center; justifyContent: center; }
        
        .settings-body {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .settings-section {
          display: flex;
          flex-direction: column;
        }
        .sec-title { margin: 0 0 8px 0; font-size: 13px; font-weight: 700; color: var(--text-primary); text-transform: uppercase; letter-spacing: 0.05em; display: flex; align-items: center; gap: 6px; }
        .setting-row { display: flex; justify-content: space-between; align-items: center; padding: 12px 0; border-bottom: 1px solid var(--border-color); }
        .setting-row:last-child { border-bottom: none; }
        .lbl { font-size: 13px; font-weight: 600; color: var(--text-primary); }
        .sub-lbl { font-size: 11px; color: var(--text-secondary); margin: 0; }
        .sm-input { padding: 8px; border-radius: 6px; border: 1px solid var(--border-color); background-color: var(--bg-color); color: var(--text-primary); font-size: 12px; }
        .full-select { width: 100%; padding: 10px; border-radius: 6px; border: 1px solid var(--border-color); background-color: var(--bg-color); color: var(--text-primary); font-size: 13px; outline: none; }
        .sm-btn { padding: 8px 12px; border-radius: 6px; border: none; font-size: 11px; font-weight: 700; cursor: pointer; }

        /* Toggle Switch */
        .switch { position: relative; display: inline-block; width: 36px; height: 20px; }
        .switch input { opacity: 0; width: 0; height: 0; }
        .slider { position: absolute; cursor: pointer; top: 0; left: 0; right: 0; bottom: 0; background-color: #ccc; transition: .4s; }
        .slider:before { position: absolute; content: ""; height: 14px; width: 14px; left: 3px; bottom: 3px; background-color: white; transition: .4s; }
        input:checked + .slider { background-color: var(--accent-green); }
        input:checked + .slider:before { transform: translateX(16px); }
        .slider.round { border-radius: 34px; }
        .slider.round:before { border-radius: 50%; }

        .spin-hover:hover { animation: spin 1s linear infinite; }
        @keyframes spin { 100% { transform: rotate(360deg); } }
      `}</style>
      
      <div style={{ flex: 1, overflow: 'hidden' }}>
        {viewState === 'list' && renderList()}
        {viewState === 'passkey' && renderPasskey()}
        {viewState === 'forgot' && renderForgot()}
        {viewState === 'settings' && renderSettings()}
      </div>
    </div>
  );
}
