const VOICE_IDS = {
  'female-elevenlabs': ['ELEVENLABS_VOICE_FEMALE', 'EXAVITQu4vr4xnSDxMaL'],
  'male-elevenlabs': ['ELEVENLABS_VOICE_MALE', 'pNInz6obpgDQGcFmaJgB'],
  'talia-elevenlabs': [null, 'OZ0L6eISlOejga3XjDFt'],
  'elara-elevenlabs': [null, 'WQP7cQUF5aAS6Axh5yaa'],
  'jade-elevenlabs': [null, 'g7LVvkPWALzPxOQbF6OE'],
  'lawrence-elevenlabs': [null, 'ktkP7Nsj67dw2zcplQYt'],
  'warren-elevenlabs': [null, '7QN34D2r3hCNwbOYIeK0'],
  'caleb-elevenlabs': [null, 'AaOhDHYJ1XLZk74lXhdE'],
};
const VOICE_GENDER = {
  'female-elevenlabs': 'female-elevenlabs', 'male-elevenlabs': 'male-elevenlabs',
  'talia-elevenlabs': 'female-elevenlabs', 'elara-elevenlabs': 'female-elevenlabs', 'jade-elevenlabs': 'female-elevenlabs',
  'lawrence-elevenlabs': 'male-elevenlabs', 'warren-elevenlabs': 'male-elevenlabs', 'caleb-elevenlabs': 'male-elevenlabs',
};
const NARRATOR_PACKS = {
  sahne: { 'female-elevenlabs': 'XB0fDUnXU5powFXDhCwa', 'male-elevenlabs': 'JBFqnCBsd6RMkjVDRZzb' },
  final: { 'female-elevenlabs': 'XrExE9yKIg1WjnnlVkGX', 'male-elevenlabs': 'onwK4e9ZLuTAKqWW03F9' },
};
const DELIVERY_SETTINGS = {
  enerjik: { stability: 0.35, similarity_boost: 0.75, style: 0.35, speed: 1.12 },
  sakaci: { stability: 0.3, similarity_boost: 0.75, style: 0.45, speed: 1.04 },
  eglenceli: { stability: 0.4, similarity_boost: 0.75, style: 0.3, speed: 1.06 },
  coskulu: { stability: 0.3, similarity_boost: 0.8, style: 0.5, speed: 1.1 },
  bilge: { stability: 0.75, similarity_boost: 0.8, style: 0.1, speed: 0.88 },
  sakin: { stability: 0.7, similarity_boost: 0.75, style: 0, speed: 0.9 },
  gizemli: { stability: 0.65, similarity_boost: 0.75, style: 0.2, speed: 0.88 },
  ciddi: { stability: 0.8, similarity_boost: 0.8, style: 0.05, speed: 0.96 },
  heyecanli: { stability: 0.28, similarity_boost: 0.75, style: 0.55, speed: 1.13 },
  ogretici: { stability: 0.72, similarity_boost: 0.8, style: 0.12, speed: 0.92 },
};

export function isElevenLabsVoice(voice) {
  return Object.hasOwn(VOICE_IDS, voice);
}

export async function synthesizeElevenLabs(text, voice, pack = 'standard', mood = 'standard') {
  const apiKey = process.env.ELEVENLABS_API_KEY?.trim();
  if (!apiKey) {
    throw Object.assign(new Error('ElevenLabs API anahtarı yapılandırılmalı.'), { status: 503 });
  }
  if (!isElevenLabsVoice(voice)) {
    throw Object.assign(new Error('Geçersiz ses seçimi.'), { status: 400 });
  }
  if (pack !== 'standard' && !Object.hasOwn(NARRATOR_PACKS, pack)) {
    throw Object.assign(new Error('Geçersiz sunucu paketi.'), { status: 400 });
  }
  if (mood !== 'standard' && !Object.hasOwn(DELIVERY_SETTINGS, mood)) {
    throw Object.assign(new Error('Geçersiz duygu durumu.'), { status: 400 });
  }
  const [variable, defaultId] = VOICE_IDS[voice];
  const configuredId = variable ? process.env[variable]?.trim() : '';
  const standardId = voice === 'female-elevenlabs' && configuredId === '21m00Tcm4TlvDq8ikWAM'
    ? defaultId : configuredId || defaultId;
  const voiceId = pack === 'standard' ? standardId : NARRATOR_PACKS[pack][VOICE_GENDER[voice]];
  const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}?output_format=mp3_44100_128`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'xi-api-key': apiKey },
    signal: AbortSignal.timeout(25000),
    body: JSON.stringify({ text, model_id: 'eleven_multilingual_v2', ...(DELIVERY_SETTINGS[mood] ? { voice_settings: DELIVERY_SETTINGS[mood] } : {}) }),
  });
  if (!response.ok) {
    const status = [400, 401, 402, 403, 404, 422, 429].includes(response.status) ? response.status : 502;
    throw Object.assign(new Error('ElevenLabs ses oluşturamadı.'), { status });
  }
  return { buffer: Buffer.from(await response.arrayBuffer()), mimeType: 'audio/mpeg' };
}
