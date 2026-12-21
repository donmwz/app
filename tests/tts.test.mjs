import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer, request } from 'node:http';
import { handleRequest } from '../server.mjs';

function postTts(port, body) {
  return new Promise((resolve, reject) => {
    const req = request({ host: '127.0.0.1', port, path: '/api/tts', method: 'POST',
      headers: { 'Content-Type': 'application/json' } }, res => {
      const chunks = [];
      res.on('data', chunk => chunks.push(chunk));
      res.on('end', () => resolve({ status: res.statusCode, type: res.headers['content-type'], body: Buffer.concat(chunks) }));
    });
    req.on('error', reject);
    req.end(JSON.stringify(body));
  });
}

test('ses uç noktası sağlayıcı hatalarını ve ses yanıtını işler', async () => {
  const originalFetch = globalThis.fetch;
  const originalKey = process.env.ELEVENLABS_API_KEY;
  const server = createServer(handleRequest);
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const port = server.address().port;
  try {
    delete process.env.ELEVENLABS_API_KEY;
    assert.equal((await postTts(port, { text: 'Örnek', voice: 'female-elevenlabs' })).status, 503);
    process.env.ELEVENLABS_API_KEY = 'test-key';
    globalThis.fetch = async () => new Response(null, { status: 401 });
    assert.equal((await postTts(port, { text: 'Örnek', voice: 'female-elevenlabs' })).status, 401);
    globalThis.fetch = async () => new Response(null, { status: 429 });
    assert.equal((await postTts(port, { text: 'Örnek', voice: 'female-elevenlabs' })).status, 429);
    globalThis.fetch = async () => new Response(Buffer.from('test-audio'), { status: 200 });
    const audio = await postTts(port, { text: 'Örnek', voice: 'female-elevenlabs' });
    assert.equal(audio.status, 200);
    assert.equal(audio.type, 'audio/mpeg');
    assert.equal(audio.body.toString(), 'test-audio');
  } finally {
    globalThis.fetch = originalFetch;
    if (originalKey === undefined) delete process.env.ELEVENLABS_API_KEY;
    else process.env.ELEVENLABS_API_KEY = originalKey;
    await new Promise(resolve => server.close(resolve));
  }
});
