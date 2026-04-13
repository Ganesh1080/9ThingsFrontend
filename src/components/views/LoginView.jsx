import React, { useState } from 'react';
import axios from 'axios';
import NineLogo from '../NineLogo';
import { Wifi } from 'lucide-react';
import makeInIndiaImg from '../../assets/lion.jpg';

export default function LoginView({ onLoginSuccess, onSwitchToRegister }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loginTab, setLoginTab] = useState('user'); // 'user' or 'admin'
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSuccess, setForgotSuccess] = useState('');
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  React.useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://127.0.0.1:8000/api/token/', {
        username,
        password
      });

      // Securely store the JWT access token in memory or local storage.
      // For this implementation, we simulate storing it for Axios headers globally.
      localStorage.setItem('access_token', response.data.access);
      localStorage.setItem('refresh_token', response.data.refresh);
      
      onLoginSuccess();
    } catch (err) {
      console.error(err);
      setError('Invalid username or password. Please try again.');
    }
  };

  const handleForgotPassword = async () => {
    try {
      setError('');
      setForgotSuccess('');
      const response = await axios.post('http://127.0.0.1:8000/api/user/forgot-password/', {
        email: forgotEmail
      });
      setForgotSuccess(response.data.message);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.detail || 'Failed to send reset link. Please check the email.');
    }
  };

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
        {/* Left Side: Authentication Form (50%) */}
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
          <h2 style={{marginBottom: 8, fontSize: 26, fontWeight: 800, color: '#ffffff'}}>Secure Portal</h2>
          <p style={{color: 'rgba(255,255,255,0.5)', fontSize: 13, marginBottom: 32}}>Welcome back. Please select your account type.</p>

          {error && (
            <div style={{
              padding: '12px', 
              marginBottom: '20px', 
              backgroundColor: 'rgba(239, 68, 68, 0.1)', 
              color: '#fca5a5', 
              borderRadius: '12px', 
              fontSize: '13px', 
              textAlign: 'center', 
              border: '1px solid rgba(239, 68, 68, 0.2)',
              backdropFilter: 'blur(4px)'
            }}>
              {error}
            </div>
          )}

          <div style={{display: 'flex', backgroundColor: 'var(--bg-color)', borderRadius: '12px', padding: '6px', marginBottom: '32px'}}>
            <button 
              type="button"
              onClick={() => setLoginTab('user')}
              style={{
                flex: 1, padding: '12px', borderRadius: '8px', border: 'none', 
                backgroundColor: loginTab === 'user' ? 'var(--card-bg)' : 'transparent',
                color: loginTab === 'user' ? 'var(--text-primary)' : 'var(--text-secondary)',
                fontWeight: 700, cursor: 'pointer',
                boxShadow: loginTab === 'user' ? '0 4px 12px rgba(0,0,0,0.05)' : 'none',
                transition: 'all 0.2s'
              }}>
              Resident login
            </button>
            <button 
              type="button"
              onClick={() => setLoginTab('admin')}
              style={{
                flex: 1, padding: '12px', borderRadius: '8px', border: 'none', 
                backgroundColor: loginTab === 'admin' ? 'var(--card-bg)' : 'transparent',
                color: loginTab === 'admin' ? 'var(--text-primary)' : 'var(--text-secondary)',
                fontWeight: 700, cursor: 'pointer',
                boxShadow: loginTab === 'admin' ? '0 4px 12px rgba(0,0,0,0.05)' : 'none',
                transition: 'all 0.2s'
              }}>
              Admin login
            </button>
          </div>
          
          {showForgotPassword ? (
            <div style={{width: '100%', display: 'flex', flexDirection: 'column', gap: 20}}>
               <h3 style={{fontSize: 18, color: 'white', fontWeight: 700}}>Reset Password</h3>
               {forgotSuccess ? (
                  <div style={{width: '100%', padding: '12px', backgroundColor: '#dcfce7', color: '#166534', borderRadius: '8px', fontSize: '13px', textAlign: 'center', border: '1px solid #bbf7d0'}}>{forgotSuccess}</div>
               ) : (
                  <>
                     <p style={{color: 'rgba(255,255,255,0.7)', fontSize: 13, marginBottom: 4}}>Enter your associated email address. We'll send you a password reset link.</p>
                     <div>
                       <label style={{fontSize: 12, fontWeight: 700, color: 'rgba(255,255,255,0.9)', display: 'block', marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.07em'}}>Email Address</label>
                       <input 
                         type="email" 
                         value={forgotEmail} 
                         onChange={e => setForgotEmail(e.target.value)}
                         placeholder="you@email.com" 
                         style={{
                           width: '100%', padding: '14px', borderRadius: '10px', 
                           border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-color)',
                           color: 'var(--text-primary)', fontSize: 14
                         }} 
                       />
                     </div>
                     <button type="button" onClick={handleForgotPassword} style={{
                       padding: '16px', backgroundColor: 'var(--accent-blue)', color: 'white', 
                       border: 'none', borderRadius: '10px', cursor: 'pointer', fontWeight: 700, marginTop: 12,
                       fontSize: 15, boxShadow: '0 4px 12px rgba(37, 99, 235, 0.3)'
                     }}>
                       Send Reset Link
                     </button>
                  </>
               )}
               <button type="button" onClick={() => { setShowForgotPassword(false); setError(''); setForgotSuccess(''); }} style={{
                 padding: '12px', backgroundColor: 'transparent', color: 'var(--text-secondary)', 
                 border: '1px solid var(--border-color)', borderRadius: '10px', cursor: 'pointer', fontWeight: 600, marginTop: 4,
                 fontSize: 14
               }}>
                 Back to Login
               </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{width: '100%', display: 'flex', flexDirection: 'column', gap: 20}}>
              <div>
                <label style={{fontSize: 12, fontWeight: 700, color: 'rgba(255,255,255,0.9)', display: 'block', marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.07em'}}>
                  {loginTab === 'admin' ? 'Admin Username' : 'Resident Username'}
                </label>
                <input 
                  type="text" 
                  value={username} 
                  onChange={e => setUsername(e.target.value)}
                  placeholder={loginTab === 'admin' ? 'Admin login' : 'User login'} 
                  style={{
                    width: '100%', padding: '14px', borderRadius: '10px', 
                    border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-color)',
                    color: 'var(--text-primary)', fontSize: 14
                  }} 
                  required
                />
              </div>
              <div>
                <label style={{fontSize: 12, fontWeight: 700, color: 'rgba(255,255,255,0.9)', display: 'block', marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.07em'}}>Password</label>
                <input 
                  type="password" 
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••" 
                  style={{
                    width: '100%', padding: '14px', borderRadius: '10px', 
                    border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-color)',
                    color: 'var(--text-primary)', fontSize: 14
                  }} 
                  required
                />
                <div style={{display: 'flex', justifyContent: 'flex-end', marginTop: 12}}>
                  <span onClick={() => { setShowForgotPassword(true); setError(''); setForgotSuccess(''); }} style={{fontSize: 12, fontWeight: 700, color: 'var(--accent-blue)', cursor: 'pointer', textDecoration: 'underline'}}>Forgot Password?</span>
                </div>
              </div>
              <button type="submit" style={{
                padding: '16px', backgroundColor: 'var(--accent-blue)', color: 'white', 
                border: 'none', borderRadius: '10px', cursor: 'pointer', fontWeight: 700, marginTop: 12,
                fontSize: 15, boxShadow: '0 4px 12px rgba(37, 99, 235, 0.3)'
              }}>
                Access Portal
              </button>
            </form>
          )}

          <div style={{marginTop: '32px', textAlign: 'center', fontSize: '14px', color: 'var(--text-secondary)'}}>
              Don't have an account? <span onClick={onSwitchToRegister} style={{color: 'var(--accent-blue)', cursor: 'pointer', fontWeight: 700}}>Create one here</span>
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
                 <div style={{transform: isMobile ? 'scale(1.5)' : 'scale(2.5)'}}>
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
              <div style={{ 
                marginTop: isMobile ? '16px' : '24px', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                gap: isMobile ? '8px' : '16px', 
                opacity: 0.9 
              }}>
                <img src={makeInIndiaImg} alt="Made in India" style={{ width: isMobile ? '20px' : '40px', objectFit: 'contain', borderRadius: '4px' }} />
                <span style={{ 
                  fontSize: isMobile ? '10px' : '12px', 
                  fontWeight: 900, 
                  color: 'rgba(255,255,255,0.4)', 
                  letterSpacing: '1px', 
                  textTransform: 'uppercase' 
                }}>Made in India</span>
              </div>
           </div>
        </div>
      </div>
    </div>
  </>
  );
}
