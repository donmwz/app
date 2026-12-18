# Zeno

Türk alfabesindeki 29 harfle oynanan tek oyunculu bilgi yarışması.

## Çalıştırma

1. Node.js 20 veya üzerini yükleyin.
2. Bağımlılıkları yükleyin: `npm install` (veya `pnpm install`).
3. `.env.local.example` dosyasını `.env.local` adıyla kopyalayıp `GEMINI_API_KEY` alanına Gemini API anahtarınızı yazın. (Sunucu `.env.local` dosyasını öncelikli, `.env` dosyasını yedek olarak okur.)
4. İsterseniz `GEMINI_TTS_MODEL` değişkeniyle modeli değiştirebilirsiniz (varsayılan: `gemini-3.8-flash-tts`).
5. Proje klasöründe `npm start` çalıştırın ve `http://localhost:3000` adresini açın.

## Seslendirme

Sunucu, `gemini-voices.mjs` üzerinden Gemini Interactions API (`v1beta/interactions`) ile Türkçe ses üretir. API anahtarı tarayıcıya gönderilmez.

- `female-gemini` → `Kore`
- `male-gemini` → `Puck`
- `duo-gemini` → Her soruda sırayla kadın ve erkek ses

Gemini TTS geçici olarak kullanılamazsa uygulama otomatik olarak tarayıcının `speechSynthesis` seslendirmesine düşer.
