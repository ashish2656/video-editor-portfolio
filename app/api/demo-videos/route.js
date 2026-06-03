import { NextResponse } from 'next/server';
import { getDemoVideos } from '@/lib/demoVideos';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function GET() {
  const videos = await getDemoVideos();

  return NextResponse.json(
    { videos },
    {
      headers: {
        'Cache-Control': 'no-store',
      },
    }
  );
}
