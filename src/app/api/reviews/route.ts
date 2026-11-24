import { NextRequest, NextResponse } from 'next/server';
import {
  serverGetReviews,
  serverCreateReview,
  serverToggleReview,
} from '@/lib/server/store';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    const all = req.nextUrl.searchParams.get('all') === 'true';
    const reviews = await serverGetReviews(!all);
    return NextResponse.json(
      { success: true, reviews },
      { headers: { 'Cache-Control': 'no-store, max-age=0' } }
    );
  } catch (err: any) {
    return NextResponse.json({ error: 'Failed to load reviews' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const review = await serverCreateReview({
      author_name: String(body.author_name || '').trim(),
      location: String(body.location || 'Uttara, Dhaka').trim(),
      rating: Number(body.rating || 5),
      comment: String(body.comment || '').trim(),
    });
    return NextResponse.json({ success: true, review });
  } catch (err: any) {
    return NextResponse.json({ error: 'Failed to submit review' }, { status: 400 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    await serverToggleReview(body.reviewId, Boolean(body.isApproved));
    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ error: 'Failed to update review' }, { status: 400 });
  }
}
