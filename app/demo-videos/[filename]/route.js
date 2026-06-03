import { createReadStream } from 'fs';
import { stat } from 'fs/promises';
import { Readable } from 'stream';
import { getVideoContentType, resolveDemoVideoPath } from '@/lib/demoVideos';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

function createVideoResponse(filePath, headers, status, rangeOptions) {
  const stream = createReadStream(filePath, rangeOptions);

  return new Response(Readable.toWeb(stream), {
    status,
    headers,
  });
}

function notFoundResponse() {
  return new Response('Video not found', {
    status: 404,
    headers: {
      'Cache-Control': 'no-store',
    },
  });
}

async function getVideoResponse(request, params, includeBody = true) {
  const filePath = resolveDemoVideoPath(params.filename);

  if (!filePath) {
    return notFoundResponse();
  }

  let videoStats;

  try {
    videoStats = await stat(filePath);
  } catch {
    return notFoundResponse();
  }

  if (!videoStats.isFile()) {
    return notFoundResponse();
  }

  const headers = {
    'Accept-Ranges': 'bytes',
    'Cache-Control': 'no-store',
    'Content-Type': getVideoContentType(params.filename),
  };
  const range = request.headers.get('range');

  if (range) {
    const match = range.match(/^bytes=(\d*)-(\d*)$/);

    if (!match) {
      return new Response(null, {
        status: 416,
        headers: {
          'Content-Range': `bytes */${videoStats.size}`,
        },
      });
    }

    let start = match[1] ? Number(match[1]) : 0;
    let end = match[2] ? Number(match[2]) : videoStats.size - 1;

    if (!match[1] && match[2]) {
      const suffixLength = Number(match[2]);
      start = Math.max(videoStats.size - suffixLength, 0);
      end = videoStats.size - 1;
    }

    if (
      Number.isNaN(start) ||
      Number.isNaN(end) ||
      start < 0 ||
      end >= videoStats.size ||
      start > end
    ) {
      return new Response(null, {
        status: 416,
        headers: {
          'Content-Range': `bytes */${videoStats.size}`,
        },
      });
    }

    headers['Content-Length'] = String(end - start + 1);
    headers['Content-Range'] = `bytes ${start}-${end}/${videoStats.size}`;

    if (!includeBody) {
      return new Response(null, { status: 206, headers });
    }

    return createVideoResponse(filePath, headers, 206, { start, end });
  }

  headers['Content-Length'] = String(videoStats.size);

  if (!includeBody) {
    return new Response(null, { status: 200, headers });
  }

  return createVideoResponse(filePath, headers, 200);
}

export async function GET(request, { params }) {
  return getVideoResponse(request, params);
}

export async function HEAD(request, { params }) {
  return getVideoResponse(request, params, false);
}
