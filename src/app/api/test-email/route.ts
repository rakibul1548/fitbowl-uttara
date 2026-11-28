import { NextRequest, NextResponse } from 'next/server';
import { serverGetSettings } from '@/lib/server/store';
import {
  sendTestNotificationEmail,
  getEmailProviderStatus,
  DEFAULT_NOTIFICATION_EMAIL,
} from '@/lib/server/email';

export const dynamic = 'force-dynamic';

export async function GET() {
  const status = getEmailProviderStatus();
  const settings = await serverGetSettings();
  return NextResponse.json({
    ...status,
    notificationEmail:
      settings.brand_info.notification_email || DEFAULT_NOTIFICATION_EMAIL,
    enabled: settings.brand_info.email_notifications_enabled !== false,
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const settings = await serverGetSettings();
    const targetEmail =
      body.email ||
      settings.brand_info.notification_email ||
      DEFAULT_NOTIFICATION_EMAIL;
    const result = await sendTestNotificationEmail(targetEmail);
    return NextResponse.json(result, { status: result.sent ? 200 : 400 });
  } catch (err: any) {
    return NextResponse.json(
      { sent: false, error: err?.message || 'Failed to send test email' },
      { status: 500 }
    );
  }
}
