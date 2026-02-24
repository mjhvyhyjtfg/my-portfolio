'use client';

import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import Navbar from '@/components/Navbar';
import { useTheme } from '@/components/ThemeProvider';
import { useRouter } from 'next/navigation';

interface Offer {
    id: string;
    title: string;
    description: string;
    price: string;
    type: string;
    category: string;
}

export default function AdminDashboard() {
    const { theme } = useTheme();
    const router = useRouter();
    const [offers, setOffers] = useState<Offer[]>([]);
    const [newOffer, setNewOffer] = useState({
        title: '',
        description: '',
        price: '',
        type: 'فوتوغرافي',
        category: ''
    });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchOffers();
    }, []);

    async function fetchOffers() {
        const { data, error } = await supabase
            .from('offers')
            .select('*')
            .order('created_at', { ascending: false });
        if (data) setOffers(data);
    }

    async function handleAddOffer(e: React.FormEvent) {
        e.preventDefault();
        if (!newOffer.category.trim()) {
            alert('يرجى تحديد القسم (مثلاً: أفراح، سيشن، أعياد ميلاد)');
            return;
        }

        setLoading(true);
        const { error } = await supabase
            .from('offers')
            .insert([newOffer]);

        if (!error) {
            setNewOffer({ title: '', description: '', price: '', type: 'فوتوغرافي', category: '' });
            fetchOffers();
        } else {
            alert('حدث خطأ أثناء إضافة العرض. تأكد من إضافة عمود category في Supabase');
            console.error(error);
        }
        setLoading(false);
    }

    async function handleDeleteOffer(id: string) {
        if (confirm('هل أنت متأكد من حذف هذا العرض؟')) {
            const { error } = await supabase
                .from('offers')
                .delete()
                .eq('id', id);

            if (!error) {
                fetchOffers();
            } else {
                alert('حدث خطأ أثناء الحذف');
            }
        }
    }

    return (
        <div className={`page-container ${theme}`} style={{ minHeight: '100vh', transition: 'all 0.5s ease' }}>
            <Navbar />
            <style jsx>{`
                .admin-container {
                    padding: 2rem;
                    max-width: 800px;
                    margin: 0 auto;
                }
                .form-card {
                    background: ${theme === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.02)'};
                    padding: 2rem;
                    border-radius: 20px;
                    border: 1px solid #fbbf24;
                    margin-bottom: 3rem;
                }
                .input-group {
                    margin-bottom: 1rem;
                }
                input, textarea, select {
                    width: 100%;
                    padding: 12px;
                    border-radius: 10px;
                    border: 1px solid ${theme === 'dark' ? 'rgba(255,255,255,0.1)' : '#ddd'};
                    background: ${theme === 'dark' ? '#222' : '#fff'};
                    color: ${theme === 'dark' ? '#fff' : '#000'};
                    outline: none;
                }
                input:focus { border-color: #fbbf24; }
                .btn-add {
                    background: #fbbf24;
                    color: #000;
                    padding: 12px;
                    border: none;
                    border-radius: 12px;
                    font-weight: bold;
                    cursor: pointer;
                    width: 100%;
                    transition: transform 0.2s;
                }
                .btn-add:hover { transform: translateY(-2px); }
                .offer-list-item {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 1.2rem;
                    background: ${theme === 'dark' ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.01)'};
                    border-radius: 12px;
                    margin-bottom: 0.8rem;
                    border: 1px solid ${theme === 'dark' ? 'rgba(255,255,255,0.05)' : '#eee'};
                }
                .category-badge {
                    background: rgba(251, 191, 36, 0.2);
                    color: #fbbf24;
                    padding: 2px 8px;
                    border-radius: 6px;
                    font-size: 0.8rem;
                    margin-right: 10px;
                }
                .btn-delete {
                    background: #ef4444;
                    color: white;
                    border: none;
                    padding: 6px 15px;
                    border-radius: 8px;
                    cursor: pointer;
                }
            `}</style>

            <div className="admin-container">
                <h1 style={{ color: '#fbbf24', textAlign: 'center', marginBottom: '2rem' }}>لوحة تحكم العروض والمربعات</h1>

                <div className="form-card">
                    <h2 style={{ marginBottom: '1.5rem', fontSize: '1.2rem' }}>إضافة عرض وقسم جديد</h2>
                    <form onSubmit={handleAddOffer}>
                        <div className="input-group">
                            <input
                                type="text"
                                placeholder="عنوان العرض (مثلاً: سيشن عريس وعروسة)"
                                value={newOffer.title}
                                onChange={e => setNewOffer({ ...newOffer, title: e.target.value })}
                                required
                            />
                        </div>
                        <div className="input-group">
                            <input
                                type="text"
                                placeholder="اسم القسم / الخانة (مثلاً: أفراح، سيشن، خطوبة)"
                                value={newOffer.category}
                                onChange={e => setNewOffer({ ...newOffer, category: e.target.value })}
                                required
                            />
                        </div>
                        <div className="input-group">
                            <textarea
                                rows={3}
                                placeholder="وصف العرض بالتفصيل"
                                value={newOffer.description}
                                onChange={e => setNewOffer({ ...newOffer, description: e.target.value })}
                                required
                            />
                        </div>
                        <div className="input-group">
                            <input
                                type="text"
                                placeholder="السعر"
                                value={newOffer.price}
                                onChange={e => setNewOffer({ ...newOffer, price: e.target.value })}
                                required
                            />
                        </div>
                        <div className="input-group">
                            <select
                                value={newOffer.type}
                                onChange={e => setNewOffer({ ...newOffer, type: e.target.value })}
                            >
                                <option value="فوتوغرافي">فوتوغرافي</option>
                                <option value="فيديو">فيديو</option>
                                <option value="كامل">عرض كامل</option>
                            </select>
                        </div>
                        <button type="submit" className="btn-add" disabled={loading}>
                            {loading ? 'جاري الحفظ...' : 'إضافة العرض وتثبيته في القسم'}
                        </button>
                    </form>
                </div>

                <div className="offers-list">
                    <h2 style={{ marginBottom: '1rem' }}>العروض المضافة حالياً</h2>
                    {offers.map(offer => (
                        <div key={offer.id} className="offer-list-item">
                            <div>
                                <span className="category-badge">{offer.category}</span>
                                <strong style={{ color: '#fbbf24' }}>{offer.title}</strong>
                                <span style={{ marginLeft: '10px', fontSize: '0.9rem', opacity: 0.7 }}>({offer.price})</span>
                            </div>
                            <button onClick={() => handleDeleteOffer(offer.id)} className="btn-delete">حذف</button>
                        </div>
                    ))}
                    {offers.length === 0 && <p style={{ textAlign: 'center', opacity: 0.5 }}>لا توجد عروض مضافة بعد.</p>}
                </div>
            </div>
        </div>
    );
}
