import { isElevenLabsVoice, synthesizeElevenLabs } from './elevenlabs-voices.mjs';
import { createServer } from 'node:http';
import { createReadStream } from 'node:fs';
import { readFile, readdir, stat } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';

const ROOT = fileURLToPath(new URL('.', import.meta.url));
dotenv.config({ path: resolve(ROOT, '.env.local') });
dotenv.config({ path: resolve(ROOT, '.env') });
const PORT = Number(process.env.PORT || 3001);
process.on('unhandledRejection', (error) => {
  console.error('Unhandled async error:', error instanceof Error ? error.message : String(error));
});
const files = new Map([
  ['/', ['index.html', 'text/html; charset=utf-8']],
  ['/index.html', ['index.html', 'text/html; charset=utf-8']],
  ['/site.webmanifest', ['site.webmanifest', 'application/manifest+json; charset=utf-8']],
  ['/styles.css', ['styles.css', 'text/css; charset=utf-8']],
  ['/arcade.css', ['arcade.css', 'text/css; charset=utf-8']],
  ['/themes/harf-yolu-zeno.css', ['themes/harf-yolu-zeno.css', 'text/css; charset=utf-8']],
  ['/themes/harf-yolu-istanbul.css', ['themes/harf-yolu-istanbul.css', 'text/css; charset=utf-8']],
  ['/themes/istanbul-home.css', ['themes/istanbul-home.css', 'text/css; charset=utf-8']],
  ['/themes/arena-general.css', ['themes/arena-general.css', 'text/css; charset=utf-8']],
  ['/themes/arena-sport.css', ['themes/arena-sport.css', 'text/css; charset=utf-8']],
  ['/themes/zeno-aurora/story.css', ['themes/zeno-aurora/story.css', 'text/css; charset=utf-8']],
  ['/themes/zeno-aurora/theme.css', ['themes/zeno-aurora/theme.css', 'text/css; charset=utf-8']],
  ['/themes/zeno-aurora/theme.js', ['themes/zeno-aurora/theme.js', 'text/javascript; charset=utf-8']],
  ['/client.js', ['client.js', 'text/javascript; charset=utf-8']],
  ['/arcade-rules.js', ['arcade-rules.js', 'text/javascript; charset=utf-8']],
  ['/credits.js', ['credits.js', 'text/javascript; charset=utf-8']],
  ['/assets/cinema-theater.png', ['assets/cinema-theater.png', 'image/png']],
  ['/assets/general-arena.jpg', ['assets/general-arena.jpg', 'image/jpeg']],
  ['/assets/sport-arena.jpg', ['assets/sport-arena.jpg', 'image/jpeg']],
  ['/assets/story-map-bg.jpg', ['assets/story-map-bg.jpg', 'image/jpeg']],
  ['/assets/home-bg.jpg', ['assets/home-bg.jpg', 'image/jpeg']],
  ['/assets/istanbul-night.svg', ['assets/istanbul-night.svg', 'image/svg+xml']],
  ['/assets/zeno-logo.png', ['assets/zeno-logo.png', 'image/png']],
  ['/assets/zeno-favicon-64.png', ['assets/zeno-favicon-64.png', 'image/png']],
  ['/assets/zeno-apple-touch-icon.png', ['assets/zeno-apple-touch-icon.png', 'image/png']],
  ['/assets/zeno-icon-192.png', ['assets/zeno-icon-192.png', 'image/png']],
  ['/assets/zeno-icon-512.png', ['assets/zeno-icon-512.png', 'image/png']],
  ['/data/genel-kultur.json', ['data/genel-kultur.json', 'application/json; charset=utf-8']],
  ['/data/spor.json', ['data/spor.json', 'application/json; charset=utf-8']],
  ['/data/tarih.json', ['data/tarih.json', 'application/json; charset=utf-8']],
  ['/data/cografya.json', ['data/cografya.json', 'application/json; charset=utf-8']],
  ['/data/bilim.json', ['data/bilim.json', 'application/json; charset=utf-8']],
  ['/data/film-yerli-nostalji.json', ['data/film-yerli-nostalji.json', 'application/json; charset=utf-8']],
  ['/data/dizi-yerli-guncel.json', ['data/dizi-yerli-guncel.json', 'application/json; charset=utf-8']],
  ['/data/dizi-yerli-nostalji.json', ['data/dizi-yerli-nostalji.json', 'application/json; charset=utf-8']],
  ['/data/film-yabanci-guncel.json', ['data/film-yabanci-guncel.json', 'application/json; charset=utf-8']],
  ['/data/film-yabanci-nostalji.json', ['data/film-yabanci-nostalji.json', 'application/json; charset=utf-8']],
  ['/data/dizi-yabanci-guncel.json', ['data/dizi-yabanci-guncel.json', 'application/json; charset=utf-8']],
  ['/data/dizi-yabanci-nostalji.json', ['data/dizi-yabanci-nostalji.json', 'application/json; charset=utf-8']],
]);
for (const scene of ['general','sport','cinema','series','music','history','geography','science']) {
  for (const suffix of ['', '-mobile']) {
    const path = `assets/game-scenes/${scene}${suffix}.svg`;
    files.set(`/${path}`, [path, 'image/svg+xml']);
  }
}
const musicFolders = new Set(['zeno', 'oyun', 'film/yerli/nostalji',
  'radyo/Osman İşmen Radyosu', 'radyo/Karayip Korsanları Radyosu']);

async function serveMusicList(request, response) {
  const folder = new URL(request.url, 'http://localhost').searchParams.get('folder') || '';
  if (!musicFolders.has(folder)) {
    response.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
    response.end(JSON.stringify({ error: 'Geçersiz müzik klasörü.' }));
    return;
  }
  try {
    const entries = await readdir(resolve(ROOT, 'music', folder), { withFileTypes: true });
    const mp3s = entries.filter(file => file.isFile() && /\.mp3$/i.test(file.name));
    const sizes = await Promise.all(mp3s.map(file => stat(resolve(ROOT, 'music', folder, file.name)).then(info => info.size, () => 0)));
    const tracks = mp3s.filter((file, index) => sizes[index] > 4096).map(file => `${folder}/${file.name}`);
    response.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
    response.end(JSON.stringify({ tracks }));
  } catch {
    response.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
    response.end(JSON.stringify({ tracks: [] }));
  }
}

async function serveBackgroundTrack(pathname, request, response) {
  let filename;
  try { filename = decodeURIComponent(pathname.slice('/music/'.length)); }
  catch {
    response.writeHead(400);
    response.end('Geçersiz dosya adı');
    return;
  }
  const segments = filename.split('/');
  const folder = segments.slice(0, -1).join('/');
  const name = segments.at(-1) || '';
  if (!musicFolders.has(folder) || segments.length !== folder.split('/').length + 1 || !/\.mp3$/i.test(name)) {
    response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('Bulunamadı');
    return;
  }
  try {
    const filePath = resolve(ROOT, 'music', filename);
    const info = await stat(filePath);
    const totalSize = info.size;
    const commonHeaders = {
      'Content-Type': 'audio/mpeg',
      'Accept-Ranges': 'bytes',
      'Cache-Control': 'public, max-age=3600',
      'X-Content-Type-Options': 'nosniff',
    };
    const range = request.headers.range;
    if (range) {
      const match = /^bytes=(\d*)-(\d*)$/.exec(range);
      if (!match || (!match[1] && !match[2])) {
        response.writeHead(416, { ...commonHeaders, 'Content-Range': `bytes */${totalSize}` });
        response.end();
        return;
      }
      const start = match[1] ? Number(match[1]) : Math.max(0, totalSize - Number(match[2]));
      const end = match[2] && match[1] ? Math.min(Number(match[2]), totalSize - 1) : totalSize - 1;
      if (start >= totalSize || start > end) {
        response.writeHead(416, { ...commonHeaders, 'Content-Range': `bytes */${totalSize}` });
        response.end();
        return;
      }
      response.writeHead(206, {
        ...commonHeaders,
        'Content-Range': `bytes ${start}-${end}/${totalSize}`,
        'Content-Length': end - start + 1,
      });
      if (request.method === 'HEAD') { response.end(); return; }
      createReadStream(filePath, { start, end }).pipe(response);
      return;
    }
    response.writeHead(200, { ...commonHeaders, 'Content-Length': totalSize });
    if (request.method === 'HEAD') { response.end(); return; }
    createReadStream(filePath).pipe(response);
  } catch {
    response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('Ses dosyası bulunamadı');
  }
}

async function readJson(request, maxBytes = 4096) {
  const chunks = [];
  let size = 0;
  for await (const chunk of request) {
    size += chunk.length;
    if (size > maxBytes) throw Object.assign(new Error('İstek çok büyük.'), { status: 413 });
    chunks.push(chunk);
  }
  try { return JSON.parse(Buffer.concat(chunks).toString('utf8')); }
  catch { throw Object.assign(new Error('Geçersiz istek.'), { status: 400 }); }
}

async function handleTts(request, response) {
  if (request.method !== 'POST') {
    response.writeHead(405, { Allow: 'POST' });
    response.end(JSON.stringify({ error: 'Bu adres yalnızca POST kabul eder.' }));
    return;
  }
  try {
    const body = await readJson(request);
    const text = typeof body.text === 'string' ? body.text.trim() : '';
    const speaker = typeof body.voice === 'string' ? body.voice : 'female-elevenlabs';
    if (!text || text.length > 600 || !isElevenLabsVoice(speaker)) {
      throw Object.assign(new Error('Seslendirme metni veya sunucu seçimi geçersiz.'), { status: 400 });
    }
    const { buffer, mimeType } = await synthesizeElevenLabs(text, speaker, typeof body.pack === 'string' ? body.pack : 'standard', typeof body.mood === 'string' ? body.mood : 'standard');
    response.writeHead(200, { 'Content-Type': mimeType, 'Cache-Control': 'no-store' });
    response.end(buffer);
  } catch (error) {
    const status = Number(error.statusCode || error.status || 502);
    const messages = {
      400: 'Seslendirme metni veya sunucu seçimi geçersiz.',
      401: 'Ses hizmetinin erişim anahtarı geçersiz.',
      402: 'Seçilen sunucu sesi mevcut planda kullanılamıyor.',
      403: 'Bu sunucu sesi için erişim izni yok.',
      404: 'Sunucu sesi bulunamadı.',
      422: 'Ses seçimi veya metin kabul edilmedi.',
      429: 'Seslendirme kotası veya istek sınırı doldu.',
      503: 'Ses hizmeti yapılandırılmalı.',
    };
    console.error('TTS request failed:', status);
    response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
    response.end(JSON.stringify({ error: messages[status] || 'Seslendirme oluşturulamadı.' }));
  }
}

export async function handleRequest(request, response) {
  const pathname = new URL(request.url, `http://${request.headers.host || 'localhost'}`).pathname;
  if (pathname === '/api/tts') return handleTts(request, response);
  if (pathname === '/api/music') {
    if (request.method !== 'GET') {
      response.writeHead(405, { Allow: 'GET' });
      response.end();
      return;
    }
    return serveMusicList(request, response);
  }
  if (pathname.startsWith('/music/')) {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      response.writeHead(405, { Allow: 'GET, HEAD' });
      response.end();
      return;
    }
    return serveBackgroundTrack(pathname, request, response);
  }
  const entry = files.get(pathname);
  if (!entry) {
    response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('Bulunamadı');
    return;
  }
  try {
    const data = await readFile(resolve(ROOT, entry[0]));
    response.writeHead(200, {
      'Content-Type': entry[1],
      'Cache-Control': 'no-cache',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'no-referrer',
    });
    response.end(data);
  } catch {
    response.writeHead(500);
    response.end('Dosya okunamadı');
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  createServer(handleRequest).listen(PORT, '0.0.0.0', () => console.log(`Zeno hazır: http://localhost:${PORT} (yerel ağ erişimi açık)`));
}
