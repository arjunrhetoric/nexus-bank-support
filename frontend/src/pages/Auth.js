import React, { useState } from 'react';
import { Mail, Lock, User, ArrowRight, ShieldCheck, Loader } from 'lucide-react';

export default function Auth({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const endpoint = isLogin ? '/api/auth/signin' : '/api/auth/signup';
    
    try {
      const res = await fetch(`http://localhost:5000${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(isLogin ? { email: formData.email, password: formData.password } : formData),
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Something went wrong');
      }

      if (isLogin) {
        onLogin(data.user, data.token);
      } else {
        // Automatically switch to login on successful signup
        setIsLogin(true);
        setFormData({ ...formData, password: '' });
        alert('Signup successful! Please log in.');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      background: 'radial-gradient(circle at center, var(--bg-secondary) 0%, var(--bg-primary) 100%)',
      padding: 20
    }}>
      <div className="fade-up" style={{ 
        width: '100%', 
        maxWidth: 420, 
        background: 'var(--bg-card)', 
        borderRadius: 24, 
        border: '1px solid var(--border)',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 40px var(--accent-glow)',
        overflow: 'hidden',
        position: 'relative'
      }}>
        {/* Decorative Top Glow */}
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: 4,
          background: 'linear-gradient(90deg, transparent, var(--accent), transparent)'
        }} />

        <div style={{ padding: '40px 32px' }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 24 }}>
            <div style={{ 
              width: 56, height: 56, borderRadius: 16, 
              background: 'linear-gradient(135deg, var(--bg-secondary), var(--bg-card))',
              border: '1px solid var(--border)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: 'inset 0 2px 10px rgba(255,255,255,0.05)'
            }}>
              <ShieldCheck size={28} color="var(--accent)" />
            </div>
          </div>

          <h2 style={{ textAlign: 'center', fontSize: 24, fontWeight: 700, marginBottom: 8, color: 'var(--text-primary)' }}>
            {isLogin ? 'Welcome back' : 'Create an account'}
          </h2>
          <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: 14, marginBottom: 32 }}>
            {isLogin ? 'Enter your credentials to securely access Nexus Bank.' : 'Fill securely to create your digital bank profile.'}
          </p>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {error && (
              <div style={{ 
                background: 'rgba(239, 68, 68, 0.1)', border: '1px solid var(--accent-red)', 
                color: 'var(--accent-red)', padding: '10px 14px', borderRadius: 10, fontSize: 13,
                display: 'flex', alignItems: 'center', gap: 8 
              }}>
                {error}
              </div>
            )}

            {!isLogin && (
              <div style={{ position: 'relative' }}>
                <User size={18} color="var(--text-muted)" style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)' }} />
                <input 
                  type="text" 
                  placeholder="Full Name" 
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  style={{ 
                    width: '100%', background: 'var(--bg-secondary)', border: '1px solid var(--border)', 
                    borderRadius: 12, padding: '14px 16px 14px 44px', color: 'var(--text-primary)', outline: 'none',
                    fontFamily: 'var(--font-display)', fontSize: 14, transition: 'all 0.2s'
                  }} 
                  onFocus={(e) => e.target.style.borderColor = 'var(--accent)'}
                  onBlur={(e) => e.target.style.borderColor = 'var(--border)'}
                />
              </div>
            )}

            <div style={{ position: 'relative' }}>
              <Mail size={18} color="var(--text-muted)" style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)' }} />
              <input 
                type="email" 
                placeholder="Email address" 
                required
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                style={{ 
                  width: '100%', background: 'var(--bg-secondary)', border: '1px solid var(--border)', 
                  borderRadius: 12, padding: '14px 16px 14px 44px', color: 'var(--text-primary)', outline: 'none',
                  fontFamily: 'var(--font-display)', fontSize: 14, transition: 'all 0.2s'
                }} 
                onFocus={(e) => e.target.style.borderColor = 'var(--accent)'}
                onBlur={(e) => e.target.style.borderColor = 'var(--border)'}
              />
            </div>

            <div style={{ position: 'relative' }}>
              <Lock size={18} color="var(--text-muted)" style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)' }} />
              <input 
                type="password" 
                placeholder="Password" 
                required
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                style={{ 
                  width: '100%', background: 'var(--bg-secondary)', border: '1px solid var(--border)', 
                  borderRadius: 12, padding: '14px 16px 14px 44px', color: 'var(--text-primary)', outline: 'none',
                  fontFamily: 'var(--font-display)', fontSize: 14, transition: 'all 0.2s'
                }} 
                onFocus={(e) => e.target.style.borderColor = 'var(--accent)'}
                onBlur={(e) => e.target.style.borderColor = 'var(--border)'}
              />
            </div>

            <button 
              type="submit" 
              disabled={loading}
              style={{ 
                marginTop: 8, padding: '14px', borderRadius: 12, background: 'var(--accent)', 
                color: '#fff', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 600, cursor: loading ? 'not-allowed' : 'pointer',
                transition: 'all 0.2s', opacity: loading ? 0.7 : 1, boxShadow: '0 4px 15px var(--accent-glow)'
              }}
            >
              {loading ? <Loader size={18} className="animate-spin" /> : (isLogin ? 'Sign In' : 'Create Account')}
              {!loading && <ArrowRight size={18} />}
            </button>
          </form>

          <div style={{ marginTop: 24, textAlign: 'center' }}>
            <span style={{ color: 'var(--text-muted)', fontSize: 14 }}>
              {isLogin ? "Don't have an account? " : "Already have an account? "}
            </span>
            <button 
              type="button"
              onClick={() => setIsLogin(!isLogin)}
              style={{ 
                background: 'none', border: 'none', color: 'var(--accent)', cursor: 'pointer', 
                fontFamily: 'var(--font-display)', fontSize: 14, fontWeight: 600 
              }}
            >
              {isLogin ? 'Sign up' : 'Sign in'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
