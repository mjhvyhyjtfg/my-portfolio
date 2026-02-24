'use client';

import React from 'react';
import Link from 'next/link';
import { useTheme } from '@/components/ThemeProvider';

export default function Navbar() {
  const { theme, toggleTheme, brightness, setBrightness } = useTheme();

  return (
    <nav className="navbar">
      <style jsx>{`
        .navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem 1.5rem;
          background: ${theme === 'dark' ? 'rgba(0,0,0,0.8)' : 'rgba(255,255,255,0.8)'};
          backdrop-filter: blur(15px);
          position: sticky;
          top: 0;
          z-index: 100;
          border-bottom: 1px solid ${theme === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'};
          transition: all 0.3s ease;
        }

        .logo {
          font-family: 'Outfit', sans-serif;
          font-weight: 800;
          font-size: 1.2rem;
          color: #fbbf24;
          text-decoration: none;
        }

        .nav-links {
          display: flex;
          gap: 1rem;
          align-items: center;
        }

        .nav-link {
          text-decoration: none;
          color: ${theme === 'dark' ? 'white' : '#333'};
          font-weight: 600;
          font-size: 0.9rem;
          padding: 8px 15px;
          border-radius: 12px;
          border: 1px solid transparent;
        }

        @media (max-width: 480px) {
          .nav-links {
            gap: 0.8rem;
          }
          .nav-link {
            font-size: 0.8rem;
          }
          .order-btn {
            padding: 6px 12px !important;
            font-size: 0.8rem !important;
          }
          .navbar {
            padding: 0.8rem 1rem;
          }
        }

        .nav-link:hover {
          color: #fbbf24;
        }

        .order-btn {
          background: #fbbf24;
          color: #000;
          padding: 8px 18px;
          border-radius: 20px;
          font-weight: 800;
          font-size: 0.9rem;
          text-decoration: none;
          white-space: nowrap;
        }

        .theme-toggle {
          background: rgba(251, 191, 36, 0.1);
          border: 1px solid rgba(251, 191, 36, 0.3);
          cursor: pointer;
          display: flex;
          align-items: center;
          padding: 8px;
          border-radius: 50%;
        }
      `}</style>

      <Link href="/home" className="logo">MOHAMED</Link>

      <div className="nav-links">
        <div className="brightness-control" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginRight: '5px' }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
          <input
            type="range"
            min="30"
            max="100"
            value={brightness}
            onChange={(e) => setBrightness(parseInt(e.target.value))}
            style={{
              width: '50px',
              cursor: 'pointer',
              accentColor: '#fbbf24'
            }}
            title="Brightness Control"
          />
        </div>
        <Link href="/home" className="btn nav-link">الرئيسية</Link>
        <Link href="/offers" className="btn nav-link">العروض</Link>
        <Link href="/orders" className="btn order-btn">إطلب أوردر ✨</Link>

        <button className="btn theme-toggle" onClick={toggleTheme} style={{ marginLeft: '5px' }}>
          {theme === 'dark' ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
            </svg>
          )}
        </button>
      </div>
    </nav>
  );
}
