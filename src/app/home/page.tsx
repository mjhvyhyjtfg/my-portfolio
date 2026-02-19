'use client';

import React from 'react';
import Navbar from '@/components/Navbar';
import { useTheme } from '@/components/ThemeProvider';

export default function Home() {
    const { theme } = useTheme();

    return (
        <div className={`page-container ${theme}`} style={{ minHeight: '100vh', transition: 'all 0.5s ease' }}>
            <Navbar />
            <style jsx>{`
        .page-container.light {
          background-color: #ffffff;
          color: #111111;
        }
        .page-container.dark {
          background-color: #050505;
          color: #ffffff;
        }
      `}</style>

            <main className="container">
                <section style={{
                    minHeight: '80vh',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    textAlign: 'center',
                    padding: 'var(--space-xl) 0'
                }}>
                    <h1 className="hero-text animate-fade-in" style={{
                        fontSize: 'clamp(3rem, 10vw, 6rem)',
                        marginBottom: 'var(--space-sm)',
                        color: 'inherit'
                    }}>
                        Capturing <br /> Pure Moments.
                    </h1>
                    <p className="animate-fade-in" style={{
                        fontSize: '1.2rem',
                        color: 'var(--text-secondary)',
                        maxWidth: '600px',
                        animationDelay: '0.2s'
                    }}>
                        Professional photography and videography services. Exploring the world through a lens, one project at a time.
                    </p>

                    <div className="animate-fade-in" style={{ marginTop: 'var(--space-md)', animationDelay: '0.4s' }}>
                        <a href="/photography" className="glass" style={{
                            padding: '1rem 2.5rem',
                            display: 'inline-block',
                            fontWeight: '600',
                            fontSize: '1rem',
                            border: '1.5px solid #fbbf24',
                            borderRadius: '30px',
                            background: theme === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'
                        }}>
                            View Photographer
                        </a>
                    </div>
                </section>

                <section id="gallery" style={{ paddingBottom: 'var(--space-xl)' }}>
                    <h2 style={{ fontSize: '2.5rem', marginBottom: 'var(--space-md)' }}>Latest Work</h2>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                        gap: 'var(--space-md)'
                    }}>
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="glass-card" style={{
                                height: '450px',
                                borderRadius: '16px',
                                overflow: 'hidden',
                                background: theme === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.02)',
                                border: theme === 'dark' ? '1px solid rgba(255,255,255,0.1)' : '1px solid #eee'
                            }}>
                                <div style={{ height: '70%', background: '#111', width: '100%' }}></div>
                                <div style={{ padding: 'var(--space-sm)' }}>
                                    <h3 style={{ fontSize: '1.2rem', marginBottom: '4px' }}>Work {i}</h3>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Photography / 2024</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </main>
        </div>
    );
}
