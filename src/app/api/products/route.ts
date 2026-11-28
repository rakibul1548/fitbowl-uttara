import { NextRequest, NextResponse } from 'next/server';
import {
  serverGetProducts,
  serverUpdateProduct,
  serverCreateProduct,
  serverDeleteProduct,
} from '@/lib/server/store';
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

export async function POST(req: NextRequest) {
  try {
    const payload = (await req.json()) as Omit<Product, 'id' | 'created_at'>;
    if (!payload.name?.trim()) {
      return NextResponse.json({ error: 'Product name is required' }, { status: 400 });
    }
    const created = await serverCreateProduct(payload);
    return NextResponse.json({ success: true, product: created }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to create product' }, { status: 400 });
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

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    if (!id) {
      return NextResponse.json({ error: 'Missing product id' }, { status: 400 });
    }
    const deleted = await serverDeleteProduct(id);
    if (!deleted) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to delete product' }, { status: 400 });
  }
}
