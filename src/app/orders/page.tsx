'use client';

import React, { useState } from 'react';
import { useTheme } from '@/components/ThemeProvider';
import { sendOrderEmail } from '@/app/actions/sendOrderEmail';

export default function OrdersPage() {
  const { theme } = useTheme();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    type: 'photo',
    details: ''
  });
  const [status, setStatus] = useState<null | 'loading' | 'success' | 'error'>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    const result = await sendOrderEmail(formData);

    if (result.success) {
      setStatus('success');
      setFormData({ name: '', phone: '', type: 'photo', details: '' });
    } else {
      setStatus('error');
      console.error('Submission failed:', result.error);
    }
  };

  return (
    <main className="container" style={{ paddingTop: 'var(--space-lg)', minHeight: '100vh' }}>
      <style jsx>{`
        .order-card {
          max-width: 600px;
          margin: 0 auto;
          padding: 2.5rem 1.5rem;
          border-radius: 30px;
          border: 1.5px solid #fbbf24;
          background: ${theme === 'dark' ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.02)'};
          backdrop-filter: blur(15px);
          transition: all 0.5s ease;
        }

        @media (max-width: 480px) {
          .order-card {
            padding: 2rem 1rem;
            border-radius: 20px;
          }
          h1 {
            font-size: 1.5rem;
          }
          label {
            font-size: 0.9rem;
          }
          input, select, textarea {
            padding: 10px 15px;
            font-size: 0.9rem;
          }
        }

        h1 {
          color: #fbbf24;
          text-align: center;
          margin-bottom: 2rem;
          font-family: 'Outfit', sans-serif;
        }

        .form-group {
          margin-bottom: 1.5rem;
        }

        label {
          display: block;
          margin-bottom: 8px;
          font-weight: 600;
          color: ${theme === 'dark' ? 'white' : '#333'};
        }

        input, select, textarea {
          width: 100%;
          padding: 12px 20px;
          border-radius: 15px;
          border: 1px solid ${theme === 'dark' ? 'rgba(255,255,255,0.1)' : '#ddd'};
          background: ${theme === 'dark' ? 'rgba(255,255,255,0.05)' : 'white'};
          color: ${theme === 'dark' ? 'white' : '#111'};
          font-size: 1rem;
          outline: none;
        }

        input:focus, select:focus, textarea:focus {
          border-color: #fbbf24;
        }

        .submit-btn {
          width: 100%;
          padding: 15px;
          background: #fbbf24;
          color: white;
          border: none;
          border-radius: 30px;
          font-weight: 700;
          font-size: 1.1rem;
          cursor: pointer;
          transition: all 0.3s;
          margin-top: 1rem;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .submit-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 15px rgba(251, 191, 36, 0.4);
        }

        .submit-btn:disabled {
          background: #ccc;
          cursor: not-allowed;
          transform: none;
          box-shadow: none;
        }

        .success-msg {
          color: #10b981;
          text-align: center;
          margin-top: 1rem;
          font-weight: 600;
        }

        .error-msg {
          color: #ef4444;
          text-align: center;
          margin-top: 1rem;
          font-weight: 600;
        }
      `}</style>

      <div className="order-card">
        <h1>إطلب الأوردر الخاص بك</h1>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>الأسم بالكامل</label>
            <input
              type="text"
              placeholder="أدخل اسمك"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label>رقم الموبايل</label>
            <input
              type="tel"
              placeholder="01xxxxxxxxx"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label>نوع الخدمة</label>
            <select
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
            >
              <option value="photo (تصوير فوتوغرافي)">تصوير فوتوغرافي (Photo)</option>
              <option value="video (تصوير فديو)">تصوير فديو (Video)</option>
              <option value="both (كلاهما)">كلاهما (Both)</option>
            </select>
          </div>

          <div className="form-group">
            <label>تفاصيل إضافية</label>
            <textarea
              rows={4}
              placeholder="اشرح لنا ما تحتاجه..."
              value={formData.details}
              onChange={(e) => setFormData({ ...formData, details: e.target.value })}
            ></textarea>
          </div>

          <button
            type="submit"
            className="submit-btn"
            disabled={status === 'loading'}
          >
            {status === 'loading' ? 'جاري الإرسال...' : 'إرسال الطلب'}
          </button>

          {status === 'success' && (
            <p className="success-msg">تم إرسال طلبك بنجاح! سنتواصل معك قريباً.</p>
          )}

          {status === 'error' && (
            <p className="error-msg">حدث خطأ أثناء الإرسال. تأكد من إعدادات البريد الإلكتروني.</p>
          )}
        </form>
      </div>
    </main>
  );
}
