import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { MapPin, Navigation } from 'lucide-react';

// Fix for default Leaflet marker icons in React
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

// Custom User Location Icon (Pulsing blue dot)
const userIcon = L.divIcon({
  className: 'user-location-marker',
  html: '<div class="pulse"></div>',
  iconSize: [20, 20],
  iconAnchor: [10, 10]
});

// Component to handle map recalculation / centering
function ChangeView({ center, zoom }) {
  const map = useMap();
  map.setView(center, zoom);
  return null;
}

export default function InstallationMap() {
  const [userPos, setUserPos] = useState(null);
  const [mapCenter, setMapCenter] = useState([18.5204, 73.8567]); // Default: Pune
  const [zoom, setZoom] = useState(13);

  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setUserPos([latitude, longitude]);
          setMapCenter([latitude, longitude]);
          setZoom(15);
        },
        (error) => {
          console.warn("Geolocation permission denied or error:", error);
        }
      );
    }
  }, []);

  const centerOnUser = () => {
    if (userPos) {
      setMapCenter([...userPos]);
      setZoom(16);
    }
  };

  return (
    <div className="card" style={{padding: 0, overflow: 'hidden', position: 'relative', height: '100%', minHeight: '400px'}}>
      <MapContainer center={mapCenter} zoom={zoom} scrollWheelZoom={true} style={{ height: '100%', width: '100%' }}>
        <ChangeView center={mapCenter} zoom={zoom} />
        
        {/* Premium Dark Mode Map Tiles */}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />

        {/* Neighborhood Lights (Context) */}
        <Marker position={[18.5204, 73.8567]}>
          <Popup>Pune Central Hub - CCMS Active</Popup>
        </Marker>
        <Marker position={[18.5300, 73.8600]}>
          <Popup>Node B - No Power Alert</Popup>
        </Marker>

        {/* User Location */}
        {userPos && (
          <Marker position={userPos} icon={userIcon}>
            <Popup>You are here (Exact Location)</Popup>
          </Marker>
        )}
      </MapContainer>

      {/* Manual Controls Overlay */}
      <div style={{position: 'absolute', top: 12, right: 12, zIndex: 1000}}>
         <button 
           onClick={centerOnUser}
           title="Center on my location"
           style={{
             backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-color)', 
             borderRadius: '8px', padding: '8px', cursor: 'pointer', display: 'flex', 
             alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
           }}
         >
           <Navigation size={18} color={userPos ? 'var(--accent-blue)' : 'var(--text-secondary)'} />
         </button>
      </div>

      <div style={{position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 1000, backgroundColor: 'rgba(15, 23, 42, 0.85)', color: 'white', padding: '8px 16px', display: 'flex', justifyContent: 'center', gap: 20, fontSize: 11, backdropFilter: 'blur(4px)'}}>
         <span><span style={{color: '#10b981'}}>●</span> Active Node</span>
         <span><span style={{color: '#ef4444'}}>●</span> Critical Alert</span>
         {userPos && <span><span style={{color: '#3b82f6'}}>●</span> My Location</span>}
      </div>

      <style>{`
        .user-location-marker .pulse {
          width: 14px;
          height: 14px;
          background: #3b82f6;
          border-radius: 50%;
          border: 2px solid white;
          box-shadow: 0 0 0 rgba(59, 130, 246, 0.4);
          animation: pulse 2s infinite;
        }
        @keyframes pulse {
          0% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.7); }
          70% { box-shadow: 0 0 0 15px rgba(59, 130, 246, 0); }
          100% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0); }
        }
      `}</style>
    </div>
  );
}
