import { NextRequest, NextResponse } from 'next/server';
import { serverGetProducts, serverUpdateProduct } from '@/lib/server/store';
import { Product } from '@/types/database';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const products = await serverGetProducts();
    return NextResponse.json(
      { success: true, products },
      { headers: { 'Cache-Control': 'no-store, max-age=0' } }
    );
  } catch (err: any) {
    return NextResponse.json({ error: 'Failed to load products' }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const product = (await req.json()) as Product;
    const updated = await serverUpdateProduct(product);
    return NextResponse.json({ success: true, product: updated });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to update product' }, { status: 400 });
  }
}
