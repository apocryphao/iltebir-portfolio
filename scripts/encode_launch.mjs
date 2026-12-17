// Launch clips for the Circuit Boards "Assembly and launch" row: H.264 + AAC (sound plays only
// in full screen), a crf ladder to stay under each budget, and a poster frame per clip.
// Usage: node scripts/encode_launch.mjs [clip-name]
import { execFileSync } from 'node:child_process';
import { statSync, existsSync } from 'node:fs';
import { homedir } from 'node:os';
import ffmpeg from 'ffmpeg-static';

const SRC = `${homedir()}/Pictures/iphone pictures/202508_a`;
const JOBS = [
  // Pad camera, 640x360, 27 s; liftoff at ~12 s, so start 6 s before it.
  { name: 'launch-pad', src: `${SRC}/TEVB7624.MOV`, args: ['-ss', '6'], vf: 'fps=30', limit: 2_000_000, poster: '7.2' },
  // Ground camera, 4K portrait, 2:12; liftoff at ~3 s, then mostly sky. Keep the first 40 s.
  { name: 'launch-ground', src: `${SRC}/IMG_8163.MOV`, args: ['-t', '40'], vf: 'scale=720:-2:flags=lanczos,fps=30', limit: 5_000_000, poster: '3.2' },
  // Onboard camera, 1440p, 31 s, the whole flight segment. Fast, spinning footage: 540p keeps it in budget.
  { name: 'launch-onboard', src: `${SRC}/JOWX4356.MP4`, args: [], vf: 'scale=960:-2:flags=lanczos,fps=30', limit: 6_000_000, poster: '4' },
];

const only = process.argv[2];
for (const j of JOBS) {
  if (only && j.name !== only) continue;
  if (!existsSync(j.src)) { console.warn(`skip ${j.name}: no source at ${j.src}`); continue; }
  const out = `public/video/${j.name}.mp4`;
  let ok = false;
  for (const crf of [24, 26, 28, 30, 32]) {
    execFileSync(ffmpeg, ['-v', 'error', '-y', ...j.args, '-i', j.src, '-vf', j.vf, '-c:v', 'libx264', '-profile:v', 'high',
      '-preset', 'slow', '-crf', String(crf), '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '96k', '-ac', '2', '-movflags', '+faststart', out]);
    const size = statSync(out).size;
    console.log(`${out} crf ${crf}: ${size} bytes`);
    if (size <= j.limit) { ok = true; break; }
  }
  if (!ok) throw new Error(`${out} is over ${j.limit} bytes`);
  const poster = `src/assets/circuit-boards/${j.name}-poster.jpg`;
  execFileSync(ffmpeg, ['-v', 'error', '-y', '-ss', j.poster, '-i', out, '-frames:v', '1', '-q:v', '3', poster]);
  console.log('poster', poster, statSync(poster).size, 'bytes');
}
