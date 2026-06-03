import { NextResponse } from 'next/server';
import { getWorkVideos } from '@/lib/workVideos';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function GET() {
  const videos = await getWorkVideos();

  return NextResponse.json(
    { videos },
    {
      headers: {
        'Cache-Control': 'no-store',
      },
    }
  );
}
