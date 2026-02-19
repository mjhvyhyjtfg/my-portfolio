'use server';

import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendOrderEmail(formData: {
    name: string;
    phone: string;
    type: string;
    details: string;
}) {
    const notifyEmail = process.env.NOTIFY_EMAIL || 'mohamed@example.com';

    try {
        const { data, error } = await resend.emails.send({
            from: 'Portfolio Orders <onboarding@resend.dev>',
            to: [notifyEmail],
            subject: `طلب جديد من: ${formData.name}`,
            html: `
        <div style="font-family: sans-serif; padding: 20px; border: 1px solid #fbbf24; border-radius: 10px;">
          <h2 style="color: #fbbf24;">تم استلام طلب جديد!</h2>
          <p><strong>الأسم:</strong> ${formData.name}</p>
          <p><strong>رقم الهاتف:</strong> ${formData.phone}</p>
          <p><strong>نوع الخدمة:</strong> ${formData.type}</p>
          <p><strong>التفاصيل:</strong></p>
          <div style="background: #f9f9f9; padding: 15px; border-radius: 5px;">
            ${formData.details || 'لا توجد تفاصيل إضافية'}
          </div>
        </div>
      `,
        });

        if (error) {
            console.error('Email Error:', error);
            return { success: false, error: error.message };
        }

        return { success: true, data };
    } catch (err) {
        console.error('Email Catch Error:', err);
        return { success: false, error: 'Failed to send email' };
    }
}
