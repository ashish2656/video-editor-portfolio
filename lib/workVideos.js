import path from 'path';
import { readdir } from 'fs/promises';

const workVideosDirectory = path.join(process.cwd(), 'WorkVideos');

const supportedVideoTypes = new Map([
  ['.mp4', 'video/mp4'],
  ['.m4v', 'video/mp4'],
  ['.mov', 'video/quicktime'],
  ['.webm', 'video/webm'],
  ['.ogg', 'video/ogg'],
  ['.ogv', 'video/ogg'],
]);

function toTitle(fileName, index) {
  const name = path.basename(fileName, path.extname(fileName)).replace(/[-_]+/g, ' ').trim();

  if (!name || /^\d+$/.test(name)) {
    return `Work Video ${index + 1}`;
  }

  return name.replace(/\b[a-z]/g, (letter) => letter.toUpperCase());
}

export function getWorkVideoContentType(fileName) {
  const extension = path.extname(fileName).toLowerCase();

  return supportedVideoTypes.get(extension) || 'application/octet-stream';
}

export function resolveWorkVideoPath(fileName) {
  if (!fileName || path.basename(fileName) !== fileName) {
    return null;
  }

  const videoPath = path.resolve(workVideosDirectory, fileName);
  const rootPath = path.resolve(workVideosDirectory);

  if (!videoPath.startsWith(`${rootPath}${path.sep}`)) {
    return null;
  }

  return videoPath;
}

export async function getWorkVideos() {
  let entries = [];

  try {
    entries = await readdir(workVideosDirectory, { withFileTypes: true });
  } catch (error) {
    if (error.code === 'ENOENT') {
      return [];
    }

    throw error;
  }

  return entries
    .filter((entry) => entry.isFile())
    .map((entry) => entry.name)
    .filter((fileName) => !fileName.startsWith('.'))
    .filter((fileName) => supportedVideoTypes.has(path.extname(fileName).toLowerCase()))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
    .map((fileName, index) => ({
      fileName,
      label: toTitle(fileName, index),
      src: `/api/work-videos/${encodeURIComponent(fileName)}`,
      tag: 'Work',
    }));
}
