'use client';

import React from 'react';
import Navbar from '@/components/Navbar';
import { useTheme } from '@/components/ThemeProvider';

export default function Projects() {
    const { theme } = useTheme();

    const dummyProjects = [
        { id: 1, title: "Urban Sunset", category: "Photography", year: "2024", type: "photo" },
        { id: 2, title: "Mountain Echo", category: "Videography", year: "2023", type: "video" },
        { id: 3, title: "Portrait Session", category: "Photography", year: "2024", type: "photo" },
        { id: 4, title: "City Lights", category: "Photography", year: "2024", type: "photo" },
    ];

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

            <main className="container" style={{ paddingTop: 'var(--space-lg)' }}>
                <header style={{ marginBottom: 'var(--space-lg)' }}>
                    <h1 style={{ fontSize: '3rem', marginBottom: 'var(--space-sm)', color: '#fbbf24' }}>Photographer</h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem' }}>
                        Explore a curated collection of photography and videography work.
                    </p>
                </header>

                <section className="gallery-grid" style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                    gap: 'var(--space-sm)',
                    paddingBottom: 'var(--space-xl)'
                }}>
                    {dummyProjects.map((project) => (
                        <div key={project.id} className="glass-card animate-fade-in" style={{
                            borderRadius: '20px',
                            overflow: 'hidden',
                            display: 'flex',
                            flexDirection: 'column',
                            background: theme === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.02)',
                            border: theme === 'dark' ? '1px solid rgba(255,255,255,0.1)' : '1px solid #eee'
                        }}>
                            <div style={{
                                height: '300px',
                                background: '#111',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                position: 'relative'
                            }}>
                                {project.type === 'video' && (
                                    <div style={{
                                        background: 'rgba(255,255,255,0.1)',
                                        padding: '10px 20px',
                                        borderRadius: '30px',
                                        backdropFilter: 'blur(5px)',
                                        fontSize: '0.8rem',
                                        fontWeight: '600',
                                        position: 'absolute',
                                        top: '20px',
                                        right: '20px'
                                    }}>
                                        VIDEO
                                    </div>
                                )}
                                <span style={{ color: '#333' }}>Project Preview</span>
                            </div>
                            <div style={{ padding: 'var(--space-md)' }}>
                                <h3 style={{ fontSize: '1.25rem', marginBottom: '4px' }}>{project.title}</h3>
                                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                                    <span>{project.category}</span>
                                    <span>{project.year}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </section>
            </main>
        </div>
    );
}
