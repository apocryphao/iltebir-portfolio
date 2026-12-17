// Cuts the Elk static-fire phone video down to the ignition and burn, converts the
// iPhone HDR (HLG) footage to normal web colour, and writes a small clip + poster.
// Usage: node scripts/encode_hotfire.mjs ["/path/to/Elk Static Fire 2.MOV"]
import { execFileSync } from 'node:child_process';
import { statSync, mkdirSync, existsSync } from 'node:fs';
import { homedir } from 'node:os';
import ffmpeg from 'ffmpeg-static';

const src = process.argv[2] ?? `${homedir()}/Pictures/elk/Elk Static Fire 2.MOV`;
if (!existsSync(src)) throw new Error(`no source video at ${src}`);

const START = '6.5'; // ~2 s of the cold plume, then ignition at ~8.5 s in the original
const OUT = 'public/video/hotfire.mp4';
const POSTER = 'src/assets/daq-panel/hotfire-poster.jpg';
const POSTER_AT = '2.6'; // seconds into the cut: flame out of the nozzle
const LIMIT = 1_500_000;
const HLG_TO_SDR = [
  'zscale=tin=arib-std-b67:min=bt2020nc:pin=bt2020:rin=tv:t=linear:npl=203',
  'format=gbrpf32le', 'zscale=p=bt709', 'tonemap=hable:desat=0',
  'zscale=t=bt709:m=bt709:r=tv', 'format=yuv420p',
].join(',');
mkdirSync('public/video', { recursive: true });

for (const crf of [27, 29, 31, 33]) {
  execFileSync(ffmpeg, ['-v', 'error', '-y', '-ss', START, '-i', src,
    '-map', '0:v:0', '-map', '0:a:m:language:und?', '-map', '-0:a:0', // keep the AAC track, drop Apple's spatial-audio track
    '-vf', `${HLG_TO_SDR},scale=1280:-2:flags=lanczos,fps=30`,
    '-c:v', 'libx264', '-profile:v', 'high', '-preset', 'slow', '-crf', String(crf), '-pix_fmt', 'yuv420p',
    '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709',
    '-c:a', 'aac', '-b:a', '96k', '-ac', '2', '-movflags', '+faststart', OUT]);
  const size = statSync(OUT).size;
  console.log(`crf ${crf}: ${size} bytes`);
  if (size <= LIMIT) break;
}
execFileSync(ffmpeg, ['-v', 'error', '-y', '-ss', POSTER_AT, '-i', OUT, '-frames:v', '1', '-q:v', '3', POSTER]);
console.log('poster', statSync(POSTER).size, 'bytes');
