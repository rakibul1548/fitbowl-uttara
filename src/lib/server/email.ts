import nodemailer from 'nodemailer';
import { Order } from '@/types/database';

export const DEFAULT_NOTIFICATION_EMAIL =
  process.env.ORDER_NOTIFICATION_EMAIL || 'rakibul122601@gmail.com';

export interface EmailSendResult {
  sent: boolean;
  provider: 'resend' | 'gmail-smtp' | 'unconfigured';
  recipient: string;
  error?: string;
}

function escapeHtml(input: string): string {
  return String(input || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function getEmailProviderStatus(): {
  configured: boolean;
  provider: 'resend' | 'gmail-smtp' | 'unconfigured';
} {
  if (process.env.RESEND_API_KEY) {
    return { configured: true, provider: 'resend' };
  }
  const smtpPass = process.env.GMAIL_APP_PASSWORD || process.env.SMTP_PASS;
  if (smtpPass) {
    return { configured: true, provider: 'gmail-smtp' };
  }
  return { configured: false, provider: 'unconfigured' };
}

function buildOrderEmailHtml(order: Order): string {
  const itemsRows = (order.items || [])
    .map((item) => {
      const addOnsText =
        item.add_ons && item.add_ons.length > 0
          ? `<div style="font-size:12px;color:#226B3A;margin-top:2px;">+ ${item.add_ons
              .map((a) => `${escapeHtml(a.name)} (৳${a.price})`)
              .join(', ')}</div>`
          : '';
      return `
        <tr>
          <td style="padding:10px 12px;border-bottom:1px solid #E6E2D6;">
            <strong style="color:#173E26;">${escapeHtml(item.product_name)}</strong>
            ${addOnsText}
          </td>
          <td style="padding:10px 12px;border-bottom:1px solid #E6E2D6;text-align:center;">${item.quantity}</td>
          <td style="padding:10px 12px;border-bottom:1px solid #E6E2D6;text-align:right;font-weight:bold;color:#173E26;">৳${item.total_price}</td>
        </tr>
      `;
    })
    .join('');

  const dhakaTime = new Date(order.created_at).toLocaleString('en-US', {
    timeZone: 'Asia/Dhaka',
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  const cleanPhone = order.customer_phone.replace(/[^0-9]/g, '');
  const waPhone = cleanPhone.startsWith('88') ? cleanPhone : `88${cleanPhone}`;

  return `
  <div style="font-family:'Segoe UI',Arial,sans-serif;background-color:#FAF6EC;padding:24px;color:#173E26;">
    <div style="max-width:600px;margin:0 auto;background:#FFFFFF;border-radius:20px;border:1px solid #E6E2D6;overflow:hidden;">
      <div style="background:#173E26;padding:22px 28px;color:#FFFFFF;">
        <div style="font-size:11px;letter-spacing:2px;color:#A3CF45;font-weight:bold;text-transform:uppercase;">FITBOWL – UTTARA</div>
        <h1 style="margin:6px 0 0;font-size:22px;">New Order Received: #${escapeHtml(order.order_number)}</h1>
        <p style="margin:4px 0 0;font-size:12px;color:#DDE8DF;">${escapeHtml(dhakaTime)} (Dhaka Time)</p>
      </div>

      <div style="padding:24px 28px;">
        <div style="background:#FAF6EC;border:1px solid #E6E2D6;border-radius:14px;padding:16px;margin-bottom:20px;">
          <h3 style="margin:0 0 10px;font-size:13px;text-transform:uppercase;color:#226B3A;">Customer & Delivery Details</h3>
          <p style="margin:4px 0;font-size:14px;"><strong>Name:</strong> ${escapeHtml(order.customer_name)}</p>
          <p style="margin:4px 0;font-size:14px;"><strong>Phone:</strong> <a href="tel:${escapeHtml(order.customer_phone)}" style="color:#226B3A;font-weight:bold;">${escapeHtml(order.customer_phone)}</a> &nbsp;|&nbsp; <a href="https://wa.me/${waPhone}" style="color:#25D366;font-weight:bold;">WhatsApp</a></p>
          <p style="margin:4px 0;font-size:14px;"><strong>Sector / Area:</strong> ${escapeHtml(order.delivery_area)}</p>
          <p style="margin:4px 0;font-size:14px;"><strong>Address:</strong> ${escapeHtml(order.delivery_address)}</p>
          ${
            order.notes
              ? `<p style="margin:8px 0 0;font-size:13px;color:#8B5A00;background:#FFF7DF;padding:8px 10px;border-radius:8px;"><strong>Note:</strong> ${escapeHtml(order.notes)}</p>`
              : ''
          }
        </div>

        <h3 style="margin:0 0 10px;font-size:13px;text-transform:uppercase;color:#226B3A;">Ordered Items</h3>
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          <thead>
            <tr style="background:#E5F0DC;color:#173E26;text-align:left;font-size:12px;">
              <th style="padding:8px 12px;">Item</th>
              <th style="padding:8px 12px;text-align:center;">Qty</th>
              <th style="padding:8px 12px;text-align:right;">Price</th>
            </tr>
          </thead>
          <tbody>
            ${itemsRows}
          </tbody>
        </table>

        <div style="margin-top:16px;padding-top:12px;border-top:2px solid #E6E2D6;font-size:14px;">
          <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
            <span style="color:#4E5A4F;">Subtotal:</span>
            <strong>৳${order.subtotal}</strong>
          </div>
          <div style="display:flex;justify-content:space-between;margin-bottom:8px;">
            <span style="color:#4E5A4F;">Delivery Fee:</span>
            <strong>${order.delivery_fee <= 0 ? 'Free' : `৳${order.delivery_fee}`}</strong>
          </div>
          <div style="display:flex;justify-content:space-between;font-size:18px;color:#226B3A;font-weight:bold;">
            <span>Total Due (${escapeHtml(order.payment_method)}):</span>
            <span>৳${order.total_amount}</span>
          </div>
        </div>

        <div style="margin-top:24px;text-align:center;">
          <a href="https://fitbowl-uttara.vercel.app/admin/orders" style="display:inline-block;background:#226B3A;color:#FFFFFF;text-decoration:none;font-weight:bold;font-size:13px;padding:12px 26px;border-radius:999px;">
            Manage Order in Admin Panel →
          </a>
        </div>
      </div>
    </div>
  </div>`;
}

async function deliverEmail(
  recipient: string,
  subject: string,
  html: string,
  text: string
): Promise<EmailSendResult> {
  const to = recipient.trim() || DEFAULT_NOTIFICATION_EMAIL;

  // 1. Resend API (preferred for Vercel serverless)
  if (process.env.RESEND_API_KEY) {
    try {
      const fromEmail = process.env.RESEND_FROM_EMAIL || 'FITBOWL – UTTARA <onboarding@resend.dev>';
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [to],
          subject,
          html,
          text,
        }),
      });
      if (!res.ok) {
        const errBody = await res.text();
        console.error('Resend API error:', res.status, errBody);
        return { sent: false, provider: 'resend', recipient: to, error: errBody };
      }
      return { sent: true, provider: 'resend', recipient: to };
    } catch (err: any) {
      console.error('Resend send exception:', err);
      return { sent: false, provider: 'resend', recipient: to, error: err?.message || 'Resend failed' };
    }
  }

  // 2. Gmail SMTP via Nodemailer
  const smtpUser = process.env.GMAIL_USER || process.env.SMTP_USER || DEFAULT_NOTIFICATION_EMAIL;
  const smtpPass = process.env.GMAIL_APP_PASSWORD || process.env.SMTP_PASS;

  if (smtpPass) {
    try {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || 'smtp.gmail.com',
        port: Number(process.env.SMTP_PORT || 465),
        secure: true,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: `"FITBOWL – UTTARA" <${smtpUser}>`,
        to,
        subject,
        text,
        html,
      });

      return { sent: true, provider: 'gmail-smtp', recipient: to };
    } catch (err: any) {
      console.error('Gmail SMTP send error:', err);
      return {
        sent: false,
        provider: 'gmail-smtp',
        recipient: to,
        error: err?.message || 'SMTP delivery failed',
      };
    }
  }

  console.warn(
    `[Order Email Skipped] No RESEND_API_KEY or GMAIL_APP_PASSWORD configured. Target: ${to}`
  );
  return {
    sent: false,
    provider: 'unconfigured',
    recipient: to,
    error: 'Missing RESEND_API_KEY or GMAIL_APP_PASSWORD environment variable.',
  };
}

export async function sendOrderNotificationEmail(
  order: Order,
  recipientEmail?: string
): Promise<EmailSendResult> {
  const to = recipientEmail || DEFAULT_NOTIFICATION_EMAIL;
  const subject = `🥗 New Order #${order.order_number} (৳${order.total_amount}) — FITBOWL UTTARA`;
  const itemsText = (order.items || [])
    .map(
      (i) =>
        `- ${i.quantity}x ${i.product_name}${
          i.add_ons?.length ? ` (+ ${i.add_ons.map((a) => a.name).join(', ')})` : ''
        }: ৳${i.total_price}`
    )
    .join('\n');

  const deliveryLabel = order.delivery_fee <= 0 ? 'Free' : `৳${order.delivery_fee}`;
  const text = `New Order #${order.order_number} at FITBOWL – UTTARA\n\nCustomer: ${order.customer_name}\nPhone: ${order.customer_phone}\nArea: ${order.delivery_area}\nAddress: ${order.delivery_address}\n\nItems:\n${itemsText}\n\nSubtotal: ৳${order.subtotal}\nDelivery Fee: ${deliveryLabel}\nTotal Due (COD): ৳${order.total_amount}\n\nManage order: https://fitbowl-uttara.vercel.app/admin/orders`;

  const html = buildOrderEmailHtml(order);
  return deliverEmail(to, subject, html, text);
}

export async function sendTestNotificationEmail(
  recipientEmail?: string
): Promise<EmailSendResult> {
  const to = recipientEmail || DEFAULT_NOTIFICATION_EMAIL;
  const subject = '✅ Test Notification — FITBOWL UTTARA Order Alerts Active';
  const html = `
    <div style="font-family:Arial,sans-serif;padding:24px;background:#FAF6EC;color:#173E26;">
      <div style="max-width:520px;margin:0 auto;background:#fff;padding:24px;border-radius:16px;border:1px solid #E6E2D6;">
        <h2 style="color:#226B3A;margin-top:0;">FITBOWL – UTTARA Order Alerts Connected!</h2>
        <p style="font-size:14px;">Whenever a customer places a new order on your website, you will receive an instant email alert at <strong>${escapeHtml(to)}</strong>.</p>
      </div>
    </div>
  `;
  const text = `FITBOWL – UTTARA order email notifications are active for ${to}.`;
  return deliverEmail(to, subject, html, text);
}
