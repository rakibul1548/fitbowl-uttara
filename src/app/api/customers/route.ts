import { NextResponse } from 'next/server';
import { serverGetCustomers } from '@/lib/server/store';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const customers = await serverGetCustomers();
    return NextResponse.json(
      { success: true, customers },
      { headers: { 'Cache-Control': 'no-store, max-age=0' } }
    );
  } catch (err: any) {
    return NextResponse.json({ error: 'Failed to load customers' }, { status: 500 });
  }
}
