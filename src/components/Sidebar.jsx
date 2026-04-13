import React from 'react';
import NineLogo from './NineLogo';
import {
  Home,
  Map,
  Users,
  Calendar,
  Settings,
  FileText,
  Server,
  Settings2,
  Activity,
  History,
  ClipboardList,
  ToggleLeft,
  LogOut,
  MessageSquareWarning,
  Ticket,
  BarChart3,
  X,
  Moon,
  Sun
} from 'lucide-react';

export default function Sidebar({ activeTab, onTabChange, isMenuOpen, onClose, isAdmin, onLogout, theme, toggleTheme }) {
  const [isMobile, setIsMobile] = React.useState(window.innerWidth < 768);

  React.useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  const getTabClass = (tabName) => `sidebar-item ${activeTab === tabName ? 'active' : ''}`;

  const handleTabClick = (tabId) => {
    onTabChange(tabId);
    if (onClose) onClose(); // Auto-close on mobile
  };

  return (
    <div className={`sidebar ${isMenuOpen ? 'mobile-open' : ''}`}>
      {!isMobile && (
        <div style={{display: 'flex', justifyContent: 'center', marginBottom: 30, marginTop: 10}}>
          <NineLogo />
        </div>
      )}
      {isMobile && (
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, marginTop: 10, padding: '0 8px'}}>
          <NineLogo />
          <button onClick={onClose} style={{background: 'none', border: 'none', color: 'var(--text-primary)', cursor: 'pointer', padding: 0}}>
            <X size={28} />
          </button>
        </div>
      )}
      <div className={getTabClass('home')} onClick={() => handleTabClick('home')}>
        <Home size={22} /> <span>Home</span>
      </div>
      <div className={getTabClass('live')} onClick={() => handleTabClick('live')}>
        <Activity size={22} /> <span>Live</span>
      </div>
      <div className={getTabClass('history')} onClick={() => handleTabClick('history')}>
        <History size={22} /> <span>History</span>
      </div>
      {!isAdmin && (
        <div className={getTabClass('energyManagement')} onClick={() => handleTabClick('energyManagement')}>
          <BarChart3 size={22} /> <span>Energy Management</span>
        </div>
      )}
      {isAdmin && (
        <>
          <div className={getTabClass('onOffHistory')} onClick={() => handleTabClick('onOffHistory')}>
            <ToggleLeft size={22} /> <span>ON OFF History</span>
          </div>
          <div className={getTabClass('dataEntry')} onClick={() => handleTabClick('dataEntry')}>
            <ClipboardList size={22} /> <span>Data Entry</span>
          </div>
          <div className={getTabClass('center')} onClick={() => handleTabClick('center')}>
            <Settings2 size={22} /> <span>Control Center</span>
          </div>
          <div className={getTabClass('residentManagement')} onClick={() => handleTabClick('residentManagement')}>
            <Users size={22} color="var(--accent-blue)" /> <span style={{color: 'var(--accent-blue)', fontWeight: 700}}>Resident Dashboard</span>
          </div>
        </>
      )}
      <div className={getTabClass('map')} onClick={() => handleTabClick('map')}>
        <Map size={22} /> <span>Installation Map</span>
      </div>
      {isAdmin && (
        <>
          <div className={getTabClass('assets')} onClick={() => handleTabClick('assets')}>
            <Server size={22} /> <span>Asset Management</span>
          </div>
          <div className={getTabClass('schedules')} onClick={() => handleTabClick('schedules')}>
            <Calendar size={22} /> <span>Schedules</span>
          </div>
        </>
      )}
      <div className={getTabClass('reports')} onClick={() => handleTabClick('reports')}>
        <FileText size={22} /> <span>Reports</span>
      </div>
      {isAdmin && (
        <div className={getTabClass('issues')} onClick={() => handleTabClick('issues')}>
          <MessageSquareWarning size={22} /> <span>Support Tickets</span>
        </div>
      )}
      <div className={getTabClass('settings')} onClick={() => handleTabClick('settings')}>
        <Settings size={22} /> <span>Settings</span>
      </div>
      {!isAdmin && (
        <div className={getTabClass('myTickets')} onClick={() => handleTabClick('myTickets')}>
          <Ticket size={22} /> <span>My Tickets</span>
        </div>
      )}
      
      <div style={{marginTop: 'auto'}}>
        {!isAdmin && (
          <div style={{padding: '16px', color: 'var(--text-secondary)', fontSize: 13, textAlign: 'center'}}>
            Reporting Enabled
          </div>
        )}
        <div className="sidebar-item" onClick={toggleTheme}>
          {theme === 'light' ? <Moon size={22} /> : <Sun size={22} />} 
          <span>{theme === 'light' ? 'Dark Mode' : 'Light Mode'}</span>
        </div>
        <div className="sidebar-item" onClick={onLogout} style={{color: '#ef4444'}}>
          <LogOut size={22} /> <span>Log Out</span>
        </div>
      </div>
    </div>
  );
}
