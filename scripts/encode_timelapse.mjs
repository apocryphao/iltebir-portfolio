// Build/assembly clips: for each project, a full clip for the bottom of its page, a small
// cropped preview that plays inside the homepage tile on hover, and a poster frame.
// Usage: node scripts/encode_timelapse.mjs            (sources at the default paths below)
import { execFileSync } from 'node:child_process';
import { statSync, mkdirSync, existsSync } from 'node:fs';
import { homedir } from 'node:os';
import ffmpeg from 'ffmpeg-static';

const JOBS = [
  {
    name: 'daq-build',
    src: `${homedir()}/Downloads/IMG_0250.mov`, // 720x1280, 31 s timelapse of wiring the v2 panel
    full: { vf: 'scale=480:-2:flags=lanczos,fps=24', limit: 2_500_000 },
    // 4:5 window over the panel (the top of the frame is a chalkboard), first 12 s, where the box is in view.
    preview: { args: ['-t', '12'], vf: 'crop=720:900:0:380,scale=576:720:flags=lanczos,fps=24', limit: 800_000 },
    poster: { at: '6', out: 'src/assets/daq-panel/build-timelapse-poster.jpg' },
  },
  {
    name: 'goose4-assembly',
    src: `${homedir()}/Pictures/PCB/goose4_PCB_assembly_video/20250218_161954.mov`, // 480x854, 15 s, Feb 2025
    full: { vf: 'fps=30', limit: 1_500_000 },
    // 4:3 window over the microscope screen and the board.
    preview: { args: [], vf: 'crop=480:360:0:270,fps=24', limit: 600_000 },
    poster: { at: '2', out: 'src/assets/circuit-boards/goose4-assembly-poster.jpg' },
  },
];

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

mkdirSync('public/video', { recursive: true });
for (const j of JOBS) {
  if (!existsSync(j.src)) { console.warn(`skip ${j.name}: no source at ${j.src}`); continue; }
  encode(`public/video/${j.name}-timelapse.mp4`, j.full.limit, ['-i', j.src, '-vf', j.full.vf], [26, 28, 30, 32, 34]);
  encode(`public/video/${j.name}-preview.mp4`, j.preview.limit, ['-i', j.src, ...j.preview.args, '-vf', j.preview.vf], [26, 28, 30, 32, 34]);
  execFileSync(ffmpeg, ['-v', 'error', '-y', '-ss', j.poster.at, '-i', j.src, '-frames:v', '1', '-vf', 'scale=540:-2', '-q:v', '3', j.poster.out]);
  console.log('poster', j.poster.out, statSync(j.poster.out).size, 'bytes');
}
