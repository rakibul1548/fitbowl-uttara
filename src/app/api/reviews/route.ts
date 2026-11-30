import { NextRequest, NextResponse } from 'next/server';
import {
  serverGetReviews,
  serverCreateReview,
  serverCreateReviewsBatch,
  serverToggleReview,
  serverDeleteReview,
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
    if (Array.isArray(body.reviews)) {
      const valid = body.reviews.filter(
        (r: any) => String(r?.author_name || '').trim() && String(r?.comment || '').trim()
      );
      const reviews = await serverCreateReviewsBatch(valid);
      return NextResponse.json({ success: true, reviews }, { status: 201 });
    }

    const authorName = String(body.author_name || '').trim();
    const comment = String(body.comment || '').trim();
    if (!authorName || !comment) {
      return NextResponse.json(
        { error: 'Customer name and review comment are required.' },
        { status: 400 }
      );
    }

    const review = await serverCreateReview({
      author_name: authorName,
      location: String(body.location || 'Uttara, Dhaka').trim(),
      rating: Math.min(5, Math.max(1, Number(body.rating || 5))),
      comment,
      is_approved: body.is_approved === false ? false : true,
    });
    return NextResponse.json({ success: true, review }, { status: 201 });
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

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    if (!id) {
      return NextResponse.json({ error: 'Missing review id' }, { status: 400 });
    }
    const deleted = await serverDeleteReview(id);
    if (!deleted) {
      return NextResponse.json({ error: 'Review not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ error: 'Failed to delete review' }, { status: 400 });
  }
}
