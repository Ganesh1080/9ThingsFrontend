import React, { useEffect, useState } from 'react';
import axios from 'axios';

// Layout Components
import Sidebar from './components/Sidebar';
import TopHeader from './components/TopHeader';

// Views
import DashboardView from './components/views/DashboardView';
import UserDashboardView from './components/views/UserDashboardView';
import SchedulesView from './components/views/SchedulesView';
import ReportsView from './components/views/ReportsView';
import IssueReportsView from './components/views/IssueReportsView';
import UserTicketsView from './components/views/UserTicketsView';
import EnergyManagementView from './components/views/EnergyManagementView';
import SettingsView from './components/views/SettingsView';
import MapView from './components/views/MapView';
import LoginView from './components/views/LoginView';
import RegisterView from './components/views/RegisterView';
import AssetManagementView from './components/views/AssetManagementView';
import ControlCenterView from './components/views/ControlCenterView';
import LiveView from './components/views/LiveView';
import HistoryView from './components/views/HistoryView';
import DataEntryView from './components/views/DataEntryView';
import OnOffHistoryView from './components/views/OnOffHistoryView';

import ResidentManagementView from './components/views/ResidentManagementView';

// Global Axios configuration to inject JWT token automatically
axios.interceptors.request.use(
  config => {
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers['Authorization'] = 'Bearer ' + token;
    }
    return config;
  },
  error => {
    return Promise.reject(error);
  }
);

function App() {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const [data, setData] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [activeTab, setActiveTab] = useState('home');
  const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem('access_token'));
  const [showRegister, setShowRegister] = useState(false);
  const [isSimulating, setIsSimulating] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (!isSimulating) return;

    const interval = setInterval(() => {
      // Simulate a random fault discovery
      const randomNode = `L-AAGAMI-${Math.floor(Math.random() * 9000) + 1000}`;
      const newAlert = {
        id: Date.now(),
        message: `Hardware Alert: Power Failure detected on ${randomNode}`,
        time: 'Just Now'
      };

      setData(prev => ({
        ...prev,
        alerts: [newAlert, ...prev.alerts.slice(0, 4)],
        stats: {
          ...prev.stats,
          faults: prev.stats.faults + 1
        }
      }));
    }, 15000); // Trigger every 15 seconds

    return () => clearInterval(interval);
  }, [isSimulating]);

  useEffect(() => {
    if (!isAuthenticated) return;

    // Fetch data from Django Backend securely
    axios.get('http://127.0.0.1:8000/api/dashboard/')
      .then(res => setData(res.data))
      .catch(err => {
        console.error("Secure data access failed:", err);
        if(err.response && err.response.status === 401) {
          setIsAuthenticated(false);
          localStorage.removeItem('access_token');
        }
      });
      
    // Fetch user profile securely
    axios.get('http://127.0.0.1:8000/api/user/profile/')
      .then(res => setUserProfile(res.data))
      .catch(err => console.error("Could not fetch user profile:", err));

  }, [isAuthenticated]);

  if (!isAuthenticated) {
    if (showRegister) {
      return <RegisterView 
                onRegisterSuccess={() => setShowRegister(false)} 
                onSwitchToLogin={() => setShowRegister(false)} 
             />;
    }
    return <LoginView 
              onLoginSuccess={() => setIsAuthenticated(true)} 
              onSwitchToRegister={() => setShowRegister(true)} 
           />;
  }

  if (!data || !userProfile) return <div style={{padding: 20}}>Loading Secure Dashboard...</div>;

  const isAdmin = userProfile.is_superuser || userProfile.is_staff;

  const renderView = () => {
    switch(activeTab) {
      case 'home':
        return isAdmin ? <DashboardView data={data} isSimulating={isSimulating} toggleSim={() => setIsSimulating(!isSimulating)} /> : <UserDashboardView data={data} />;
      case 'live':
        return <LiveView />;
      case 'history':
        return <HistoryView />;
      case 'onOffHistory':
        return <OnOffHistoryView />;
      case 'dataEntry':
        return <DataEntryView />;
      case 'center':
        return isAdmin ? <ControlCenterView /> : <UserDashboardView data={data} />;
      case 'map':
        return <MapView data={data} />;
      case 'assets':
        return isAdmin ? <AssetManagementView /> : <UserDashboardView data={data} />;
      case 'schedules':
        return isAdmin ? <SchedulesView data={data.smartSchedule} /> : <UserDashboardView data={data} />;
      case 'reports':
        return <ReportsView data={data} />;
      case 'issues':
        return isAdmin ? <IssueReportsView /> : <UserDashboardView data={data} />;
      case 'myTickets':
        return !isAdmin ? <UserTicketsView /> : <DashboardView data={data} isSimulating={isSimulating} toggleSim={() => setIsSimulating(!isSimulating)} />;
      case 'settings':
        return <SettingsView user={userProfile} onUpdateProfile={(newProfile) => setUserProfile({...userProfile, profile: newProfile})} theme={theme} toggleTheme={toggleTheme} />;
      case 'energyManagement':
        return <EnergyManagementView />;
      case 'residentManagement':
        return isAdmin ? <ResidentManagementView /> : <DashboardView data={data} isSimulating={isSimulating} toggleSim={() => setIsSimulating(!isSimulating)} />;
      default:
        return isAdmin ? <DashboardView data={data} isSimulating={isSimulating} toggleSim={() => setIsSimulating(!isSimulating)} /> : <UserDashboardView data={data} />;
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    setIsAuthenticated(false);
    setUserProfile(null);
  };

  return (
    <>
      <div className="ambient-background">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="bubble"></div>
        ))}
      </div>
      
      <div className="dashboard-container">
        <Sidebar 
        activeTab={activeTab} 
        onTabChange={setActiveTab} 
        isMenuOpen={isMenuOpen} 
        onClose={() => setIsMenuOpen(false)} 
        isAdmin={isAdmin}
        onLogout={handleLogout}
        theme={theme}
        toggleTheme={toggleTheme}
      />

      <div className="main-content">
        <TopHeader onMenuClick={() => setIsMenuOpen(!isMenuOpen)} user={userProfile} onLogout={handleLogout} theme={theme} toggleTheme={toggleTheme} />
        {renderView()}
      </div>
    </div>
    </>
  );
}

export default App;
