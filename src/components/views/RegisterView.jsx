import React, { useState } from 'react';
import axios from 'axios';
import NineLogo from '../NineLogo';
import { Wifi } from 'lucide-react';
import makeInIndiaImg from '../../assets/make_in_india.jpg';

export default function RegisterView({ onRegisterSuccess, onSwitchToLogin }) {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [location, setLocation] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://127.0.0.1:8000/api/register/', {
        username,
        email,
        password,
        phone_number: phoneNumber,
        location
      });
      // Registration successful! Switch back to login view.
      onRegisterSuccess();
    } catch (err) {
      console.error(err);
      if (err.response && err.response.data) {
        // Display validation errors from serializers if possible
        const errMessages = Object.values(err.response.data).flat().join(', ');
        setError(`Registration failed: ${errMessages}`);
      } else {
        setError('Registration failed. Please check your inputs.');
      }
    }
  };

  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  React.useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <>
      <style>
        {`
          @keyframes gradientFlow {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          .glass-card {
            background: rgba(23, 23, 23, 0.85) !important;
            backdrop-filter: blur(12px);
            border: 1px solid rgba(255, 255, 255, 0.08) !important;
            box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5) !important;
          }
          .animate-brand {
            background: linear-gradient(-45deg, #000000, #0a0a0a, #1a1a2e, #000000);
            background-size: 400% 400%;
            animation: gradientFlow 15s ease infinite;
          }
        `}
      </style>
      <div style={{
        width: '100%', 
        minHeight: '100vh',
        height: isMobile ? 'auto' : '100vh',
        backgroundColor: '#050505', display: 'flex', 
        flexDirection: isMobile ? 'column' : 'row',
        alignItems: 'stretch',
        overflow: isMobile ? 'auto' : 'hidden'
      }}>
        {/* Left Side: Registration Form (50%) */}
        <div style={{
          flex: 1, display: 'flex', alignItems: 'center', 
          justifyContent: 'center', padding: isMobile ? '20px' : '40px', backgroundColor: '#0a0a0a',
          order: isMobile ? 2 : 2,
          height: isMobile ? 'auto' : '100vh'
        }}>
          <div className="glass-card" style={{
            padding: isMobile ? '32px 24px' : '48px', 
            borderRadius: '24px', 
            width: '100%', maxWidth: '440px',
            display: 'flex', flexDirection: 'column',
            justifyContent: 'center'
          }}>
          <h2 style={{marginBottom: 8, fontSize: 26, fontWeight: 800, color: '#ffffff'}}>Create Account</h2>
          <p style={{color: 'rgba(255,255,255,0.5)', fontSize: 13, marginBottom: 32}}>Join the smart energy ecosystem.</p>
          
          {error && <div style={{width: '100%', padding: '12px', backgroundColor: '#fee2e2', color: '#991b1b', borderRadius: '8px', fontSize: '13px', marginBottom: '20px', textAlign: 'center', border: '1px solid #fecaca'}}>{error}</div>}

          <form onSubmit={handleSubmit} style={{width: '100%', display: 'flex', flexDirection: 'column', gap: 16}}>
            <div style={{display: 'flex', flexDirection: isMobile ? 'column' : 'row', gap: 12}}>
              <div style={{flex: 1}}>
                <label style={{fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,0.9)', display: 'block', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em'}}>Username *</label>
                <input 
                  type="text" 
                  value={username} 
                  onChange={e => setUsername(e.target.value)}
                  placeholder="resident_01" 
                  style={{width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-color)', color: 'var(--text-primary)'}} 
                  required
                />
              </div>
              <div style={{flex: 1}}>
                <label style={{fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,0.9)', display: 'block', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em'}}>Email *</label>
                <input 
                  type="email" 
                  value={email} 
                  onChange={e => setEmail(e.target.value)}
                  placeholder="you@email.com" 
                  style={{width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-color)', color: 'var(--text-primary)'}} 
                  required
                />
              </div>
            </div>
            <div>
              <label style={{fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,0.9)', display: 'block', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em'}}>Password *</label>
              <input 
                type="password" 
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••" 
                style={{width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-color)', color: 'var(--text-primary)'}} 
                required
              />
            </div>
            <div>
              <label style={{fontSize: 11, fontWeight: 700, color: 'var(--text-secondary)', display: 'block', marginBottom: 6, textTransform: 'uppercase'}}>Phone Number</label>
              <input 
                type="tel" 
                value={phoneNumber} 
                onChange={e => setPhoneNumber(e.target.value)}
                placeholder="+91 000-0000" 
                style={{width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-color)', color: 'var(--text-primary)'}} 
              />
            </div>
            <div>
              <label style={{fontSize: 11, fontWeight: 700, color: 'var(--text-secondary)', display: 'block', marginBottom: 6, textTransform: 'uppercase'}}>Current Location</label>
              <input 
                type="text" 
                value={location} 
                onChange={e => setLocation(e.target.value)}
                placeholder="e.g. Block A" 
                style={{width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-color)', color: 'var(--text-primary)'}} 
              />
            </div>
            <button type="submit" style={{
              padding: '14px', backgroundColor: 'var(--accent-blue)', color: 'white', 
              border: 'none', borderRadius: '10px', cursor: 'pointer', fontWeight: 700, marginTop: 12,
              boxShadow: '0 4px 12px rgba(37, 99, 235, 0.3)'
            }}>
              Create Resident Account
            </button>
          </form>

          <div style={{marginTop: '32px', textAlign: 'center', fontSize: '14px', color: 'var(--text-secondary)'}}>
            Already have an account? <span onClick={onSwitchToLogin} style={{color: 'var(--accent-blue)', cursor: 'pointer', fontWeight: 700}}>Log in here</span>
          </div>
        </div>

        </div>

        {/* Right Side: Brand Visual (50%) */}
        <div className="animate-brand" style={{
          flex: 1, display: 'flex', 
          flexDirection: 'column', alignItems: 'center', justifyContent: 'center', 
          minHeight: isMobile ? '400px' : '100vh',
          position: 'relative', overflow: 'hidden', padding: '60px 40px',
          order: isMobile ? 1 : 1,
          height: isMobile ? 'auto' : '100vh'
        }}>
          <div style={{position: 'absolute', width: '100%', height: '100%', background: 'radial-gradient(circle at 50% 50%, rgba(37, 99, 235, 0.1) 0%, transparent 70%)', zIndex: 1}}></div>
        <div style={{zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', transform: isMobile ? 'scale(1)' : 'scale(1.4)'}}>
           <div style={{marginBottom: 20}}>
              <div style={{width: isMobile ? 120 : 200, height: isMobile ? 120 : 200, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                 <div style={{transform: isMobile ? 'scale(2)' : 'scale(3.5)'}}>
                    <NineLogo />
                 </div>
              </div>
           </div>
           
           <div style={{color: 'white', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, marginBottom: 8}}>
                <div style={{display: 'flex', alignItems: 'center', gap: 0}}>
                  <span style={{fontSize: 38, fontWeight: 900, color: '#f97316', lineHeight: 1}}>A</span>
                  <Wifi size={36} color="white" />
                  <span style={{fontSize: 38, fontWeight: 900, color: '#f97316', lineHeight: 1}}>Z</span>
                </div>
                <span style={{fontSize: 42, fontWeight: 900, color: 'var(--accent-green)', letterSpacing: '-0.02em', lineHeight: 1}}>Things</span>
              </div>
              <h1 style={{fontSize: 12, fontWeight: 800, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', marginTop: 8}}>electronics for every life style</h1>
              
              {/* Made in India */}
              <div style={{ marginTop: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', opacity: 0.85 }}>
                <img src={makeInIndiaImg} alt="Made in India" style={{ width: '80px', objectFit: 'contain' }} />
                <span style={{ fontSize: '20px', fontWeight: 900, color: '#ffffff', letterSpacing: '1px', textTransform: 'uppercase' }}>Made in India</span>
              </div>
           </div>
        </div>
      </div>
    </div>
  </>
  );
}
