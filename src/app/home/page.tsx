'use client';

import React from 'react';
import Navbar from '@/components/Navbar';
import { useTheme } from '@/components/ThemeProvider';
import { supabase } from '@/lib/supabase';

interface Project {
    id: string;
    title: string;
    description: string;
    image_url: string;
    category: string;
}

export default function Home() {
    const { theme } = useTheme();
    const [projects, setProjects] = React.useState<Project[]>([]);
    const [loading, setLoading] = React.useState(true);
    const [isAdmin, setIsAdmin] = React.useState(false);
    const [showAddForm, setShowAddForm] = React.useState(false);
    const [newProject, setNewProject] = React.useState({
        title: '',
        description: '',
        image_url: '',
        category: 'Photography'
    });

    React.useEffect(() => {
        fetchProjects();
    }, []);

    async function fetchProjects() {
        setLoading(true);
        const { data, error } = await supabase
            .from('projects')
            .select('*')
            .order('created_at', { ascending: false });
        if (data) setProjects(data);
        setLoading(false);
    }

    const toggleAdmin = () => {
        if (!isAdmin) {
            const pass = prompt('أدخل كلمة المرور لتفعيل وضع الأدمن:');
            if (pass === '1234') setIsAdmin(true);
            else alert('كلمة مرور خاطئة');
        } else {
            setIsAdmin(false);
        }
    };

    async function handleAddProject(e: React.FormEvent) {
        e.preventDefault();
        const { error } = await supabase.from('projects').insert([newProject]);
        if (!error) {
            setNewProject({ title: '', description: '', image_url: '', category: 'Photography' });
            setShowAddForm(false);
            fetchProjects();
        } else {
            alert('خطأ: ' + error.message);
        }
    }

    async function handleDeleteProject(id: string) {
        if (confirm('حذف هذا العمل؟')) {
            const { error } = await supabase.from('projects').delete().eq('id', id);
            if (!error) fetchProjects();
        }
    }

    return (
        <div className={`page-container ${theme}`} style={{ minHeight: '100vh', transition: 'all 0.5s ease' }}>
            <Navbar />
            <style jsx>{`
                .admin-toggle-btn { position: fixed; bottom: 20px; left: 20px; z-index: 1000; opacity: 0.3; }
                .admin-toggle-btn:hover { opacity: 1; }
                .add-project-form { max-width: 600px; margin: 2rem auto; padding: 2rem; border-radius: 20px; border: 1px solid #fbbf24; background: var(--card-bg); }
                input, textarea { width: 100%; padding: 12px; margin-bottom: 10px; border-radius: 10px; border: 1px solid var(--glass-border); background: rgba(255,255,255,0.05); color: var(--fg-color); }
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
                        color: 'var(--fg-color)'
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
                        <a href="/offers" className="btn glass" style={{
                            padding: '1rem 2.5rem',
                            display: 'inline-block',
                            fontWeight: '700',
                            fontSize: '1.2rem',
                            border: '2px solid #fbbf24',
                            borderRadius: '30px',
                            background: theme === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(251, 191, 36, 0.1)',
                            color: '#fbbf24',
                            textTransform: 'uppercase',
                            letterSpacing: '1px'
                        }}>
                            عرض العروض المتاحة ✨
                        </a>
                    </div>
                </section>

                <section id="gallery" style={{ paddingBottom: 'var(--space-xl)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-md)' }}>
                        <h2 style={{ fontSize: '2.5rem' }}>Latest Work</h2>
                        {isAdmin && (
                            <button className="btn" onClick={() => setShowAddForm(!showAddForm)} style={{ background: '#fbbf24', color: '#000', padding: '8px 15px', borderRadius: '15px' }}>
                                {showAddForm ? 'إلغاء' : '+ إضافة عمل جديد'}
                            </button>
                        )}
                    </div>

                    {isAdmin && showAddForm && (
                        <div className="add-project-form animate-fade-in">
                            <form onSubmit={handleAddProject}>
                                <input placeholder="عنوان المشروع" value={newProject.title} onChange={e => setNewProject({ ...newProject, title: e.target.value })} required />
                                <input placeholder="رابط الصورة (URL)" value={newProject.image_url} onChange={e => setNewProject({ ...newProject, image_url: e.target.value })} required />
                                <input placeholder="التصنيف (مثلاً: Photography / 2024)" value={newProject.category} onChange={e => setNewProject({ ...newProject, category: e.target.value })} required />
                                <textarea placeholder="وصف مقتصر" value={newProject.description} onChange={e => setNewProject({ ...newProject, description: e.target.value })} />
                                <button type="submit" className="btn" style={{ width: '100%', background: '#fbbf24', color: '#000', padding: '12px', borderRadius: '12px' }}>نشر العمل الآن</button>
                            </form>
                        </div>
                    )}

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                        gap: 'var(--space-md)'
                    }}>
                        {loading ? <p>جاري تحميل الأعمال...</p> : projects.map((project) => (
                            <div key={project.id} className="glass-card animate-fade-in" style={{
                                height: 'auto',
                                minHeight: '400px',
                                display: 'flex',
                                flexDirection: 'column'
                            }}>
                                <div style={{
                                    height: '250px',
                                    background: project.image_url ? `url(${project.image_url})` : '#111',
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center',
                                    width: '100%',
                                    borderRadius: '15px',
                                    marginBottom: '1rem'
                                }}></div>
                                <div style={{ flex: 1 }}>
                                    <h3 style={{ fontSize: '1.4rem', color: '#fbbf24', marginBottom: '8px' }}>{project.title}</h3>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '10px' }}>{project.category}</p>
                                    <p style={{ fontSize: '0.95rem', opacity: 0.8 }}>{project.description}</p>
                                </div>
                                {isAdmin && (
                                    <button className="btn" onClick={() => handleDeleteProject(project.id)} style={{ background: '#ef4444', color: '#fff', marginTop: '1rem', width: '100%', borderRadius: '10px', padding: '8px' }}>حذف العمل</button>
                                )}
                            </div>
                        ))}
                    </div>
                </section>
            </main>

            <button className="btn admin-toggle-btn" onClick={toggleAdmin} style={{ background: isAdmin ? '#fbbf24' : '#333', color: isAdmin ? '#000' : '#fff', padding: '10px', borderRadius: '15px' }}>
                {isAdmin ? 'إغلاق الأدمن' : 'وضع الأدمن 🔒'}
            </button>
        </div>
    );
}
