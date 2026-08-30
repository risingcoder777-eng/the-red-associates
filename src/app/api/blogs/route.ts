import { NextResponse } from 'next/server';
import { fetchBlogs } from '@/lib/blogs';

/**
 * GET /api/blogs
 * Returns the enriched blog list. Cached with ISR (10 min).
 */

export const revalidate = 600;

export async function GET() {
  try {
    const blogs = await fetchBlogs();
    return NextResponse.json({ blogs });
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Unknown error';
    console.error('[/api/blogs] Error:', msg);
    return NextResponse.json(
      { blogs: [], error: 'Unable to load blogs at this time.' },
      { status: 500 }
    );
  }
}
