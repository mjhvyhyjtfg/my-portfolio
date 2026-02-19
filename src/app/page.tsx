'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTheme } from '@/components/ThemeProvider';

export default function LoginPage() {
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const isDarkMode = theme === 'dark';

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'admin' && password === '011225') {
      router.push('/home');
    } else {
      alert('الاسم أو كلمة المرور غير صحيحة');
    }
  };

  return (
    <div className={`login-container ${theme}`}>
      <style jsx>{`
        .login-container {
          min-height: 100vh;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          background-size: cover;
          background-position: center;
          background-attachment: fixed;
          font-family: 'Inter', sans-serif;
          transition: background 0.5s ease, color 0.5s ease;
          position: relative;
        }

        .login-container.dark {
          background-image: linear-gradient(rgba(0, 0, 0, 0.85), rgba(0, 0, 0, 0.85)), 
                            url('https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=2548&auto=format&fit=crop');
          color: white;
        }

        .login-container.light {
          background-image: linear-gradient(rgba(255, 255, 255, 0.7), rgba(255, 255, 255, 0.7)), 
                            url('https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=2548&auto=format&fit=crop');
          color: #111;
        }

        .theme-toggle {
          position: absolute;
          top: 2rem;
          right: 2rem;
          background: ${isDarkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)'};
          backdrop-filter: blur(10px);
          border: 1px solid ${isDarkMode ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.1)'};
          padding: 10px;
          border-radius: 50%;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
          z-index: 10;
        }

        .theme-toggle:hover {
          transform: scale(1.1) rotate(15deg);
        }

        .login-card {
          width: 100%;
          max-width: 400px;
          padding: 3rem 2rem;
          background: ${isDarkMode ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.03)'};
          backdrop-filter: blur(15px);
          -webkit-backdrop-filter: blur(15px);
          border: 1.5px solid #fbbf24;
          border-radius: 40px;
          display: flex;
          flex-direction: column;
          align-items: center;
          animation: slideUp 0.8s ease-out;
          box-shadow: ${isDarkMode ? 'none' : '0 10px 40px rgba(0,0,0,0.1)'};
          transition: all 0.5s ease;
        }

        @keyframes slideUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        h1 {
          color: #fbbf24;
          font-family: 'Outfit', serif;
          font-size: 2.2rem;
          margin-bottom: 2rem;
          font-weight: 700;
        }

        @media (max-width: 480px) {
          .login-card {
            padding: 2rem 1.5rem;
            max-width: 90%;
            border-radius: 30px;
          }
          h1 {
            font-size: 1.8rem;
            margin-bottom: 1.5rem;
          }
          .theme-toggle {
            top: 1rem;
            right: 1rem;
          }
        }

        .input-group {
          width: 100%;
          margin-bottom: 1.5rem;
        }

        input[type="text"],
        input[type="password"] {
          width: 100%;
          padding: 12px 20px;
          border-radius: 30px;
          border: 1px solid ${isDarkMode ? 'transparent' : '#eee'};
          background: ${isDarkMode ? 'white' : '#f9f9f9'};
          color: #111;
          font-size: 1rem;
          outline: none;
          transition: transform 0.2s, border 0.3s;
        }

        input:focus {
          transform: scale(1.02);
          border-color: #fbbf24;
        }

        ::placeholder {
          color: #888;
        }

        .remember-me {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          color: #fbbf24;
          margin: 1rem 0 2rem 0;
          font-size: 0.95rem;
        }

        .remember-me input {
          width: 16px;
          height: 16px;
          cursor: pointer;
          accent-color: #fbbf24;
        }

        .login-button {
          padding: 10px 35px;
          background: ${isDarkMode ? 'white' : '#fbbf24'};
          color: ${isDarkMode ? '#fbbf24' : 'white'};
          border: 2px solid #fbbf24;
          border-radius: 30px;
          font-weight: 700;
          font-size: 1.1rem;
          cursor: pointer;
          transition: all 0.3s;
          text-transform: lowercase;
          margin-bottom: 1rem;
        }

        .login-button:hover {
          background: ${isDarkMode ? '#fbbf24' : 'white'};
          color: ${isDarkMode ? 'white' : '#fbbf24'};
          transform: translateY(-2px);
          box-shadow: 0 4px 15px rgba(251, 191, 36, 0.3);
        }

        .contact-info {
          margin-top: 2rem;
          color: ${isDarkMode ? 'white' : '#111'};
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
          border-top: 1px solid rgba(251, 191, 36, 0.3);
          padding-top: 1.5rem;
          width: 100%;
          transition: color 0.5s ease;
        }

        .photographer-name {
          color: #fbbf24;
          font-weight: 600;
          font-size: 1.1rem;
          font-family: 'Outfit', sans-serif;
          margin-bottom: 5px;
        }

        .contact-item {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 1rem;
          opacity: 0.9;
        }

        .icon {
          width: 20px;
          height: 20px;
        }
      `}</style>

      <button className="theme-toggle" onClick={toggleTheme} title="Toggle Theme">
        {isDarkMode ? (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="5"></circle>
            <line x1="12" y1="1" x2="12" y2="3"></line>
            <line x1="12" y1="21" x2="12" y2="23"></line>
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
            <line x1="1" y1="12" x2="3" y2="12"></line>
            <line x1="21" y1="12" x2="23" y2="12"></line>
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
          </svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
          </svg>
        )}
      </button>

      <div className="login-card">
        <h1>Login</h1>

        <form onSubmit={handleLogin} style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div className="input-group">
            <input
              type="text"
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="remember-me">
            <label htmlFor="remember">Remember me</label>
            <input type="checkbox" id="remember" />
          </div>

          <button type="submit" className="login-button">login</button>
        </form>

        <div className="contact-info">
          <p className="photographer-name">Photographer: Mohamed</p>
          <div className="contact-item">
            <svg className="icon" viewBox="0 0 24 24" fill="currentColor">
              <path d="M6.62,10.79C8.06,13.62 10.38,15.94 13.21,17.38L15.41,15.18C15.69,14.9 16.08,14.82 16.43,14.93C17.55,15.3 18.75,15.5 20,15.5A1,1 0 0,1 21,16.5V20A1,1 0 0,1 20,21A17,17 0 0,1 3,4A1,1 0 0,1 4,3H7.5A1,1 0 0,1 8.5,4C8.5,5.25 8.7,6.45 9.07,7.57C9.18,7.92 9.1,8.31 8.82,8.59L6.62,10.79Z" />
            </svg>
            <span>01121044291</span>
          </div>
          <div className="contact-item">
            <svg className="icon" viewBox="0 0 24 24" fill="#25D366">
              <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.817 9.817 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42 1.56 1.56 2.41 3.63 2.41 5.82 0 4.49-3.65 8.14-8.14 8.14-1.54 0-3.04-.44-4.35-1.28l-.31-.18-3.24.85.86-3.16-.2-.31a8.136 8.136 0 0 1-1.25-4.25c0-4.49 3.66-8.15 8.15-8.15m-3.71 4.83c-.2-.04-.35-.06-.5-.06-.15 0-.35.02-.53.22-.19.19-.72.7-.72 1.72s.74 2.01.84 2.14c.11.14 1.44 2.2 3.5 3.08.49.21.87.33 1.17.43.5.16.95.14 1.31.08.4-.06 1.22-.5 1.39-.98.17-.48.17-.89.12-.98-.05-.09-.18-.14-.38-.24s-1.22-.6-1.41-.67c-.19-.07-.33-.1-.47.11-.14.2-.55.69-.67.84-.13.15-.25.17-.45.07-.2-.1-.86-.31-1.63-1-.6-.54-1-1.2-1.12-1.4-.13-.21-.01-.32.09-.42.09-.09.2-.24.3-.35.11-.11.14-.19.22-.31.08-.12.04-.23-.02-.33-.06-.1-.53-1.27-.72-1.74" />
            </svg>
            <span>01121044291</span>
          </div>
        </div>
      </div>
    </div>
  );
}
