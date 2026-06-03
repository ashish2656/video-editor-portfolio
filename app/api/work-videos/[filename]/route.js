import { createReadStream } from 'fs';
import { stat } from 'fs/promises';
import { NextResponse } from 'next/server';
import { resolveWorkVideoPath, getWorkVideoContentType } from '@/lib/workVideos';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function GET(request, { params }) {
  const { filename } = params;

  const videoPath = resolveWorkVideoPath(decodeURIComponent(filename));

  if (!videoPath) {
    return NextResponse.json({ error: 'Invalid video path' }, { status: 400 });
  }

  try {
    const stats = await stat(videoPath);

    const contentType = getWorkVideoContentType(filename);
    const range = request.headers.get('range');

    if (!range) {
      return new NextResponse(createReadStream(videoPath), {
        status: 200,
        headers: {
          'Content-Type': contentType,
          'Content-Length': stats.size,
          'Accept-Ranges': 'bytes',
          'Cache-Control': 'public, max-age=3600',
        },
      });
    }

    const CHUNK_SIZE = 10 ** 6; // 1MB
    const start = Number(range.replace(/\D/g, ''));
    const end = Math.min(start + CHUNK_SIZE, stats.size - 1);

    const contentLength = end - start + 1;

    return new NextResponse(createReadStream(videoPath, { start, end }), {
      status: 206,
      headers: {
        'Content-Type': contentType,
        'Content-Range': `bytes ${start}-${end}/${stats.size}`,
        'Content-Length': contentLength,
        'Accept-Ranges': 'bytes',
        'Cache-Control': 'public, max-age=3600',
      },
    });
  } catch (error) {
    return NextResponse.json({ error: 'File not found' }, { status: 404 });
  }
}
