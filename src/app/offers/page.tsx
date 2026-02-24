'use client';

import React, { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import { useTheme } from '@/components/ThemeProvider';
import { supabase } from '@/lib/supabase';

interface Offer {
    id: string;
    title: string;
    description: string;
    price: string;
    type: string;
    category: string;
}

export default function OffersPage() {
    const { theme } = useTheme();
    const [offers, setOffers] = useState<Offer[]>([]);
    const [categories, setCategories] = useState<string[]>([]);
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    // Admin States
    const [isAdmin, setIsAdmin] = useState(false);
    const [showAddForm, setShowAddForm] = useState(false);
    const [newOffer, setNewOffer] = useState({
        title: '',
        description: '',
        price: '',
        type: 'فوتوغرافي',
        category: ''
    });

    useEffect(() => {
        fetchOffers();
    }, []);

    async function fetchOffers() {
        setLoading(true);
        const { data, error } = await supabase
            .from('offers')
            .select('*')
            .order('created_at', { ascending: false });

        if (!error && data) {
            setOffers(data);
            const uniqueCats = Array.from(new Set(data.map((o: Offer) => o.category)));
            setCategories(uniqueCats as string[]);
        }
        setLoading(false);
    }

    async function handleAddOffer(e: React.FormEvent) {
        e.preventDefault();
        const { error } = await supabase.from('offers').insert([newOffer]);
        if (!error) {
            setNewOffer({ title: '', description: '', price: '', type: 'فوتوغرافي', category: selectedCategory || '' });
            setShowAddForm(false);
            fetchOffers();
        } else {
            if (error.code === '42P01') {
                alert('خطأ: جدول العروض غير موجود في قاعدة البيانات! يرجى تنفيذ كود SQL في موقع Supabase لإنشاء الجدول.');
            } else {
                alert(`حدث خطأ: ${error.message}`);
            }
            console.error('Supabase Error:', error);
        }
    }

    async function handleDeleteOffer(id: string) {
        if (confirm('هل أنت متأكد من حذف هذا العرض؟')) {
            const { error } = await supabase.from('offers').delete().eq('id', id);
            if (!error) fetchOffers();
        }
    }

    const toggleAdmin = () => {
        if (!isAdmin) {
            const pass = prompt('أدخل كلمة المرور لتفعيل وضع الأدمن:');
            if (pass === '1234') { // Default password
                setIsAdmin(true);
            } else {
                alert('كلمة مرور خاطئة');
            }
        } else {
            setIsAdmin(false);
        }
    };

    const filteredOffers = selectedCategory
        ? offers.filter(o => o.category === selectedCategory)
        : [];

    return (
        <div className={`page-container ${theme}`} style={{ minHeight: '100vh', transition: 'all 0.5s ease' }}>
            <Navbar />
            <style jsx>{`
                .category-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 1.5rem; padding: 2rem 0; }
                .category-card {
                    padding: 3rem 2rem; border-radius: 25px; border: 2px solid #fbbf24;
                    background: var(--card-bg);
                    display: flex; flex-direction: column; align-items: center; cursor: pointer; transition: all 0.3s ease; text-align: center;
                }
                .category-card:hover { transform: scale(1.03); background: rgba(251, 191, 36, 0.1); }
                .offer-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 2rem; padding: 2rem 0; }
                .offer-card {
                    padding: 2.5rem; border-radius: 30px; border: 1.5px solid #fbbf24;
                    background: var(--card-bg);
                    position: relative;
                }
                .admin-controls { margin-bottom: 2rem; display: flex; gap: 10px; justify-content: center; }
                .btn { padding: 10px 20px; border-radius: 15px; border: none; font-weight: bold; }
                .btn-primary { background: #fbbf24; color: #000; }
                .btn-danger { background: #f44336; color: white; margin-top: 1rem; width: 100%; }
                .add-form { 
                    background: var(--card-bg); 
                    padding: 2rem; border-radius: 20px; border: 1px solid #fbbf24; margin-bottom: 2rem; 
                }
                .input-group { margin-bottom: 10px; }
                input, textarea, select { width: 100%; padding: 10px; border-radius: 8px; border: 1px solid #ddd; }
                .admin-toggle-fixed { position: fixed; bottom: 20px; left: 20px; z-index: 1000; opacity: 0.5; }
                .admin-toggle-fixed:hover { opacity: 1; }
            `}</style>

            <main className="container" style={{ paddingTop: '3rem', paddingBottom: '5rem' }}>
                <header style={{ textAlign: 'center', marginBottom: '3rem' }}>
                    <h1 style={{ fontSize: '3rem', color: '#fbbf24', marginBottom: '1rem' }}>
                        {selectedCategory ? selectedCategory : 'العروض المتاحة'}
                    </h1>
                </header>

                {isAdmin && (
                    <div className="admin-controls">
                        <button className="btn btn-primary" onClick={() => {
                            setShowAddForm(!showAddForm);
                            setNewOffer({ ...newOffer, category: selectedCategory || '' });
                        }}>
                            {showAddForm ? 'إلغاء' : '+ إضافة عرض جديد'}
                        </button>
                    </div>
                )}

                {isAdmin && showAddForm && (
                    <div className="add-form">
                        <form onSubmit={handleAddOffer}>
                            <div className="input-group">
                                <input placeholder="العنوان" value={newOffer.title} onChange={e => setNewOffer({ ...newOffer, title: e.target.value })} required />
                            </div>
                            <div className="input-group">
                                <input placeholder="القسم (مثلاً: أفراح)" value={newOffer.category} onChange={e => setNewOffer({ ...newOffer, category: e.target.value })} required />
                            </div>
                            <div className="input-group">
                                <textarea placeholder="الوصف" value={newOffer.description} onChange={e => setNewOffer({ ...newOffer, description: e.target.value })} required />
                            </div>
                            <div className="input-group">
                                <input placeholder="السعر" value={newOffer.price} onChange={e => setNewOffer({ ...newOffer, price: e.target.value })} required />
                            </div>
                            <button className="btn btn-primary" type="submit">نشر العرض الآن</button>
                        </form>
                    </div>
                )}

                {loading ? <p style={{ textAlign: 'center' }}>جاري التحميل...</p> : !selectedCategory ? (
                    <div className="category-grid">
                        {categories.map((cat) => (
                            <div key={cat} className="btn category-card" onClick={() => setSelectedCategory(cat)}>
                                <span style={{ fontSize: '2.5rem' }}>📦</span>
                                <h3 style={{ fontSize: '1.5rem', color: '#fbbf24', marginTop: '10px' }}>{cat}</h3>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div>
                        <button className="btn" style={{ background: 'transparent', border: '1px solid #fbbf24', color: '#fbbf24', marginBottom: '1rem' }} onClick={() => setSelectedCategory(null)}>← العودة للأقسام</button>
                        <div className="offer-grid">
                            {filteredOffers.map((offer) => (
                                <div key={offer.id} className="offer-card">
                                    <h3 style={{ color: '#fbbf24' }}>{offer.title}</h3>
                                    <p style={{ opacity: 0.8, fontSize: '0.9rem', margin: '15px 0' }}>{offer.description}</p>
                                    <strong style={{ fontSize: '1.2rem' }}>{offer.price}</strong>
                                    {isAdmin && (
                                        <button className="btn btn-danger" onClick={() => handleDeleteOffer(offer.id)}>حذف العرض</button>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </main>

            <button className="btn admin-toggle-fixed" style={{ background: isAdmin ? '#fbbf24' : '#333', color: isAdmin ? '#000' : '#fff' }} onClick={toggleAdmin}>
                {isAdmin ? 'إغلاق وضع الأدمن' : 'وضع الأدمن 🔒'}
            </button>
        </div>
    );
}
