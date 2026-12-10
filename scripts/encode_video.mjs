// Re-encodes the Moose 1 CAD walkaround into a small, silent homepage loop + poster.
// Usage: node scripts/encode_video.mjs [source.mp4]
import { execFileSync } from 'node:child_process';
import { statSync, mkdirSync, existsSync } from 'node:fs';
import { homedir } from 'node:os';
import ffmpeg from 'ffmpeg-static';

const candidates = [
  process.argv[2],
  `${homedir()}/Documents/Iltebir_Danwar_Portfolio/public/videos/moose-cad.mp4`,
  `${homedir()}/Downloads/Work_Related/engineering/portfolio_images/Moose Video Full 2.mp4`,
].filter(Boolean);
const src = candidates.find((p) => existsSync(p));
if (!src) throw new Error('no CAD video source found');

const OUT = 'public/video/cad-loop.mp4';
const POSTER = 'src/assets/feed-system/cad-poster.jpg';
const LIMIT = 1_500_000;
mkdirSync('public/video', { recursive: true });
mkdirSync('src/assets/feed-system', { recursive: true });

for (const crf of [30, 32, 34, 36, 38]) {
  execFileSync(ffmpeg, ['-v', 'error', '-y', '-i', src, '-an', '-t', '20',
    '-vf', 'scale=432:-2,fps=24', '-c:v', 'libx264', '-profile:v', 'high', '-pix_fmt', 'yuv420p',
    '-crf', String(crf), '-preset', 'slow', '-movflags', '+faststart', OUT]);
  const size = statSync(OUT).size;
  console.log(`crf ${crf}: ${size} bytes`);
  if (size <= LIMIT) break;
}
execFileSync(ffmpeg, ['-v', 'error', '-y', '-ss', '0', '-i', src, '-frames:v', '1',
  '-vf', 'scale=864:-2', '-q:v', '4', POSTER]);
console.log('poster', statSync(POSTER).size, 'bytes');
