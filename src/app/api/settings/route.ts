import { NextRequest, NextResponse } from 'next/server';
import { serverGetSettings, serverUpdateSettings } from '@/lib/server/store';
import { StoreSettings } from '@/types/database';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const settings = await serverGetSettings();
    return NextResponse.json(
      { success: true, settings },
      { headers: { 'Cache-Control': 'no-store, max-age=0' } }
    );
  } catch (err: any) {
    return NextResponse.json({ error: 'Failed to load settings' }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const settings = (await req.json()) as StoreSettings;
    const updated = await serverUpdateSettings(settings);
    return NextResponse.json({ success: true, settings: updated });
  } catch (err: any) {
    return NextResponse.json({ error: 'Failed to save settings' }, { status: 400 });
  }
}
