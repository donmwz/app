const GEMINI_VOICES = {
  'female-gemini': 'Kore',
  'male-gemini': 'Puck',
};

export function isGeminiVoice(voice) {
  return Object.hasOwn(GEMINI_VOICES, voice);
}

export async function synthesizeGemini(text, voice) {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    throw Object.assign(new Error('Gemini API anahtarı yapılandırılmamış.'), { status: 503 });
  }
  const model = (process.env.GEMINI_TTS_MODEL || 'gemini-3.8-flash-tts').trim();
  const response = await fetch('https://generativelanguage.googleapis.com/v1beta/interactions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
    signal: AbortSignal.timeout(30000),
    body: JSON.stringify({
      model,
      input: [{
        type: 'user_input',
        content: [{
          type: 'text',
          text,
          annotations: [{
            type: 'speech_metadata',
            style: 'Read clearly in Turkish as a friendly quiz host.',
          }],
        }],
      }],
      response_format: { type: 'audio' },
      generation_config: { speech_config: [{ voice: GEMINI_VOICES[voice] }] },
    }),
  });

  if (!response.ok) {
    let detail = '';
    try {
      const errBody = await response.json();
      detail = errBody?.error?.message || errBody?.message || '';
    } catch {
      detail = '';
    }
    const status = [400, 401, 403, 404, 429].includes(response.status) ? response.status : 502;
    console.error(`Gemini TTS HTTP ${response.status} (model=${model}): ${detail || 'bilinmeyen hata'}`);
    throw Object.assign(new Error(detail || 'Gemini ses oluşturamadı.'), { status });
  }

  const result = await response.json();
  const audioBlocks = (result.steps || [])
    .filter(step => step.type === 'model_output')
    .flatMap(step => step.content || [])
    .filter(block => block.type === 'audio' && block.data);
  const audio = audioBlocks.at(-1);
  if (!audio) {
    throw Object.assign(new Error('Gemini ses verisi döndürmedi.'), { status: 502 });
  }
  return {
    buffer: Buffer.from(audio.data, 'base64'),
    mimeType: typeof audio.mime_type === 'string' && audio.mime_type.startsWith('audio/')
      ? audio.mime_type
      : 'audio/wav',
  };
}
