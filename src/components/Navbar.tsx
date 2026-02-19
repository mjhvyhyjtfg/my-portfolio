'use client';

import React from 'react';
import Link from 'next/link';
import { useTheme } from '@/components/ThemeProvider';

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();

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
          transition: color 0.2s;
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
          color: white;
          padding: 8px 18px;
          border-radius: 20px;
          font-weight: 700;
          font-size: 0.9rem;
          transition: transform 0.2s;
          text-decoration: none;
          white-space: nowrap;
        }

        .order-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 10px rgba(251, 191, 36, 0.3);
        }

        .theme-toggle {
          background: none;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          padding: 5px;
          border-radius: 50%;
          transition: background 0.2s;
        }

        .theme-toggle:hover {
          background: ${theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)'};
        }
      `}</style>

      <Link href="/home" className="logo">MOHAMED</Link>

      <div className="nav-links">
        <Link href="/home" className="nav-link">الرئيسية</Link>
        <Link href="/photography" className="nav-link">Photographer</Link>
        <Link href="/orders" className="order-btn">إطلب أوردر</Link>

        <button className="theme-toggle" onClick={toggleTheme}>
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
