import React, { useState } from 'react';
import NineLogo from './NineLogo';
import { User, Menu, Wifi, Moon, Sun } from 'lucide-react';

export default function TopHeader({ onMenuClick, user, onLogout, theme, toggleTheme }) {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  React.useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  const [showProfile, setShowProfile] = useState(false);

  return (
    <div className="top-header">
      <div className="brand">
        <button 
          className="mobile-menu-btn" 
          onClick={onMenuClick}
          style={{
            display: isMobile ? 'block' : 'none', background: 'none', border: 'none', cursor: 'pointer',
            color: 'var(--text-primary)', padding: 0, marginRight: 8
          }}
        >
          <Menu size={isMobile ? 22 : 24} />
        </button>
        <NineLogo />
        <div style={{display: 'flex', flexDirection: isMobile ? 'column' : 'row', alignItems: isMobile ? 'flex-start' : 'center', gap: isMobile ? 2 : 6, marginLeft: 6}}>
           <div style={{display: 'flex', alignItems: 'center', gap: isMobile ? 4 : 6}}>
             <div style={{display: 'flex', alignItems: 'center', gap: 0}}>
               <span style={{fontSize: isMobile ? 16 : 22, fontWeight: 900, color: '#f97316', lineHeight: 1}}>A</span>
               <Wifi size={isMobile ? 14 : 20} color="var(--text-primary)" />
               <span style={{fontSize: isMobile ? 16 : 22, fontWeight: 900, color: '#f97316', lineHeight: 1}}>Z</span>
             </div>
             <span style={{fontSize: isMobile ? 18 : 24, fontWeight: 900, color: 'var(--accent-green)', letterSpacing: '-0.02em', lineHeight: 1}}>Things</span>
             
             {!isMobile && (
               <div style={{width: '2px', height: '24px', backgroundColor: 'var(--border-color)', margin: '0 6px'}}></div>
             )}
           </div>
           
           <span style={{
             fontSize: isMobile ? 11 : 14, 
             fontWeight: 600, 
             color: 'var(--text-primary)', 
             whiteSpace: 'nowrap',
             lineHeight: 1.2,
             marginTop: isMobile ? 2 : 0
           }}>
             Street Light Monitoring
           </span>
        </div>
      </div>
      <div className="brand" style={{gap: 8}}>
        {!isMobile && user && (
          <div style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-end', marginRight: 8}}>
            <span style={{fontSize: 14, color: 'var(--text-primary)', fontWeight: 600}}>
              Welcome {user.username}
            </span>
            <span style={{fontSize: 12, color: 'var(--text-secondary)'}}>
              {user.profile?.location || 'System Portal'}
            </span>
          </div>
        )}
        
        <div style={{marginRight: 8, display: 'flex', alignItems: 'center'}}>
          <button 
            onClick={toggleTheme}
            style={{
              width: 32, height: 32, borderRadius: '50%', border: 'none',
              backgroundColor: 'transparent', color: 'var(--text-primary)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', transition: '0.2s', padding: 0
            }}
            title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
          >
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
        </div>

        <div style={{position: 'relative'}}>
          <div 
            onClick={() => setShowProfile(!showProfile)}
            style={{
              width: 36, height: 36, borderRadius: '50%', backgroundColor: 'var(--bg-color)', 
              display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-primary)', 
              cursor: 'pointer', border: '1px solid var(--border-color)', transition: '0.2s',
              boxShadow: showProfile ? '0 0 0 2px var(--accent-blue)' : 'none'
            }}>
            <User size={18} />
          </div>

          {showProfile && user && (
            <div style={{
              position: 'absolute', top: '120%', right: 0, width: 220, 
              backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-color)', 
              borderRadius: 12, padding: 16, boxShadow: '0 10px 25px -5px rgba(0,0,0,0.5)', zIndex: 1000,
              display: 'flex', flexDirection: 'column', gap: 10
            }}>
              <div style={{fontWeight: 700, fontSize: 16, borderBottom: '1px solid var(--border-color)', paddingBottom: 8, marginBottom: 4}}>
                {user.username}
              </div>
              <div style={{fontSize: 13, color: 'var(--text-secondary)', display: 'flex', justifyContent: 'space-between'}}>
                <strong>Role:</strong> 
                <span style={{color: user.is_staff ? 'var(--accent-red)' : 'var(--accent-blue)'}}>
                  {user.is_staff ? 'Administrator' : 'Resident'}
                </span>
              </div>
              <div style={{fontSize: 13, color: 'var(--text-secondary)', display: 'flex', justifyContent: 'space-between'}}>
                <strong>Location:</strong> <span>{user.profile?.location || 'Not Specified'}</span>
              </div>
              <div style={{fontSize: 13, color: 'var(--text-secondary)', display: 'flex', justifyContent: 'space-between'}}>
                <strong>Contact:</strong> <span>{user.profile?.phone_number || 'Missing'}</span>
              </div>
              <button 
                onClick={onLogout}
                style={{
                  marginTop: 8, padding: '8px 0', border: 'none', backgroundColor: '#fee2e2', color: '#dc2626',
                  borderRadius: 8, fontWeight: 700, cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 6,
                  transition: '0.2s'
                }}>
                Log Out
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
