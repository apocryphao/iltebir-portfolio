// DAQ panel build timelapse: a full clip for the bottom of the DAQ page, a small
// 4:5 hover preview for the homepage tile (first 12 s, where the box is in view), and a poster.
// Usage: node scripts/encode_timelapse.mjs [/path/to/IMG_0250.mov]
import { execFileSync } from 'node:child_process';
import { statSync, mkdirSync, existsSync } from 'node:fs';
import { homedir } from 'node:os';
import ffmpeg from 'ffmpeg-static';

const src = process.argv[2] ?? `${homedir()}/Downloads/IMG_0250.mov`;
if (!existsSync(src)) throw new Error(`no source video at ${src}`);
mkdirSync('public/video', { recursive: true });

function encode(out, limit, args, crfs) {
  for (const crf of crfs) {
    execFileSync(ffmpeg, ['-v', 'error', '-y', ...args, '-an', '-c:v', 'libx264', '-profile:v', 'high',
      '-preset', 'slow', '-crf', String(crf), '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out]);
    const size = statSync(out).size;
    console.log(`${out} crf ${crf}: ${size} bytes`);
    if (size <= limit) return;
  }
  throw new Error(`${out} is over ${limit} bytes`);
}

// Every frame of a timelapse is different, so it compresses poorly; this one only loads
// when someone scrolls to the bottom of the DAQ page, so it gets a looser cap than the homepage.
encode('public/video/daq-build-timelapse.mp4', 2_500_000,
  ['-i', src, '-vf', 'scale=480:-2:flags=lanczos,fps=24'], [28, 30, 32, 34]);
// 720x900 window over the panel (the top of the frame is a chalkboard), first 12 s.
encode('public/video/daq-build-preview.mp4', 450_000,
  ['-i', src, '-t', '12', '-vf', 'crop=720:900:0:380,scale=400:500:flags=lanczos,fps=24'], [28, 30, 32, 34]);
execFileSync(ffmpeg, ['-v', 'error', '-y', '-ss', '6', '-i', src, '-frames:v', '1', '-vf', 'scale=540:-2', '-q:v', '3',
  'src/assets/daq-panel/build-timelapse-poster.jpg']);
console.log('poster', statSync('src/assets/daq-panel/build-timelapse-poster.jpg').size, 'bytes');
