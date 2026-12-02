import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';
const require = createRequire(path.resolve('video-tools/opus-motion-library/package.json'));
const {bundle} = require('@remotion/bundler');
const {selectComposition, renderMedia} = require('@remotion/renderer');
const quality = process.env.QUALITY || 'draft';
if (!['draft', 'final'].includes(quality)) throw new Error('Unknown quality');
if (quality === 'final' && process.env.APPROVAL !== 'USER_APPROVED') {
  throw new Error('Final render requires explicit user approval');
}
const job = JSON.parse(fs.readFileSync('video-tools/render-job.json', 'utf8'));
const draft = quality === 'draft';
const serveUrl = await bundle({entryPoint: path.resolve('video-tools/opus-motion-library/src/index.ts')});
const composition = await selectComposition({serveUrl, id: job.composition, inputProps: job.props || {}});
fs.mkdirSync('renders', {recursive: true});
// Keep timeline/audio intact: reduce raster resolution and encode quality, not frame timing.
await renderMedia({
  serveUrl, composition, inputProps: job.props || {},
  outputLocation: `renders/${quality}.mp4`, codec: 'h264',
  scale: draft ? Math.min(1, 240 / Math.max(composition.width, composition.height)) : 1,
  crf: draft ? 40 : 18, x264Preset: draft ? 'ultrafast' : 'medium',
  imageFormat: 'jpeg', jpegQuality: draft ? 35 : 90,
  concurrency: 2,
});
fs.writeFileSync('renders/manifest.json', JSON.stringify({quality, composition: job.composition,
  gitSha: process.env.GITHUB_SHA, approved: !draft, draftMaxDimension: draft ? 240 : null}, null, 2));
