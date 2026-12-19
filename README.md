# Zeno

Türk alfabesindeki 29 harfle oynanan tek oyunculu bilgi yarışması.

## Çalıştırma

1. Node.js 20 veya üzerini yükleyin.
2. Bağımlılıkları yükleyin: `npm install` (veya `pnpm install`).
3. `.env.local.example` dosyasını `.env.local` adıyla kopyalayıp `ELEVENLABS_API_KEY` alanına ElevenLabs API anahtarınızı yazın. Sunucu `.env.local` dosyasını öncelikli, `.env` dosyasını yedek olarak okur.
4. İsterseniz `ELEVENLABS_VOICE_FEMALE` ve `ELEVENLABS_VOICE_MALE` alanlarına kendi ses kimliklerinizi yazın.
5. Proje klasöründe `npm start` çalıştırın ve bilgisayarda `http://localhost:3001` adresini açın. Telefonda denemek için bilgisayarın yerel ağ IP adresini kullanın: `http://<bilgisayar-IP-adresi>:3001` (telefon ve bilgisayar aynı Wi-Fi ağında olmalı).

## Seslendirme

Sunucu, `elevenlabs-voices.mjs` üzerinden ElevenLabs Multilingual v2 ile Türkçe ses üretir. API anahtarı tarayıcıya gönderilmez. Vercel kullanıyorsanız `ELEVENLABS_API_KEY` değişkenini projenin ortam ayarlarına da ekleyin.

- Kadın → Sarah
- Erkek → Adam
- Sırayla → Her soruda kadın ve erkek ses

Seslendirme yalnızca ElevenLabs üzerinden oluşturulur; hizmete erişilemediğinde soru süresi yine başlar.
