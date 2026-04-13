import React from 'react';
import { MapPin } from 'lucide-react';
import InstallationMap from '../widgets/InstallationMap';
import StatusCards from '../widgets/StatusCards';

export default function MapView({ data }) {
  const isMobile = window.innerWidth < 768;

  return (
    <div style={{
      padding: isMobile ? '16px' : '24px', 
      display: 'flex', 
      flexDirection: 'column', 
      gap: '20px', 
      height: isMobile ? 'auto' : '100%',
      minHeight: isMobile ? '600px' : '0'
    }}>
      <div style={{fontSize: 18, fontWeight: 600}}>Installation Map & Geo-Tracking</div>
      
      {/* We can reuse the status cards here briefly or just show the map */}
      <StatusCards statusData={data.lightStatus} alertCount={data.alerts.length} />
      
      <div style={{
        flex: 1, 
        borderRadius: '12px', 
        overflow: 'hidden', 
        boxShadow: 'var(--shadow-md)',
        minHeight: isMobile ? '500px' : '400px'
      }}>
        <InstallationMap />
      </div>
    </div>
  );
}
