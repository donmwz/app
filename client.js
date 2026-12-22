const ALPHABET = [...'ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ'];
const ARCADE = globalThis.ZenoArcadeRules;
const QUESTIONS = [
  ['A','Türkiye\'nin başkenti hangi şehirdir?',['Ankara','Adana','Antalya','Amasya'],0,'Coğrafya'],
  ['B','Türkiye\'de Uludağ ile tanınan il hangisidir?',['Bursa','Balıkesir','Bilecik','Bolu'],0,'Coğrafya'],
  ['C','İsviçre\'de Birleşmiş Milletlerin önemli merkezlerinden birine ev sahipliği yapan şehir hangisidir?',['Cenevre','Cakarta','Cidde','Cezayir'],0,'Coğrafya'],
  ['Ç','Şener Şen ve Kemal Sunal\'ın oynadığı, çöpçü Apti\'yi konu alan film hangisidir?',['Çöpçüler Kralı','Çiçek Abbas','Çarıklı Milyoner','Çıplak Vatandaş'],0,'Dizi & Film'],
  ['D','Türkiye\'nin güneydoğusundan Irak\'a akan nehir hangisidir?',['Dicle','Don','Dinyeper','Dinyester'],0,'Coğrafya'],
  ['E','Deniz seviyesinden yüksekliği en fazla olan dağ hangisidir?',['Everest','Elbruz','Erciyes','Etna'],0,'Coğrafya'],
  ['F','Başkenti Paris olan ülke hangisidir?',['Fransa','Finlandiya','Fas','Fiji'],0,'Coğrafya'],
  ['G','Başkenti Akra olan Batı Afrika ülkesi hangisidir?',['Gana','Gabon','Guatemala','Gürcistan'],0,'Coğrafya'],
  ['Ğ','Türkiye\'nin en yüksek dağı hangisidir? Bu harfte seçenekler Ğ içerir.',['Ağrı Dağı','Erciyes Dağı','Uludağ','Süphan Dağı'],0,'Coğrafya'],
  ['H','Evrenin en bol bulunan ikinci elementi hangisidir?',['Helyum','Hidrojen','Hafniyum','Holmiyum'],0,'Bilim'],
  ['I','Isının elektromanyetik dalgalarla aktarılmasına ne denir?',['Işınım','Isı iletimi','Isıl denge','Isı sığası'],0,'Bilim'],
  ['İ','Türkiye\'nin nüfus bakımından en büyük şehri hangisidir?',['İstanbul','İzmir','İzmit','İskenderun'],0,'Coğrafya'],
  ['J','Dinozorların yeniden canlandırıldığı bir tema parkını konu alan 1993 yapımı film hangisidir?',['Jurassic Park','Jumanji','Jaws','Joker'],0,'Dizi & Film'],
  ['K','Sabahattin Ali\'nin Raif Efendi ile Maria Puder\'i anlattığı romanı hangisidir?',['Kürk Mantolu Madonna','Kuyucaklı Yusuf','Karabibik','Kiralık Konak'],0,'Edebiyat'],
  ['L','Mona Lisa hangi müzede sergilenir?',['Louvre','Louvre-Lens','Louvre Abu Dabi','Lüksemburg Müzesi'],0,'Sanat'],
  ['M','Kızıl Gezegen olarak bilinen gezegen hangisidir?',['Mars','Merkür','Makemake','Miranda'],0,'Bilim'],
  ['N','Mısır\'dan geçerek Akdeniz\'e dökülen nehir hangisidir?',['Nil','Nijer','Nilüfer','Neckar'],0,'Coğrafya'],
  ['O','Avcı takımyıldızının yaygın adı nedir?',['Orion','Oğlak','Okçu','Oktant'],0,'Bilim'],
  ['Ö','Düzenli biçimde tekrarlanan şekil veya sayı dizisine ne denir?',['Örüntü','Ölçüm','Önerme','Örneklem'],0,'Matematik'],
  ['P','Başkenti Lizbon olan ülke hangisidir?',['Portekiz','Polonya','Paraguay','Peru'],0,'Coğrafya'],
  ['R','Çalıkuşu romanının yazarı kimdir?',['Reşat Nuri Güntekin','Rıfat Ilgaz','Refik Halit Karay','Rainer Maria Rilke'],0,'Edebiyat'],
  ['S','Adapazarı yakınlarından geçip Karadeniz\'e dökülen nehir hangisidir?',['Sakarya','Seyhan','Sava','Sen Nehri'],0,'Coğrafya'],
  ['Ş','Göbeklitepe hangi ilimizdedir?',['Şanlıurfa','Şırnak','Şam','Şanghay'],0,'Coğrafya'],
  ['T','Arnavutluk\'un başkenti hangi şehirdir?',['Tiran','Tiflis','Tallinn','Tahran'],0,'Coğrafya'],
  ['U','Başkenti Montevideo olan Güney Amerika ülkesi hangisidir?',['Uruguay','Ukrayna','Uganda','Umman'],0,'Coğrafya'],
  ['Ü','Bir üçgenin kenar uzunluklarının toplamına ne denir?',['Üçgenin çevresi','Üçgenin alanı','Üçgenin yüksekliği','Üçgenin iç açılar toplamı'],0,'Matematik'],
  ['V','Avusturya\'nın başkenti hangisidir?',['Viyana','Venedik','Valensiya','Varşova'],0,'Coğrafya'],
  ['Y','Antik Olimpiyat Oyunlarının doğduğu ülke hangisidir?',['Yunanistan','Yemen','Yeni Zelanda','Yeşil Burun Adaları'],0,'Tarih'],
  ['Z','Uzun boynu ve benekli postuyla tanınan hayvan hangisidir?',['Zürafa','Zebra','Zebu','Zargana'],0,'Doğa']
].map(([letter,text,options,answer,category])=>({letter,text,options,answer,category}));

const DIFFICULTIES={easy:{count:4,penalty:10,label:'KOLAY'},normal:{count:4,penalty:10,label:'ORTA'},hard:{count:4,penalty:10,label:'ZOR'}};
const THEMES={general:{label:'🌐 Genel Kültür',class:'theme-general'},cinema:{label:'🎬 Dizi & Film',class:'theme-cinema'},music:{label:'🎧 Müzik',class:'theme-music'},sport:{label:'🏆 Spor',class:'theme-sport'}};
const eras=[{id:'current',label:'Güncel',icon:'✨'},{id:'nostalgia',label:'Nostalji',icon:'📼'}];
const origins=[{id:'local',label:'Yerli',icon:'🇹🇷'},{id:'foreign',label:'Yabancı',icon:'🌍'}];
const mediaBranches=['series','film'].map((id,index)=>({id,label:index?'Film':'Dizi',icon:index?'🎞️':'📺',description:index?'Yerli ve yabancı filmler':'Yerli ve yabancı diziler',children:origins.map(origin=>({...origin,description:`${index?'Film':'Dizi'} seçkisi`,children:eras}))}));
const musicEras=[{id:'current',label:'Güncel',icon:'✨'},{id:'2000s',label:"2000'ler",icon:'💿'},{id:'90s',label:"90'lar",icon:'📀'},{id:'80s',label:"80'ler",icon:'🎹'}];
const CATEGORY_TREE=[
  {id:'general',label:'Genel Kültür',icon:'🌐',description:'Alfabeyi baştan sona tamamla',theme:'general'},
  {id:'knowledge',label:'Bilgi Yarışı',icon:'🧠',description:'Tarih, coğrafya ve bilim',theme:'general',children:[
    {id:'history',label:'Tarih',icon:'🏛️',description:'Antik çağlardan Cumhuriyet’e'},
    {id:'geography',label:'Coğrafya',icon:'🗺️',description:'Ülkeler, dağlar, nehirler'},
    {id:'science',label:'Bilim & Teknoloji',icon:'🔬',description:'Fizik, kimya, biyoloji, uzay'},
  ]},
  {id:'media',label:'Dizi & Film',icon:'🎬',description:'Dizi veya film seçkisi',theme:'cinema',children:mediaBranches},
  {id:'music',label:'Müzik',icon:'🎧',description:'Yerli ve yabancı müzik',theme:'music',children:origins.map(origin=>({...origin,description:'Dönem seçerek devam et',children:musicEras}))},
  {id:'sport',label:'Spor',icon:'🏆',description:'Spor genel kültürü',theme:'sport'},
];
const $=id=>document.getElementById(id);
function isMobileGameLayout(){
  const agent=typeof navigator==='undefined'?'':navigator.userAgent||'';
  return matchMedia('(max-width: 760px)').matches
    ||matchMedia('(hover: none) and (pointer: coarse)').matches
    ||/Android|iPhone|iPad|iPod|Mobile/i.test(agent);
}
const generalQuestions=fetch('/data/genel-kultur.json').then(response=>{if(!response.ok)throw new Error('Genel kültür soru dosyası yüklenemedi.');return response.json();}).catch(error=>{console.error(error);return null;});
const sportQuestions=fetch('/data/spor.json').then(response=>{if(!response.ok)throw new Error('Spor soru dosyası yüklenemedi.');return response.json();}).catch(error=>{console.error(error);return null;});
const loadBank=(url,label)=>fetch(url).then(response=>{if(!response.ok)throw new Error(`${label} soru dosyası yüklenemedi.`);return response.json();}).catch(error=>{console.error(error);return null;});
const historyQuestions=loadBank('/data/tarih.json','Tarih');
const geographyQuestions=loadBank('/data/cografya.json','Coğrafya');
const scienceQuestions=loadBank('/data/bilim.json','Bilim');
const filmNostalgiaQuestions=fetch('/data/film-yerli-nostalji.json').then(response=>{if(!response.ok)throw new Error('Film soru dosyası yüklenemedi.');return response.json();}).catch(error=>{console.error(error);return null;});
const localCurrentSeriesQuestions=fetch('/data/dizi-yerli-guncel.json').then(response=>{if(!response.ok)throw new Error('Güncel dizi soru dosyası yüklenemedi.');return response.json();}).catch(error=>{console.error(error);return null;});
const localNostalgiaSeriesQuestions=fetch('/data/dizi-yerli-nostalji.json').then(response=>{if(!response.ok)throw new Error('Nostalji dizi soru dosyası yüklenemedi.');return response.json();}).catch(error=>{console.error(error);return null;});
const foreignCurrentFilmQuestions=fetch('/data/film-yabanci-guncel.json').then(response=>{if(!response.ok)throw new Error('Güncel yabancı film soru dosyası yüklenemedi.');return response.json();}).catch(error=>{console.error(error);return null;});
const foreignNostalgiaFilmQuestions=fetch('/data/film-yabanci-nostalji.json').then(response=>{if(!response.ok)throw new Error('Yabancı nostalji film soru dosyası yüklenemedi.');return response.json();}).catch(error=>{console.error(error);return null;});
const foreignCurrentSeriesQuestions=fetch('/data/dizi-yabanci-guncel.json').then(response=>{if(!response.ok)throw new Error('Güncel yabancı dizi soru dosyası yüklenemedi.');return response.json();}).catch(error=>{console.error(error);return null;});
const foreignNostalgiaSeriesQuestions=fetch('/data/dizi-yabanci-nostalji.json').then(response=>{if(!response.ok)throw new Error('Yabancı nostalji dizi soru dosyası yüklenemedi.');return response.json();}).catch(error=>{console.error(error);return null;});
const state={theme:'general',difficulty:'easy',voice:'female-elevenlabs',selectionPath:[],selectionLabels:[],questions:QUESTIONS,musicTracks:[],menuAudio:null,menuMusicActive:false,gameStartPending:false,gameOpeningReady:false,index:0,score:0,correct:0,wrong:0,passed:0,muted:false,timer:null,deadline:0,locked:false,audio:null,backgroundAudio:null,backgroundTrack:null,countdownAudioContext:null,musicIntroActive:false,musicIntroTimer:null,musicCountdownTimer:null,speechController:null,questionToken:0,ttsNoticeShown:false};
const STANDARD_GAME_TRACK='zeno/Standart Tema.mp3';
const TRACK_TITLES={};
let gameMusicPlayer=null,pendingMusicAudio=null,gameMusicGain=null;
function routeGameMusic(audio){
  if(gameMusicGain)return;
  const context=state.countdownAudioContext;
  if(!context)return;
  try{
    const source=context.createMediaElementSource(audio),gain=context.createGain();
    source.connect(gain);gain.connect(context.destination);gameMusicGain=gain;
  }catch{}
}
function setGameMusicVolume(audio,volume){
  if(gameMusicGain&&audio===gameMusicPlayer){audio.volume=1;gameMusicGain.gain.value=volume;}
  else audio.volume=volume;
}
const musicUnlockButton=document.createElement('button');
musicUnlockButton.type='button';musicUnlockButton.className='music-unlock-button hidden';musicUnlockButton.textContent='♫ Müziği aç';document.body.append(musicUnlockButton);
function clearMusicUnlock(audio){if(pendingMusicAudio===audio){pendingMusicAudio=null;musicUnlockButton.classList.add('hidden');}}
function playMusicAudio(audio){
  audio.play().then(()=>clearMusicUnlock(audio)).catch(error=>{
    if(error.name==='NotAllowedError'){pendingMusicAudio=audio;musicUnlockButton.classList.remove('hidden');}
    else if(error.name!=='AbortError'){clearMusicUnlock(audio);toast('Müzik dosyası çalınamadı.');}
  });
}
function primeGameMusic(){
  prepareCountdownAudio();
  if(state.muted)return;
  const audio=gameMusicPlayer||(gameMusicPlayer=new Audio());
  routeGameMusic(audio);
  if(state.backgroundAudio===audio||audio.zenoPrimed||audio.zenoPriming)return;
  audio.zenoPriming=true;
  audio.src='/music/zeno/Standart%20Tema.mp3';audio.zenoTrack=STANDARD_GAME_TRACK;audio.muted=true;
  audio.play().then(()=>{audio.zenoPrimed=true;if(state.backgroundAudio!==audio&&audio.muted){audio.pause();audio.currentTime=0;}}).catch(()=>{}).finally(()=>{audio.zenoPriming=false;});
}
musicUnlockButton.addEventListener('click',()=>{if(pendingMusicAudio)playMusicAudio(pendingMusicAudio);});
document.addEventListener('pointerdown',event=>{if(state.countdownAudioContext?.state==='suspended')prepareCountdownAudio();if(event.target!==musicUnlockButton&&pendingMusicAudio&&!state.muted)playMusicAudio(pendingMusicAudio);});
document.addEventListener('visibilitychange',()=>{
  if(state.mode==='fast'&&!$('gameScreen').classList.contains('hidden')){
    // The shared 60-second clock continues while the tab is hidden.
    if(!document.hidden)drawFastClock();
    return;
  }
  if(document.hidden){
    if(!$('gameScreen').classList.contains('hidden')){
      if(state.timerActive){state.pausedTimerRemaining=Math.max(0,state.deadline-Date.now());stopTimer();}
      if(state.nextTimer){state.pausedNextRemaining=Math.max(0,state.nextDeadline-Date.now());clearTimeout(state.nextTimer);state.nextTimer=null;}
    }
    return;
  }
  if(state.countdownAudioContext&&state.countdownAudioContext.state!=='running')prepareCountdownAudio();
  if($('gameScreen').classList.contains('hidden'))return;
  if(Number.isFinite(state.pausedNextRemaining)){
    const remaining=state.pausedNextRemaining;state.pausedNextRemaining=null;scheduleNext(remaining);
  }else if(Number.isFinite(state.pausedTimerRemaining)){
    const remaining=state.pausedTimerRemaining;state.pausedTimerRemaining=null;beginQuestionTimer(remaining);
  }
});
async function loadGameMusic(){
  if(selectedMusicPack()){const tracks=await loadSelectedMusicTracks();if(tracks.length)return tracks;}
  return [STANDARD_GAME_TRACK];
}
function stopBackgroundMusic(){if(state.backgroundAudio){clearMusicUnlock(state.backgroundAudio);state.backgroundAudio.pause();state.backgroundAudio.currentTime=0;state.backgroundAudio=null;}state.backgroundTrack=null;}
function pickBackgroundTrack(){
  if(!state.musicTracks.length)return null;
  const scope=state.selectionPath.join('/')||'general',bagKey=`harfharf-track-bag:${scope}`,lastKey=`harfharf-last-track:${scope}`;
  let bag=[];try{bag=JSON.parse(localStorage.getItem(bagKey)||'[]');}catch{}
  bag=Array.isArray(bag)?bag.filter(track=>state.musicTracks.includes(track)):[];
  if(!bag.length){const last=localStorage.getItem(lastKey);bag=state.musicTracks.filter(track=>track!==last);if(!bag.length)bag=[...state.musicTracks];for(let i=bag.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[bag[i],bag[j]]=[bag[j],bag[i]];}}
  const track=bag.shift();localStorage.setItem(bagKey,JSON.stringify(bag));localStorage.setItem(lastKey,track);return track;
}
function playTrack(track,volume,defer=false){
  if(!track)return;
  state.backgroundTrack=track;
  if(state.muted)return;
  const audio=gameMusicPlayer||(gameMusicPlayer=new Audio());
  audio.pause();
  if(audio.zenoTrack!==track){audio.src=`/music/${track.split('/').map(encodeURIComponent).join('/')}`;audio.zenoTrack=track;}else{audio.currentTime=0;}
  routeGameMusic(audio);
  audio.muted=false;audio.preload='auto';setGameMusicVolume(audio,volume*musicVolume());state.backgroundAudio=audio;
  audio.onended=()=>{if(state.backgroundAudio===audio){state.backgroundAudio=null;playNextBackgroundTrack();}};
  audio.onerror=()=>{if(state.backgroundAudio===audio){state.backgroundAudio=null;state.backgroundTrack=null;toast('Arka plan müziği yüklenemedi.');}};
  if(defer)return;
  playMusicAudio(audio);
}
function playNextBackgroundTrack(){if(state.muted||!state.musicTracks.length||(state.musicIntroActive&&!state.musicCountdownStarted)||(!state.musicIntroActive&&$('gameScreen').classList.contains('hidden')))return;playTrack(pickBackgroundTrack(),state.musicIntroActive ? .38 : .2);}
function startBackgroundMusic(){stopBackgroundMusic();playNextBackgroundTrack();}
function syncBackgroundMusic(){if(state.muted||(state.musicIntroActive&&!state.musicCountdownStarted)){state.backgroundAudio?.pause();return;}if(state.backgroundAudio){setGameMusicVolume(state.backgroundAudio,(state.musicIntroActive ? .38 : .2)*musicVolume());playMusicAudio(state.backgroundAudio);return;}if((state.musicIntroActive||!$('gameScreen').classList.contains('hidden'))&&state.musicTracks.length)playTrack(state.backgroundTrack||pickBackgroundTrack(),state.musicIntroActive ? .38 : .2);}
function prepareCountdownAudio(){
  try{const AudioContextClass=window.AudioContext||window.webkitAudioContext;if(!AudioContextClass)return;const context=state.countdownAudioContext||(state.countdownAudioContext=new AudioContextClass());if(context.state!=='running'&&context.state!=='closed')context.resume().catch(()=>{});}catch{}
}
function playCountdownTick(number){
  if(state.muted)return;
  try{
    const AudioContextClass=window.AudioContext||window.webkitAudioContext;if(!AudioContextClass)return;
    const context=state.countdownAudioContext||(state.countdownAudioContext=new AudioContextClass());if(context.state==='suspended')context.resume().catch(()=>{});
    const oscillator=context.createOscillator(),gain=context.createGain(),now=context.currentTime;
    oscillator.type='sine';oscillator.frequency.setValueAtTime(480+(3-number)*145,now);oscillator.frequency.exponentialRampToValueAtTime((480+(3-number)*145)*.94,now+.09);
    gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(.055*musicVolume(),now+.008);gain.gain.exponentialRampToValueAtTime(.0001,now+.12);
    oscillator.connect(gain);gain.connect(context.destination);oscillator.start(now);oscillator.stop(now+.13);
  }catch{}
}
function playQuizFeedback(kind){
  if(state.muted)return;
  try{
    const AudioContextClass=window.AudioContext||window.webkitAudioContext;if(!AudioContextClass)return;
    const context=state.countdownAudioContext||(state.countdownAudioContext=new AudioContextClass());if(context.state==='suspended')context.resume().catch(()=>{});
    const now=context.currentTime,notes={select:[[520,0,.045,.022]],correct:[[660,0,.075,.038],[880,.065,.09,.032]],wrong:[[310,0,.07,.03],[245,.055,.09,.024]],combo:[[660,0,.07,.035],[880,.06,.07,.035],[1100,.12,.1,.03]],final:[[440,0,.13,.035],[660,.11,.13,.035],[880,.22,.18,.03]]}[kind]||[];
    notes.forEach(([frequency,delay,duration,volume])=>{
      const oscillator=context.createOscillator(),gain=context.createGain(),start=now+delay;
      oscillator.type='sine';oscillator.frequency.setValueAtTime(frequency,start);
      gain.gain.setValueAtTime(.0001,start);gain.gain.exponentialRampToValueAtTime(Math.max(.0001,volume*musicVolume()),start+.006);gain.gain.exponentialRampToValueAtTime(.0001,start+duration);
      oscillator.connect(gain);gain.connect(context.destination);oscillator.start(start);oscillator.stop(start+duration+.015);
    });
  }catch{}
}
const MUSIC_VOL_KEY='harfharf-music-vol',TTS_KEY='harfharf-tts',MOTION_KEY='harfharf-reduce-motion';
function musicVolume(){const value=parseFloat(localStorage.getItem(MUSIC_VOL_KEY));return Number.isFinite(value)?Math.min(1,Math.max(0,value)):1;}
const ttsEnabled=()=>localStorage.getItem(TTS_KEY)!=='0';
const reduceMotion=()=>localStorage.getItem(MOTION_KEY)==='1';
function applyMotionPref(){document.body.classList.toggle('reduce-motion',reduceMotion());}
applyMotionPref();
function applyTheme(){document.body.classList.remove('theme-general','theme-cinema','theme-music','theme-sport');if(THEMES[state.theme]?.class)document.body.classList.add(THEMES[state.theme].class);}
applyTheme();
const REWARDS=[
  {points:500,icon:'🌃',title:'İstanbul Gecesi',description:'Ana ekran ve Harf Yolu için İstanbul gecesi teması.',theme:'istanbul'},
  {points:1000,icon:'📻',title:'Osman İşmen Radyosu',description:'Yarışma sırasında Osman İşmen Orkestrası parçalarını çal.',feature:'radio'},
  {points:1500,icon:'🎛️',title:'Zeno Klasik',description:'Zeno’nun klasik yarışma programı teması: ana ekran ve Harf Yolu.',theme:'zeno'},
  {points:2000,icon:'🏴‍☠️',title:'Karayip Korsanları Müzik Paketi',description:'Karayip Korsanları parçalarını yarışma müziği olarak seç.',feature:'pirates'},
  {points:2500,icon:'🎙️',title:'Sahne Sunucuları',description:'Şarlot ve Corc ile yeni bir sunucu çifti.',narrator:'sahne'},
  {points:3000,icon:'🎬',title:'Klasik Açılış Paketi',description:'Önceki 29 harfli Zeno çarkını ve klasik geri sayım seslerini yeniden kullan.',feature:'opening'},
  {points:3500,icon:'🎤',title:'Final Sunucuları',description:'Matilda ve Danyel ile yeni bir sunucu çifti.',narrator:'final'},
  {points:5000,icon:'🏅',title:'Özel profil rozeti',description:'Profilinde görünen altın oyuncu rozeti.'},
  {points:5000,icon:'🎭',title:'Duygu Durumları',description:'Şakacı, eğlenceli, coşkulu, bilge, sakin, gizemli, ciddi, heyecanlı ve öğretici okuma tarzlarını aç.',feature:'moods'},
  {points:6000,icon:'🎙️',title:'Sunucu Ses Paketi I',description:'Talya ve Elara seslerini aç.',voices:['talia-elevenlabs','elara-elevenlabs']},
  {points:7500,icon:'🎙️',title:'Sunucu Ses Paketi II',description:'Ceyda ve Lorens seslerini aç.',voices:['jade-elevenlabs','lawrence-elevenlabs']},
  {points:9000,icon:'🎙️',title:'Sunucu Ses Paketi III',description:'Varen ve Kaleb seslerini aç.',voices:['warren-elevenlabs','caleb-elevenlabs']},
];
const SCORE_MILESTONES=[1000,2500,5000,7500,10000,15000,20000];

if(window.ZENO_AURORA) REWARDS.unshift(window.ZENO_AURORA.reward);
const OPENING_KEY='harfharf-opening';
function selectedOpening(){
  return localStorage.getItem(OPENING_KEY)==='classic'&&rewardUnlocked('opening')?'classic':'stage';
}
function setOpening(value){
  if(value==='classic'&&rewardUnlocked('opening'))localStorage.setItem(OPENING_KEY,'classic');
  else localStorage.removeItem(OPENING_KEY);
  renderRewards();
}
const STORY_STAGES=[
  {id:'general',title:'Genel Kültür',icon:'🌐',description:'Yolculuğun ilk durağı: alfabeyi baştan sona tamamla.',path:['general']},
  {id:'film-local-nostalgia',title:'Yeşilçam',icon:'🎞️',description:'Yerli film klasikleriyle nostalji turu.',path:['media','film','local','nostalgia']},
  {id:'series-local-nostalgia',title:'Yerli Dizi Klasikleri',icon:'📺',description:'Unutulmaz yerli dizilerin izinde.',path:['media','series','local','nostalgia']},
  {id:'series-local-current',title:'Güncel Yerli Diziler',icon:'📡',description:'Ekranların yeni gözdeleri.',path:['media','series','local','current']},
  {id:'film-foreign-nostalgia',title:'Yabancı Film Klasikleri',icon:'🎬',description:'Sinema tarihinin efsaneleri.',path:['media','film','foreign','nostalgia']},
  {id:'film-foreign-current',title:'Güncel Yabancı Filmler',icon:'🍿',description:'Vizyonun son dönem yapımları.',path:['media','film','foreign','current']},
  {id:'series-foreign-nostalgia',title:'Yabancı Dizi Klasikleri',icon:'📼',description:'Dünyayı ekrana kilitleyen klasikler.',path:['media','series','foreign','nostalgia']},
  {id:'series-foreign-current',title:'Güncel Yabancı Diziler',icon:'🌍',description:'Dünyanın konuştuğu diziler.',path:['media','series','foreign','current']},
  {id:'knowledge-history',title:'Tarih Yolu',icon:'🏛️',description:'Antik uygarlıklardan Kurtuluş Savaşı’na zaman yolculuğu.',path:['knowledge','history']},
  {id:'knowledge-geography',title:'Coğrafya Turu',icon:'🗺️',description:'Dağlar, nehirler ve ülkeler: dünyayı karış karış gez.',path:['knowledge','geography']},
  {id:'knowledge-science',title:'Bilim & Teknoloji',icon:'🔬',description:'Atomdan galaksilere merak edenlerin etabı.',path:['knowledge','science']},
  {id:'sport-arena',title:'Spor Arenası',icon:'🏆',description:'Yolun son etabı: sahaların ve kortların efsaneleri.',path:['sport']},
];
const STORY_WORLDS={
  general:{title:'Genel Kültür',kicker:'DÜNYA I',description:'Tarihten bilime, her alandan sorular'},
  media:{title:'Dizi & Film',kicker:'DÜNYA II',description:'Yeşilçam’dan güncel yabancı dizilere'},
  knowledge:{title:'Bilgi Yarışı',kicker:'DÜNYA III',description:'Tarih, coğrafya ve bilimde derin sorular'},
  sport:{title:'Spor Dünyası',kicker:'DÜNYA IV',description:'Stadyumlardan olimpiyatlara'},
};
const STORY_LEVELS=[
  {difficulty:'easy',label:'Kolay',goals:[{text:'En az 12 doğru cevap ver',test:r=>r.correct>=12},{text:'150 veya daha fazla puan topla',test:r=>r.score>=150},{text:'En fazla 4 yanlış yap',test:r=>r.wrong<=4}]},
  {difficulty:'normal',label:'Orta',goals:[{text:'En az 15 doğru cevap ver',test:r=>r.correct>=15},{text:'180 veya daha fazla puan topla',test:r=>r.score>=180},{text:'En fazla 3 pas veya süre aşımı',test:r=>r.passed<=3}]},
  {difficulty:'hard',label:'Zor',goals:[{text:'En az 18 doğru cevap ver',test:r=>r.correct>=18},{text:'210 veya daha fazla puan topla',test:r=>r.score>=210},{text:'En fazla 2 yanlış yap',test:r=>r.wrong<=2}]},
];
const STORY_CHAPTERS=STORY_STAGES.flatMap((stage,stageIndex)=>STORY_LEVELS.map((level,levelIndex)=>({...level,id:`${stage.id}-${level.difficulty}`,number:stageIndex*STORY_LEVELS.length+levelIndex+1,stage,stageIndex})));
const STORY_STAR_BONUS=20;
function readStory(){try{const progress=JSON.parse(localStorage.getItem('harfharf-story')||'{}');return progress&&typeof progress==='object'?progress:{};}catch{return{};}}
const storedChapterGoals=(progress,chapter)=>progress[chapter.id]?.goals||chapter.goals.map(()=>false);
const chapterGoals=(progress,chapter)=>promoActive()?chapter.goals.map(()=>true):storedChapterGoals(progress,chapter);
const chapterStars=(progress,chapter)=>chapterGoals(progress,chapter).filter(Boolean).length;
const chapterCleared=(progress,chapter)=>promoActive()||Boolean(chapterGoals(progress,chapter)[0]);
const chapterUnlocked=(progress,index)=>promoActive()||index===0||chapterCleared(progress,STORY_CHAPTERS[index-1]);
function currentChapterIndex(progress){const index=STORY_CHAPTERS.findIndex(chapter=>!chapterCleared(progress,chapter));return index===-1?STORY_CHAPTERS.length-1:index;}
const starText=count=>'★'.repeat(count)+'☆'.repeat(3-count);
const totalScore=()=>Number(localStorage.getItem('harfharf-total')||0);
const PROMO_KEY='harfharf-promo';
const promoActive=()=>localStorage.getItem(PROMO_KEY)==='zeno2027';
const rewardAvailable=reward=>Boolean(reward)&&(promoActive()||totalScore()>=reward.points);
const rewardProgressScore=()=>promoActive()?Math.max(totalScore(),...REWARDS.map(reward=>reward.points)):totalScore();
const BACKDROP_KEY='harfharf-backdrop';
function setBackdropAppearance(theme){
  document.body.classList.toggle('backdrop-istanbul',theme==='istanbul');
  const aurora=theme===window.ZENO_AURORA?.id;
  document.body.classList.toggle('backdrop-aurora',aurora);
  $('classicStoryStyles').disabled=aurora;
  $('auroraStoryStyles').disabled=!aurora;
  makeHomeRing();
  if(state.menuAudio&&!state.onlineMusic)$('setupScreen').classList.contains('hidden')?playZenoMenuMusic():playZenoHomeMusic();
}
function applyBackdrop(){
  const reward=REWARDS.find(item=>item.theme===localStorage.getItem(BACKDROP_KEY));
  setBackdropAppearance(rewardAvailable(reward)?reward.theme:(window.ZENO_AURORA?.id||'zeno'));
  if(!$('storyScreen').classList.contains('hidden'))renderStory();
}
function toggleBackdrop(theme){
  const reward=REWARDS.find(item=>item.theme===theme);
  if(!rewardAvailable(reward))return;
  localStorage.setItem(BACKDROP_KEY,theme);
  applyBackdrop();renderRewards();
}
const activeBackdropTheme=()=>document.body.classList.contains('backdrop-istanbul')?'istanbul':document.body.classList.contains('backdrop-aurora')?window.ZENO_AURORA.id:'zeno';
const RADIO_KEY='harfharf-radio',MUSIC_PACK_KEY='harfharf-music-pack';
const NARRATOR_PACK_KEY='harfharf-narrator-pack';
const NARRATOR_PACKS={standard:'Standart sunucular',sahne:'Sahne Sunucuları',final:'Final Sunucuları'};
const MOOD_KEY='harfharf-narrator-mood';
const MOODS={standard:'Doğal',sakaci:'Şakacı',eglenceli:'Eğlenceli',coskulu:'Coşkulu',bilge:'Bilge',sakin:'Sakin',enerjik:'Enerjik',gizemli:'Gizemli',ciddi:'Ciddi',heyecanli:'Heyecanlı',ogretici:'Öğretici'};
function selectedMood(){
  const mood=localStorage.getItem(MOOD_KEY)||'standard';
  return rewardUnlocked('moods')&&Object.hasOwn(MOODS,mood)?mood:'standard';
}
function syncMoods(){
  const select=$('moodSelect');if(!select)return;
  const unlocked=rewardUnlocked('moods');
  select.replaceChildren(...Object.entries(MOODS).map(([id,label])=>{const option=new Option(label,id);option.disabled=id!=='standard'&&!unlocked;return option;}));
  select.value=selectedMood();
  if(!unlocked)localStorage.removeItem(MOOD_KEY);
  $('moodPreviewBtn').disabled=!unlocked;
  $('moodHint').textContent=unlocked?'Seçilen duygu, tüm sunucu seslerine uygulanır.':'Duygu durumları 5.000 puanda açılır.';
}
function selectedNarratorPack(){
  const pack=localStorage.getItem(NARRATOR_PACK_KEY)||'standard';
  return pack==='standard'||(NARRATOR_PACKS[pack]&&REWARDS.some(r=>r.narrator===pack&&rewardAvailable(r)))?pack:'standard';
}
function syncNarratorPacks(){
  const select=$('narratorPackSelect');if(!select)return;
  const old=localStorage.getItem(NARRATOR_PACK_KEY);
  const migrated={enerjik:'enerjik',sakaci:'sakaci',sakin:'sakin',arena:'coskulu'}[old];
  if(migrated){if(rewardUnlocked('moods'))localStorage.setItem(MOOD_KEY,migrated);localStorage.removeItem(NARRATOR_PACK_KEY);}
  const active=selectedNarratorPack();
  if(active==='standard')localStorage.removeItem(NARRATOR_PACK_KEY);
  select.replaceChildren(...Object.entries(NARRATOR_PACKS).map(([id,label])=>{
    const option=new Option(label,id);
    if(id!=='standard'&&!REWARDS.some(r=>r.narrator===id&&rewardAvailable(r))){option.disabled=true;option.textContent=`${label} · ${REWARDS.find(r=>r.narrator===id).points.toLocaleString('tr-TR')} puan`;}
    return option;
  }));select.value=active;
}
function setNarratorPack(pack){
  if(pack==='standard')localStorage.removeItem(NARRATOR_PACK_KEY);
  else if(REWARDS.some(r=>r.narrator===pack&&rewardAvailable(r)))localStorage.setItem(NARRATOR_PACK_KEY,pack);
  syncNarratorPacks();
}
const MUSIC_PACKS={
  osman:{feature:'radio',folder:'radyo/Osman İşmen Radyosu'},
  pirates:{feature:'pirates',folder:'radyo/Karayip Korsanları Radyosu'}
};
const RADIO_MATCH=/osman\s+işmen/;
const isOsmanTrack=track=>RADIO_MATCH.test(track.normalize('NFC').toLocaleLowerCase('tr-TR'));

const rewardUnlocked=feature=>rewardAvailable(REWARDS.find(item=>item.feature===feature));
function selectedMusicPack(){
  const saved=localStorage.getItem(MUSIC_PACK_KEY)||(localStorage.getItem(RADIO_KEY)==='1'?'osman':null);
  return saved&&MUSIC_PACKS[saved]&&rewardUnlocked(MUSIC_PACKS[saved].feature)?saved:null;
}
async function loadMusicPackTracks(pack){
  if(!MUSIC_PACKS[pack])return [];
  try{
    const response=await fetch('/api/music?folder='+encodeURIComponent(MUSIC_PACKS[pack].folder));
    if(!response.ok)throw new Error('Müzik paketi yüklenemedi.');
    const result=await response.json(),tracks=Array.isArray(result.tracks)?result.tracks:[];
    return tracks;
  }catch{return [];}
}
async function loadSelectedMusicTracks(){
  return loadMusicPackTracks(selectedMusicPack());
}
const radioPlayer={tracks:[],durations:{},index:-1,audio:null,start:0,ready:false,raf:0};
function syncRewardPerks(){
  syncNarratorPacks();
  syncMoods();
  if(REWARDS.some(reward=>reward.voices?.includes(state.voice))&&!REWARDS.some(reward=>reward.voices?.includes(state.voice)&&rewardAvailable(reward))){state.voice='female-elevenlabs';localStorage.setItem(VOICE_KEY,state.voice);}
  syncVoiceUi();
  if(!rewardUnlocked('radio')&&localStorage.getItem(RADIO_KEY)==='1')localStorage.removeItem(RADIO_KEY);
  const saved=localStorage.getItem(MUSIC_PACK_KEY);
  if(saved&&(!MUSIC_PACKS[saved]||!rewardUnlocked(MUSIC_PACKS[saved].feature)))localStorage.removeItem(MUSIC_PACK_KEY);
}
/* Kişisel oyun istatistikleri */
const PERFORMANCE_KEY='harfharf-performance';
function readPerformance(){try{const value=JSON.parse(localStorage.getItem(PERFORMANCE_KEY)||'{}');return value&&typeof value==='object'?value:{};}catch{return{};}}
function savePerformance(){
  const stats=readPerformance(),categories={...(stats.categories||{})};
  for(const entry of state.performanceAnswers||[]){
    const category=entry.category||'Genel',previous=categories[category]||{correct:0,total:0};
    categories[category]={correct:previous.correct+(entry.correct?1:0),total:previous.total+1};
  }
  const fastest=[stats.fastest,state.fastest].filter(value=>Number.isFinite(value)&&value>0);
  localStorage.setItem(PERFORMANCE_KEY,JSON.stringify({games:(stats.games||0)+1,total:(stats.total||0)+(state.performanceAnswers||[]).length,correct:(stats.correct||0)+state.correct,fastest:fastest.length?Math.min(...fastest):null,bestStreak:Math.max(stats.bestStreak||0,state.bestStreak||0),categories}));
}
function renderPerformance(){
  if(!$('profileAccuracy'))return;
  const stats=readPerformance(),entries=Object.entries(stats.categories||{}).filter(([,v])=>v.total>0);
  entries.sort((a,b)=>(b[1].correct/b[1].total-a[1].correct/a[1].total)||b[1].total-a[1].total);
  $('profileAccuracy').textContent=stats.total?'%'+Math.round(stats.correct/stats.total*100):'—';
  $('profileFastest').textContent=stats.fastest?(stats.fastest/1000).toLocaleString('tr-TR',{maximumFractionDigits:2})+' sn':'—';
  $('profileCategory').textContent=entries[0]?.[0]||'—';
  $('profileStreak').textContent=String(stats.bestStreak||0);
  $('profileGames').textContent=String(stats.games||0);
}
/* Oyuncu profili */
const PROFILE_KEY='harfharf-profile',AVATARS=['😎','🦊','🐱','🐼','🦉','🐯','🦁','🐧','🚀','🎓','👑','🧠','⚡','🌙','🎮','🔥'];
const playerLevel=score=>Math.floor(score/100)+1;
const playerRank=level=>level>=25?'Efsane':level>=15?'Uzman':level>=10?'Bilgin':level>=5?'Meraklı':'Çaylak';
function readProfile(){try{const profile=JSON.parse(localStorage.getItem(PROFILE_KEY)||'{}');return{name:typeof profile.name==='string'?profile.name.trim().slice(0,14):'',avatar:AVATARS.includes(profile.avatar)?profile.avatar:''};}catch{return{name:'',avatar:''};}}
function saveProfile(patch){localStorage.setItem(PROFILE_KEY,JSON.stringify({...readProfile(),...patch}));applyProfile();}
function applyProfile(){
  renderPerformance();
  const {name,avatar}=readProfile(),score=totalScore(),display=name||'Oyuncu',face=avatar||(score>=5000||promoActive()?'🏅':'👤');
  const nameEl=document.querySelector('.player-copy strong'),faceEl=document.querySelector('.player-avatar');
  if(nameEl)nameEl.textContent=display.toLocaleUpperCase('tr-TR');if(faceEl)faceEl.textContent=face;
  if($('auroraName'))$('auroraName').textContent=display;
  const auroraFace=document.querySelector('.aurora-avatar');
  if(auroraFace){if(!auroraFace.dataset.svg)auroraFace.dataset.svg=auroraFace.innerHTML;auroraFace.innerHTML=avatar?`<span class="aurora-avatar-emoji">${avatar}</span>`:auroraFace.dataset.svg;}
  if($('profileAvatar')){
    const level=playerLevel(score);
    $('profileAvatar').textContent=face;$('profileRank').textContent=`${playerRank(level)} • Seviye ${level}`;$('profileScore').textContent=`${score.toLocaleString('tr-TR')} PUAN`;$('profileXpBar').style.width=`${Math.max(4,score%100)}%`;$('profileXpHint').textContent=`Sonraki seviyeye ${100-score%100} puan`;
    if(document.activeElement!==$('profileName'))$('profileName').value=name;
    document.querySelectorAll('#avatarPicker button').forEach(button=>button.classList.toggle('active',button.dataset.avatar===avatar));
  }
}
const updateTotal=()=>{const score=totalScore();$('totalScore').textContent=score.toLocaleString('tr-TR');$('playerLevel').textContent=String(Math.floor(score/100)+1);if($('auroraLevel')){$('auroraLevel').textContent=String(Math.floor(score/100)+1);$('auroraXpBar').style.width=`${Math.max(6,score%100)}%`;}applyProfile();renderHomeDashboard(score);syncRewardPerks();};
function renderHomeDashboard(score){
  score=promoActive()?Math.max(score,...REWARDS.map(reward=>reward.points)):score;
  const next=REWARDS.find(reward=>score<reward.points),previous=next?[...REWARDS].reverse().find(reward=>reward.points<=score)?.points||0:0,history=readHistory();
  const progress=readStory(),cleared=STORY_CHAPTERS.filter(chapter=>chapterCleared(progress,chapter)).length,stars=STORY_CHAPTERS.reduce((sum,chapter)=>sum+chapterStars(progress,chapter),0),chapter=STORY_CHAPTERS[currentChapterIndex(progress)];
  $('homeStoryTitle').textContent=cleared===STORY_CHAPTERS.length?'Yol tamamlandı':`Bölüm ${chapter.number} - ${chapter.stage.title}`;$('homeStoryBar').style.width=`${cleared/STORY_CHAPTERS.length*100}%`;$('homeStoryHint').textContent=`${cleared}/${STORY_CHAPTERS.length} bölüm • ★ ${stars}`;
  $('homeRewardTitle').textContent=next?next.title:'Hepsi açıldı';$('homeRewardBar').style.width=`${next?Math.min(100,(score-previous)/(next.points-previous)*100):100}%`;$('homeRewardHint').textContent=next?`${(next.points-score).toLocaleString('tr-TR')} puan kaldı`:'Tüm ödüller senin';
  $('homeBestScore').textContent=(history.length?Math.max(...history.map(entry=>entry.score)):0).toLocaleString('tr-TR');$('homeBestHint').textContent=history.length?`${history.length} yarışma oynandı`:'İlk rekorunu kır';
}
function readHistory(){try{const history=JSON.parse(localStorage.getItem('harfharf-history')||'[]');return Array.isArray(history)?history:[];}catch{return[];}}
function setGroup(group,value){document.querySelectorAll(`#${group} button`).forEach(b=>b.classList.toggle('active',b.dataset.value===value));}
document.querySelectorAll('.category-card').forEach(button=>button.addEventListener('click',()=>{
  document.querySelectorAll('.category-card').forEach(b=>b.classList.remove('selected'));
  button.classList.add('selected');state.theme=button.dataset.theme;applyTheme();
}));
document.querySelectorAll('#difficultyGroup button').forEach(button=>button.addEventListener('click',()=>{
  state.difficulty=button.dataset.value;setGroup('difficultyGroup',state.difficulty);
}));
function updateSettingsSummary(){setGroup('difficultyGroup',state.difficulty);}
updateSettingsSummary();
const VOICE_KEY='harfharf-voice';
const VALID_VOICES=['female-elevenlabs','male-elevenlabs','duo-elevenlabs','talia-elevenlabs','elara-elevenlabs','jade-elevenlabs','lawrence-elevenlabs','warren-elevenlabs','caleb-elevenlabs'];
const VOICE_LABELS={'female-elevenlabs':'Kadın','male-elevenlabs':'Erkek','duo-elevenlabs':'Sırayla','talia-elevenlabs':'Talya','elara-elevenlabs':'Elara','jade-elevenlabs':'Ceyda','lawrence-elevenlabs':'Lorens','warren-elevenlabs':'Varen','caleb-elevenlabs':'Kaleb'};
const voiceRewardAvailable=id=>!REWARDS.some(reward=>reward.voices?.includes(id))||REWARDS.some(reward=>reward.voices?.includes(id)&&rewardAvailable(reward));
function currentNarratorVoice(){return state.voice==='duo-elevenlabs'?(state.index%2===0?'female-elevenlabs':'male-elevenlabs'):state.voice;}
{
  const saved=localStorage.getItem(VOICE_KEY)?.replace('-gemini','-elevenlabs');
  state.voice=VALID_VOICES.includes(saved)&&voiceRewardAvailable(saved)?saved:(saved?.startsWith('male')||saved==='p-bilge'||saved==='p-spiker'||saved==='p-gizemli'||saved==='p-robot'?'male-elevenlabs':'female-elevenlabs');
}
function setVoice(id){
  if(!VALID_VOICES.includes(id)||!voiceRewardAvailable(id))return;
  state.voice=id;localStorage.setItem(VOICE_KEY,id);syncVoiceUi();
}
function previewVoice(){
  if(state.muted){toast('Önce oyun seslerini açmalısın.');return;}
  speak('Zeno bilgi yarışmasına hoş geldin, hazırsan başlayalım!');
}
function syncVoiceUi(){
  document.querySelectorAll('#voiceGroup button').forEach(btn=>{
    const active=btn.dataset.voice===state.voice;
    const unlocked=voiceRewardAvailable(btn.dataset.voice);
    btn.classList.toggle('active',active);btn.setAttribute('aria-pressed',String(active));
    btn.disabled=!unlocked;
    const reward=REWARDS.find(item=>item.voices?.includes(btn.dataset.voice));
    btn.textContent=unlocked?VOICE_LABELS[btn.dataset.voice]:`${VOICE_LABELS[btn.dataset.voice]} · ${reward.points.toLocaleString('tr-TR')}`;
    if(reward)btn.title=unlocked?`${VOICE_LABELS[btn.dataset.voice]} sesi açık`:`${reward.points.toLocaleString('tr-TR')} puanda açılır`;
  });
}
$('voiceGroup').querySelectorAll('button').forEach(btn=>btn.addEventListener('click',()=>setVoice(btn.dataset.voice)));
$('voicePreviewBtn').addEventListener('click',previewVoice);
$('narratorPackSelect').addEventListener('change',event=>setNarratorPack(event.target.value));
$('moodSelect').addEventListener('change',event=>{if(rewardUnlocked('moods'))localStorage.setItem(MOOD_KEY,event.target.value);syncMoods();});
$('moodPreviewBtn').addEventListener('click',()=>{if(state.muted){toast('Önce sesleri açmalısın.');return;}speak('Zeno bilgi yarışmasına hoş geldiniz!');});
syncNarratorPacks();
syncMoods();
syncVoiceUi();syncAudioUi();syncRewardPerks();updateTotal();applyBackdrop();
function syncAudioUi(){
  const icon=state.muted?'♩':'♫';
  if($('soundIcon'))$('soundIcon').textContent=icon;
  if($('homeSoundIcon'))$('homeSoundIcon').textContent=icon;
  if($('gameSoundToggle'))$('gameSoundToggle').textContent=icon;
  if($('audioStateSummary'))$('audioStateSummary').textContent=state.muted?'SESSİZ':'AÇIK';
  if($('audioStateHint'))$('audioStateHint').textContent=state.muted?'Menü müziği ve soru seslendirmesi şu anda kapalı':'Menü müziği, geri sayım ve soru seslendirmesi aktif';
  document.querySelectorAll('#audioStateGroup button').forEach(btn=>btn.classList.toggle('active',(btn.dataset.muted==='true')===state.muted));
}


function toggleRadio(){
  toggleMusicPack('osman');
}
function toggleMusicPack(pack){
  if(!MUSIC_PACKS[pack]||!rewardUnlocked(MUSIC_PACKS[pack].feature))return;
  const on=selectedMusicPack()!==pack;
  localStorage.removeItem(RADIO_KEY);
  on?localStorage.setItem(MUSIC_PACK_KEY,pack):localStorage.removeItem(MUSIC_PACK_KEY);
  renderRewards();toast(on?(pack==='osman'?'Osman İşmen Radyosu seçildi':'Karayip Korsanları paketi seçildi'):'Varsayılan müzik seçildi');
}


document.querySelectorAll('#audioStateGroup button').forEach(btn=>btn.addEventListener('click',()=>{const wantMuted=btn.dataset.muted==='true';if(wantMuted!==state.muted)toggleSound();else syncAudioUi();}));


function setActiveLobbyTab(id){document.querySelectorAll('.lobby-nav button').forEach(button=>button.classList.toggle('active',button.id===id));}
function stopMenuMusic(){if(radioPlayer.audio)closeRadioPlayer(false);state.menuMusicActive=false;if(state.menuAudio){clearMusicUnlock(state.menuAudio);state.menuAudio.pause();state.menuAudio.currentTime=0;state.menuAudio=null;}}
function playZenoTrack(filename){
  if(state.menuAudio&&state.menuTrack===filename){state.menuMusicActive=true;if(state.menuAudio.paused&&!state.muted)playMusicAudio(state.menuAudio);return;}
  stopMenuMusic();state.menuMusicActive=true;state.menuTrack=filename;
  const audio=new Audio(`/music/zeno/${encodeURIComponent(filename)}`),skipIntro=filename===ISTANBUL_MUSIC;
  audio.preload='auto';audio.loop=!skipIntro;audio.volume=state.muted?0:.34*musicVolume();
  if(skipIntro){
    const startAt=35;
    try{audio.currentTime=startAt;}catch{}
    audio.addEventListener('loadedmetadata',()=>{if(audio.duration>startAt&&audio.currentTime<startAt-.1)audio.currentTime=startAt;},{once:true});
    audio.onended=()=>{if(state.menuAudio!==audio)return;audio.currentTime=startAt;if(!state.muted)playMusicAudio(audio);};
  }
  state.menuAudio=audio;if(!state.muted)playMusicAudio(audio);
}
const ISTANBUL_MUSIC='uskudara-gideriken.mp3';
const themeMusic=track=>document.body.classList.contains('backdrop-istanbul')?ISTANBUL_MUSIC:track;
const ONLINE_MUSIC='Darbuka_Joyride.mp3';
function playOnlineMusic(){state.onlineMusic=true;playZenoTrack(ONLINE_MUSIC);}
function playZenoHomeMusic(){playZenoTrack(themeMusic('Kazanan Sensin_jenerik.mp3'));}
function playZenoMenuMusic(){playZenoTrack('Kazanan_Sensin.mp3');}
function playLobbyMusic(screen){screen==='rewardsScreen'||screen==='leaderboardScreen'?playZenoMenuMusic():playZenoHomeMusic();}
const HUB_SCREENS=['storyScreen','rewardsScreen','leaderboardScreen','settingsScreen','profileScreen'];
function showHubScreen(id){['setupScreen','selectionScreen','gameScreen','resultScreen',...HUB_SCREENS].forEach(screen=>$(screen).classList.toggle('hidden',screen!==id));window.scrollTo(0,0);}
function closeHubScreen(){['selectionScreen',...HUB_SCREENS].forEach(screen=>$(screen).classList.add('hidden'));state.theme='general';applyTheme();$('setupScreen').classList.remove('hidden');setActiveLobbyTab('navHome');playZenoHomeMusic();window.scrollTo(0,0);}
function openSettingsScreen(){
  const visible=['setupScreen','selectionScreen','rewardsScreen','leaderboardScreen'].find(id=>!$(id).classList.contains('hidden'));
  if(visible)state.settingsReturnScreen=visible;
  else if(!$('profileScreen').classList.contains('hidden'))state.settingsReturnScreen=state.profileReturnScreen||'setupScreen';
  updateSettingsSummary();syncRewardPerks();syncVoiceUi();syncAudioUi();syncSettingsExtras();
  const returnScreen=state.settingsReturnScreen||'setupScreen',musicScreen=$('profileScreen').classList.contains('hidden')?returnScreen:'profileScreen';playLobbyMusic(musicScreen);showHubScreen('settingsScreen');
}
function closeSettingsScreen(){
  const target=state.settingsReturnScreen||'setupScreen';
  if(target==='setupScreen'){closeHubScreen();return;}
  if(target==='selectionScreen'){setActiveLobbyTab('navCategories');showHubScreen('selectionScreen');renderCategoryPicker();return;}
  if(target==='rewardsScreen'){setActiveLobbyTab('navRewards');renderRewards();showHubScreen('rewardsScreen');playLobbyMusic(target);return;}
  if(target==='leaderboardScreen'){setActiveLobbyTab('navLeaderboard');renderLeaderboard();showHubScreen('leaderboardScreen');playLobbyMusic(target);return;}
  closeHubScreen();
}
function openProfileScreen(){
  const visible=['setupScreen','selectionScreen','rewardsScreen','leaderboardScreen'].find(id=>!$(id).classList.contains('hidden'));
  if(visible)state.profileReturnScreen=visible;
  else if(!$('settingsScreen').classList.contains('hidden'))state.profileReturnScreen=state.settingsReturnScreen||'setupScreen';
  applyProfile();playZenoHomeMusic();showHubScreen('profileScreen');
}
function closeProfileScreen(){
  const target=state.profileReturnScreen||'setupScreen';
  if(target==='setupScreen'){closeHubScreen();return;}
  if(target==='selectionScreen'){setActiveLobbyTab('navCategories');showHubScreen(target);renderCategoryPicker();return;}
  if(target==='rewardsScreen'){setActiveLobbyTab('navRewards');renderRewards();showHubScreen(target);playLobbyMusic(target);return;}
  if(target==='leaderboardScreen'){setActiveLobbyTab('navLeaderboard');renderLeaderboard();showHubScreen(target);playLobbyMusic(target);return;}
  closeHubScreen();
}
$('profileBack').addEventListener('click',closeProfileScreen);
$('auroraProfileButton')?.addEventListener('click',openProfileScreen);
$('headerProfileButton')?.addEventListener('click',event=>{event.preventDefault();openProfileScreen();});
document.querySelectorAll('[data-account-page]').forEach(button=>button.addEventListener('click',()=>button.dataset.accountPage==='profile'?openProfileScreen():openSettingsScreen()));
$('homeSettingsButton').addEventListener('click',openSettingsScreen);
document.querySelectorAll('.open-settings-btn').forEach(btn=>btn.addEventListener('click',openSettingsScreen));
$('settingsBack')?.addEventListener('click',closeSettingsScreen);
$('shareGameButton').addEventListener('click',async()=>{
  const shareData={title:'Zeno — Bilgi Yarışması',text:'Zeno ile 29 harfte bilginin sınırlarını zorla. Hadi sen de yarış!',url:`${location.origin}${location.pathname}`};
  if(navigator.share){try{await navigator.share(shareData);return;}catch(error){if(error?.name==='AbortError')return;}}
  try{await navigator.clipboard.writeText(shareData.url);toast('Zeno bağlantısı kopyalandı, arkadaşlarınla paylaş!');}
  catch{window.prompt('Zeno’yu paylaşmak için bağlantıyı kopyala:',shareData.url);}
});
$('homeMuteBtn')?.addEventListener('click',()=>toggleSound());
$('navHome').addEventListener('click',closeHubScreen);
$('navCategories').addEventListener('click',()=>{setActiveLobbyTab('navCategories');openCategoryPicker();});
document.querySelectorAll('.hub-back,.hub-home').forEach(button=>button.addEventListener('click',closeHubScreen));
const formatPoints=value=>Number(value).toLocaleString('tr-TR');
const REWARD_KINDS={theme:'Temalar',opening:'Oyun açılışları',music:'Müzik paketleri',voice:'Ses ve duygu',profile:'Profil'};
let rewardFilter='all';
const REWARD_VIEW_KEY='harfharf-reward-view';
let rewardView=localStorage.getItem(REWARD_VIEW_KEY)==='cards'?'cards':'list';
function syncRewardView(){
  $('rewardsList').classList.toggle('view-list',rewardView==='list');
  $('rewardsList').classList.toggle('view-cards',rewardView==='cards');
  $('rewardViewControls').querySelectorAll('[data-reward-view]').forEach(button=>{
    const active=button.dataset.rewardView===rewardView;
    button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active));
  });
}
$('rewardViewControls').addEventListener('click',event=>{
  const button=event.target.closest('[data-reward-view]');if(!button)return;
  rewardView=button.dataset.rewardView;localStorage.setItem(REWARD_VIEW_KEY,rewardView);syncRewardView();
});
syncRewardView();
function rewardKind(reward){return reward.theme?'theme':reward.feature==='opening'?'opening':reward.voices||reward.narrator||reward.feature==='moods'?'voice':reward.feature==='radio'||reward.feature==='pirates'?'music':'profile';}
function rewardIllustration(reward,kind){
  if(kind==='theme')return `<div class="reward-art reward-art-theme reward-art-${reward.theme}" aria-hidden="true"><i></i><i></i><i></i></div>`;
  if(kind==='opening')return '<div class="reward-art reward-art-opening" aria-hidden="true"><span class="opening-art-bars">▂ ▅ ▇ ▃ ▆</span></div>';
  const paths={music:'<path d="M9 17V5l11-2v12M9 17c0 2-5 3-5 0s5-4 5 0zm11-2c0 2-5 3-5 0s5-4 5 0z"/>',voice:'<rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3m-4 0h8"/>',profile:'<circle cx="12" cy="9" r="6"/><path d="m8 14-2 8 6-3 6 3-2-8m-4-9 1 2 2.5.4-1.8 1.8.4 2.5L12 12.5l-2.1 1.2.4-2.5L8.5 9.4 11 9z"/>'};
  return `<div class="reward-art reward-art-${kind}" aria-hidden="true"><span class="reward-art-orbit"></span><span class="reward-art-emblem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${paths[kind]}</svg></span></div>`;
}
function renderRewards(){
  const total=totalScore(),unlockScore=rewardProgressScore(),next=REWARDS.find(reward=>!rewardAvailable(reward)),previous=next?[...REWARDS].reverse().find(reward=>reward.points<=unlockScore)?.points||0:0;
  $('ownedRewardCount').textContent=String(REWARDS.filter(rewardAvailable).length);
  $('rewardsTotal').textContent=formatPoints(total);
  $('rewardsNextLabel').textContent=next?`Sonraki ödül: ${next.title}`:'Tüm ödüller açıldı';
  $('rewardsNextBar').style.width=`${next?Math.min(100,(unlockScore-previous)/(next.points-previous)*100):100}%`;
  $('rewardsNextHint').textContent=next?`${formatPoints(next.points-unlockScore)} puan kaldı • ${formatPoints(next.points)} genel puanda açılır`:'Tebrikler, bütün ödüllerin kilidini açtın.';
  function rewardCard(reward){const kind=rewardKind(reward),unlocked=rewardAvailable(reward),progress=reward.points===0?100:Math.min(100,Math.max(0,unlockScore/reward.points*100)),inUse=reward.theme&&reward.theme===activeBackdropTheme();
    const pack=reward.feature==='radio'?'osman':reward.feature==='pirates'?'pirates':null;
    const packOn=pack&&selectedMusicPack()===pack;
    const narratorOn=reward.narrator&&selectedNarratorPack()===reward.narrator;
    const voiceOn=reward.voices?.includes(state.voice);
    const openingOn=reward.feature==='opening'&&selectedOpening()==='classic';
    let status;
    if(reward.theme&&unlocked)status='<button class="hub-use'+(inUse?' active':'')+'" data-theme="'+reward.theme+'">'+(inUse?'Kullanılıyor ✓':'Kullan')+'</button>';
    else if(pack&&unlocked)status='<button class="hub-use'+(packOn?' active':'')+'" data-music-pack="'+pack+'">'+(packOn?'Kullanılıyor ✓':'Paketi Kullan')+'</button>';
    else if(reward.narrator&&unlocked)status='<button class="hub-use'+(narratorOn?' active':'')+'" data-narrator-pack="'+reward.narrator+'">'+(narratorOn?'Kullanılıyor ✓':'Paketi Kullan')+'</button>';
    else if(reward.voices&&unlocked)status=`<div class="voice-pair-controls">${reward.voices.map(id=>`<div class="voice-pair-row"><button type="button" class="voice-pair-select${state.voice===id?' active':''}" data-voice-reward="${id}" aria-pressed="${state.voice===id}"><span>${VOICE_LABELS[id]}</span><i>${state.voice===id?'Seçili':'Seç'}</i></button><button type="button" class="voice-pair-preview" data-voice-preview="${id}" aria-label="${VOICE_LABELS[id]} sesini dinle" title="${VOICE_LABELS[id]} sesini dinle"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.8v12.4L18 12 8 5.8Z" fill="currentColor"/></svg></button></div>`).join('')}</div>`;
    else if(reward.feature==='opening'&&unlocked)status='<button class="hub-use'+(openingOn?' active':'')+'" data-opening="classic">Klasik Çark</button><button class="hub-use'+(!openingOn?' active':'')+'" data-opening="stage">Zeno Akış</button>';
    else if(reward.feature==='moods'&&unlocked)status='<button class="hub-use" data-open-moods="1">Duygu seç</button>';
    else status=unlocked&&kind==='profile'?'<small>Profilinde etkin</small>':'';
    const action=status+(reward.voices?'':reward.theme?'<button class="hub-preview" data-preview="'+reward.theme+'">Önizle</button>':pack?'<button class="hub-preview radio-sample-btn" data-music-preview="'+pack+'">▶ Dinle</button>':reward.narrator&&unlocked?'<button class="hub-preview" data-narrator-preview="'+reward.narrator+'">▶ Dinle</button>':'');
    const active=inUse||packOn||narratorOn||voiceOn||openingOn;
    const stateLabel=active?'Kullanımda':unlocked?'Açık':'Kilitli';
    const priceLabel=reward.points===0?'Başlangıç':'Açılma puanı';
    return `<article class="reward-card reward-kind-${kind}${reward.voices?' reward-card-voice-pair':''} ${unlocked?'is-unlocked':'is-locked'}">${rewardIllustration(reward,kind)}<div class="reward-card-body"><div class="reward-card-meta"><span class="reward-state ${active?'is-active':''}">${stateLabel}</span></div><h3>${reward.title}</h3><p>${reward.description}</p><div class="reward-price"><span>${priceLabel}</span><strong>${formatPoints(reward.points)} <small>puan</small></strong></div>${unlocked?'':`<div class="reward-progress" aria-label="${Math.round(progress)} yüzde"><i style="width:${progress}%"></i></div><small class="reward-remaining">${formatPoints(reward.points-total)} puan kaldı</small>`}<div class="reward-actions">${action}</div></div></article>`;
  }
  $('rewardsList').innerHTML=Object.entries(REWARD_KINDS).filter(([kind])=>rewardFilter==='all'||rewardFilter==='owned'||rewardFilter===kind).map(([kind,label])=>{
    const items=REWARDS.filter(reward=>rewardKind(reward)===kind&&(rewardFilter!=='owned'||rewardAvailable(reward)));if(!items.length)return '';
    return `<section class="reward-section reward-kind-${kind}"><div class="reward-section-heading"><h2>${label}</h2><span>${items.filter(rewardAvailable).length} / ${items.length} açık</span></div><div class="reward-card-grid">${items.map(rewardCard).join('')}</div></section>`;
  }).join('')||'<p class="reward-empty">Henüz sahip olduğun ödül yok.</p>';
  $('rewardsList').querySelectorAll('.hub-use[data-theme]').forEach(button=>button.addEventListener('click',()=>toggleBackdrop(button.dataset.theme)));
  $('rewardsList').querySelectorAll('[data-music-pack]').forEach(button=>button.addEventListener('click',()=>toggleMusicPack(button.dataset.musicPack)));
  $('rewardsList').querySelectorAll('[data-narrator-pack]').forEach(button=>button.addEventListener('click',()=>{const pack=button.dataset.narratorPack;setNarratorPack(selectedNarratorPack()===pack?'standard':pack);renderRewards();}));
  $('rewardsList').querySelectorAll('[data-voice-reward]').forEach(button=>button.addEventListener('click',()=>{setVoice(button.dataset.voiceReward);renderRewards();}));
  $('rewardsList').querySelectorAll('[data-voice-preview]').forEach(button=>button.addEventListener('click',()=>{if(state.muted){toast('Önce sesleri açmalısın.');return;}speak('Zeno bilgi yarışmasına hoş geldiniz!',selectedNarratorPack(),selectedMood(),button.dataset.voicePreview);}));
  $('rewardsList').querySelectorAll('[data-narrator-preview]').forEach(button=>button.addEventListener('click',()=>{if(state.muted){toast('Önce sesleri açmalısın.');return;}speak('Zeno bilgi yarışmasına hoş geldiniz!',button.dataset.narratorPreview);}));
  $('rewardsList').querySelectorAll('[data-open-moods]').forEach(button=>button.addEventListener('click',()=>{openSettingsScreen();$('moodSelect').focus();}));
  $('rewardsList').querySelectorAll('[data-opening]').forEach(button=>button.addEventListener('click',()=>setOpening(button.dataset.opening)));
  renderAchievements();applyRewardsTab();
  $('rewardsList').querySelectorAll('.hub-preview[data-preview]').forEach(button=>button.addEventListener('click',()=>startBackdropPreview(button.dataset.preview)));
  $('rewardsList').querySelectorAll('[data-open-settings]').forEach(button=>button.addEventListener('click',openSettingsScreen));
  $('rewardsList').querySelectorAll('[data-music-preview]').forEach(button=>button.addEventListener('click',()=>openRadioPlayer(button.dataset.musicPreview)));
}
$('rewardFilters').addEventListener('click',event=>{
  const button=event.target.closest('[data-reward-filter]');if(!button)return;
  rewardFilter=button.dataset.rewardFilter;
  $('rewardFilters').querySelectorAll('button').forEach(item=>{const active=item===button;item.classList.toggle('active',active);item.setAttribute('aria-pressed',String(active));});
  renderRewards();
});
const RADIO_SAMPLE_SEC=15,RADIO_ARTIST='Osman İşmen Orkestrası',RADIO_OTHER_ARTIST='Yeşilçam Nostalji';
const radioTrackArtist=track=>isOsmanTrack(track)?RADIO_ARTIST:track.startsWith(MUSIC_PACKS.pirates.folder+'/')?'Karayip Korsanları Film Müziği':RADIO_OTHER_ARTIST;
const RADIO_ICONS={play:'<svg viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>',pause:'<svg viewBox="0 0 24 24"><rect x="6.5" y="5" width="4" height="14" rx="1.2" fill="currentColor"/><rect x="13.5" y="5" width="4" height="14" rx="1.2" fill="currentColor"/></svg>'};
const radioTrackTitle=track=>track.split('/').at(-1).replace(/\.mp3$/i,'').replace(/^Osman İşmen Orkestrası\s*-\s*/i,'').replace(/\s{2,}/g,' ').trim();
const formatClock=seconds=>`${Math.floor(Math.max(0,seconds)/60)}:${String(Math.floor(Math.max(0,seconds)%60)).padStart(2,'0')}`;
let musicPreviewRequest=0;
async function openRadioPlayer(pack='osman'){
  if(!MUSIC_PACKS[pack])return;
  const request=++musicPreviewRequest;
  radioPlayer.pack=pack;
  radioPlayer.full=rewardUnlocked(MUSIC_PACKS[pack].feature);
  $('radioPlayerTitle').textContent=pack==='osman'?'Osman İşmen Radyosu':'Karayip Korsanları';
  $('radioPlayerInfo').textContent='Parçalar yükleniyor…';
  $('radioTimeTotal').textContent='0:00';
  radioPlayer.tracks=[];radioPlayer.index=-1;
  $('radioPlayer').classList.remove('hidden');$('radioPlayer').setAttribute('aria-hidden','false');
  const tracks=[...await loadMusicPackTracks(pack)].sort((a,b)=>a.localeCompare(b,'tr'));
  if(request!==musicPreviewRequest||$('radioPlayer').classList.contains('hidden'))return;
  radioPlayer.tracks=tracks;
  $('radioPlayerInfo').textContent=tracks.length?(pack==='osman'?RADIO_ARTIST:'Karayip Korsanları Film Müziği')+' • '+tracks.length+' parça':'Parçalar yüklenemedi';
  $('radioPlayerFoot').textContent=!tracks.length?'Müzik klasörlerini kontrol edip sunucuyu yeniden başlat.':radioPlayer.full?'Tam parçaları dinleyebilir ve paketi ödüllerden seçebilirsin.':`Her parçadan ${RADIO_SAMPLE_SEC} saniyelik önizleme • Paket ${formatPoints(pack==='osman'?1000:2000)} puanda açılır`;
  renderRadioTracks();
  if(!tracks.length){$('radioNowTitle').textContent='Parça bulunamadı';return;}
  if(radioPlayer.index<0)playRadioPreview(0);else syncRadioPlayer();
}
function closeRadioPlayer(resumeMenu=true){
  musicPreviewRequest++;
  stopRadioPreview(resumeMenu);radioPlayer.index=-1;
  $('radioPlayer').classList.add('hidden');$('radioPlayer').setAttribute('aria-hidden','true');
}
function renderRadioTracks(){
  $('radioTrackList').innerHTML=radioPlayer.tracks.map((track,index)=>`<li><button type="button" class="radio-track" data-index="${index}"><span class="radio-track-num"><b>${index+1}</b><span class="radio-eq" aria-hidden="true"><i></i><i></i><i></i></span></span><span class="radio-track-copy"><strong>${radioTrackTitle(track)}</strong><small>${radioTrackArtist(track)}</small></span><span class="radio-track-time" data-duration="${index}">–:––</span></button></li>`).join('');
  $('radioTrackList').querySelectorAll('.radio-track').forEach(button=>button.addEventListener('click',()=>{const index=Number(button.dataset.index);index===radioPlayer.index&&radioPlayer.audio?toggleRadioPlay():playRadioPreview(index);}));
  radioPlayer.tracks.forEach((track,index)=>{
    const cell=$('radioTrackList').querySelector(`[data-duration="${index}"]`),known=radioPlayer.durations[track];
    if(known){cell.textContent=formatClock(known);return;}
    const probe=new Audio();probe.preload='metadata';
    probe.onloadedmetadata=()=>{radioPlayer.durations[track]=probe.duration;cell.textContent=formatClock(probe.duration);probe.removeAttribute('src');probe.load();};
    probe.src=`/music/${track.split('/').map(encodeURIComponent).join('/')}`;
  });
  syncRadioPlayer();
}
function syncRadioPlayer(){
  const {index,tracks,audio}=radioPlayer,playing=Boolean(audio&&!audio.paused);
  $('radioNowTitle').textContent=index>=0&&tracks[index]?radioTrackTitle(tracks[index]):'Bir parça seç';$('radioNowArtist').textContent=index>=0&&tracks[index]?radioTrackArtist(tracks[index]):radioPlayer.pack==='pirates'?'Karayip Korsanları Film Müziği':RADIO_ARTIST;
  $('radioPlay').innerHTML=playing?RADIO_ICONS.pause:RADIO_ICONS.play;$('radioPlay').setAttribute('aria-label',playing?'Duraklat':'Oynat');
  $('radioPlayer').classList.toggle('playing',playing);
  $('radioTrackList').querySelectorAll('.radio-track').forEach(button=>{const active=Number(button.dataset.index)===index;button.classList.toggle('active',active);button.classList.toggle('playing',active&&playing);});
}
function updateRadioProgress(){
  const {audio}=radioPlayer;if(!audio)return;
  const limit=radioPlayer.full&&Number.isFinite(audio.duration)?audio.duration:RADIO_SAMPLE_SEC;
  const elapsed=Math.min(limit,Math.max(0,audio.currentTime-radioPlayer.start));
  $('radioBarFill').style.width=`${limit?elapsed/limit*100:0}%`;$('radioTimeNow').textContent=formatClock(elapsed);$('radioTimeTotal').textContent=formatClock(limit);
  if(!radioPlayer.full&&radioPlayer.ready&&elapsed>=RADIO_SAMPLE_SEC){radioPlayer.index<radioPlayer.tracks.length-1?playRadioPreview(radioPlayer.index+1):stopRadioPreview(false,true);return;}
  if(!audio.paused)radioPlayer.raf=requestAnimationFrame(updateRadioProgress);
}
function playRadioPreview(index){
  const {tracks}=radioPlayer;if(!tracks.length)return;
  if(state.muted){toast('Önce oyun seslerini açmalısın.');return;}
  stopRadioPreview(false);index=(index+tracks.length)%tracks.length;radioPlayer.index=index;state.menuAudio?.pause();
  const audio=new Audio(`/music/${tracks[index].split('/').map(encodeURIComponent).join('/')}`);audio.preload='auto';audio.volume=state.muted?0:.55*musicVolume();
  Object.assign(radioPlayer,{audio,start:0,ready:false});
  audio.addEventListener('loadedmetadata',()=>{
    if(!radioPlayer.full&&audio.duration>RADIO_SAMPLE_SEC*3)audio.currentTime=Math.min(45,audio.duration*.3);
    radioPlayer.start=audio.currentTime;
    $('radioTimeTotal').textContent=formatClock(radioPlayer.full?audio.duration:RADIO_SAMPLE_SEC);
  },{once:true});
  audio.addEventListener('playing',()=>{if(radioPlayer.audio!==audio)return;radioPlayer.ready=true;cancelAnimationFrame(radioPlayer.raf);updateRadioProgress();syncRadioPlayer();});
  audio.addEventListener('pause',()=>{if(radioPlayer.audio===audio)syncRadioPlayer();});
  audio.onended=()=>{if(radioPlayer.audio===audio)index<tracks.length-1?playRadioPreview(index+1):stopRadioPreview(false,true);};
  $('radioBarFill').style.width='0%';$('radioTimeNow').textContent='0:00';syncRadioPlayer();
  audio.play().catch(()=>{if(radioPlayer.audio!==audio)return;stopRadioPreview(false);toast('Parça çalınamadı.');});
}
function toggleRadioPlay(){
  const {audio}=radioPlayer;
  if(!audio){playRadioPreview(Math.max(0,radioPlayer.index));return;}
  if(audio.paused){if(state.muted){toast('Önce oyun seslerini açmalısın.');return;}audio.play().catch(()=>{});}else audio.pause();
}
function stopRadioPreview(resumeMenu=true,keepTrack=false){
  const {audio}=radioPlayer;cancelAnimationFrame(radioPlayer.raf);
  if(audio){radioPlayer.audio=null;const from=audio.volume;let step=0;const fade=setInterval(()=>{step++;audio.volume=Math.max(0,from*(1-step/8));if(step>=8){clearInterval(fade);audio.pause();}},40);}
  if(keepTrack){$('radioBarFill').style.width='100%';}
  if(resumeMenu&&state.menuMusicActive&&!state.muted)state.menuAudio?.play().catch(()=>{});
  syncRadioPlayer();
}
function seekRadioPreview(event){
  const {audio}=radioPlayer;if(!audio||!radioPlayer.ready)return;
  const rect=$('radioBar').getBoundingClientRect(),ratio=Math.min(.98,Math.max(0,(event.clientX-rect.left)/rect.width));
  const limit=radioPlayer.full&&Number.isFinite(audio.duration)?audio.duration:RADIO_SAMPLE_SEC;
  audio.currentTime=radioPlayer.start+ratio*limit;updateRadioProgress();
}
$('radioPlay').addEventListener('click',toggleRadioPlay);
$('radioPrev').addEventListener('click',()=>playRadioPreview(radioPlayer.index-1));
$('radioNext').addEventListener('click',()=>playRadioPreview(radioPlayer.index+1));
$('radioBar').addEventListener('click',seekRadioPreview);
$('radioPlayerClose').addEventListener('click',()=>closeRadioPlayer());
$('radioPlayer').addEventListener('click',event=>{if(event.target===$('radioPlayer'))closeRadioPlayer();});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!$('radioPlayer').classList.contains('hidden'))closeRadioPlayer();});
function startBackdropPreview(theme){
  const reward=REWARDS.find(item=>item.theme===theme);if(!reward)return;
  setBackdropAppearance(theme);$('previewTitle').textContent=reward.title;$('previewBar').classList.remove('hidden');openStory();
}
function endBackdropPreview(){$('previewBar').classList.add('hidden');applyBackdrop();setActiveLobbyTab('navRewards');showHubScreen('rewardsScreen');renderRewards();}
$('previewHome').addEventListener('click',()=>{closeStorySheet();closeHubScreen();});
$('previewStory').addEventListener('click',openStory);
$('previewClose').addEventListener('click',endBackdropPreview);
function renderLeaderboard(){
  const history=readHistory(),best=[...history].sort((a,b)=>b.score-a.score||String(b.date).localeCompare(String(a.date))).slice(0,10);
  const games=history.length,bestScore=games?Math.max(...history.map(entry=>entry.score)):0,correct=history.reduce((sum,entry)=>sum+(entry.correct||0),0),average=games?Math.round(history.reduce((sum,entry)=>sum+entry.score,0)/games):0;
  const statTones=['tone-cyan','tone-gold','tone-emerald','tone-violet','tone-rose'];
  $('leaderboardStats').innerHTML=[['Yarışma',games],['En yüksek skor',bestScore],['Toplam doğru',correct],['Ortalama skor',average],['Genel puan',totalScore()]].map(([label,value],i)=>`<div class="zeno-stat-tile ${statTones[i]}"><strong>${formatPoints(value)}</strong><span>${label}</span></div>`).join('');
  if(!best.length){$('leaderboardList').innerHTML='<div class="hub-empty zeno-empty-card"><span class="zeno-empty-icon">🏆</span><strong>Henüz tamamlanmış bölüm yok</strong><small>Harf Yolu\'nda ilk bölümü bitirdiğinde en yüksek skorların burada parlayacak.</small><button class="quick-play-button zeno-gold-cta hub-play" type="button"><span class="quick-play-icon">▶</span><span class="quick-play-copy"><strong>Harf Yolu\'na Başla</strong><small>29 harfle ilk rekorunu kır</small></span><b>OYNA →</b></button></div>';$('leaderboardList').querySelector('.hub-play').addEventListener('click',openStory);return;}
  $('leaderboardList').innerHTML=best.map((entry,index)=>{const date=new Date(entry.date),details=[entry.difficulty&&DIFFICULTIES[entry.difficulty]?.label,Number.isNaN(date.getTime())?'':date.toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric'}),entry.wrong!==undefined?`${entry.correct} D • ${entry.wrong} Y • ${entry.passed} P`:`${entry.correct||0} doğru`].filter(Boolean).join('  •  ');
    const rankTone=['tone-gold','tone-cyan','tone-rose'][index]||'tone-sapphire';
    return `<article class="hub-item zeno-squircle-card ${rankTone} rank-${index+1}"><span class="hub-rank">${['🥇','🥈','🥉'][index]||index+1}</span><div class="hub-item-copy"><strong>${escapeHtml(entry.category||'Yarışma')}</strong><small>${escapeHtml(details)}</small></div><div class="hub-item-side"><b>${formatPoints(entry.score)}</b><small>PUAN</small></div></article>`;}).join('');
}
const STORY_ROMAN=['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'];
const STORY_ART={
  general:'<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="24" stroke-dasharray="3 3"/><circle cx="32" cy="32" r="17"/><ellipse cx="32" cy="32" rx="9" ry="17"/><path d="M15 32h34M32 4v8M32 52v8M4 32h8M52 32h8"/><polygon points="32,16 35.5,28.5 48,32 35.5,35.5 32,48 28.5,35.5 16,32 28.5,28.5" fill="currentColor" fill-opacity=".2"/></svg>',
  'film-local-nostalgia':'<svg viewBox="0 0 64 64"><circle cx="28" cy="30" r="20"/><circle cx="28" cy="30" r="5" fill="currentColor" fill-opacity=".25"/><circle cx="28" cy="18" r="3.2"/><circle cx="39" cy="26" r="3.2"/><circle cx="35" cy="39" r="3.2"/><circle cx="21" cy="39" r="3.2"/><circle cx="17" cy="26" r="3.2"/><path d="M43 43c6 1 9 6 15 4M45 49c5 1 8 5 13 4"/></svg>',
  'series-local-nostalgia':'<svg viewBox="0 0 64 64"><path d="M22 10l10 11 10-11"/><rect x="11" y="21" width="42" height="31" rx="6"/><rect x="16" y="26" width="26" height="21" rx="3" fill="currentColor" fill-opacity=".14"/><circle cx="47.5" cy="31" r="2"/><circle cx="47.5" cy="39" r="2"/><path d="M20 52l-3 5M44 52l3 5"/></svg>',
  'series-local-current':'<svg viewBox="0 0 64 64"><path d="M14 48V18M50 48V18M8 44h48"/><path d="M8 22c8 12 16 12 24 0 8 12 16 12 24 0"/><path d="M20 29v15M32 22v22M44 29v15"/><path d="M12 52c6-2 12 2 18 0s12-2 22 0"/></svg>',
  'film-foreign-nostalgia':'<svg viewBox="0 0 64 64"><path d="M12 54L30 12l8 4-14 38M52 54L34 12l-8 4 14 38" fill="currentColor" fill-opacity=".12"/><path d="M8 54h48"/><polygon points="32,16 34.6,23.5 42.5,23.5 36.2,28.2 38.5,35.8 32,31.2 25.5,35.8 27.8,28.2 21.5,23.5 29.4,23.5" fill="currentColor" fill-opacity=".28"/></svg>',
  'film-foreign-current':'<svg viewBox="0 0 64 64"><rect x="11" y="25" width="42" height="27" rx="4" fill="currentColor" fill-opacity=".12"/><path d="M11 25l40-10 2 8-40 10z"/><path d="M19 23l5-9M31 20l5-9M43 17l5-9M18 36h28M18 43h18"/></svg>',
  'series-foreign-nostalgia':'<svg viewBox="0 0 64 64"><rect x="8" y="17" width="48" height="30" rx="4"/><path d="M14 17l4 7h28l4-7"/><circle cx="23" cy="34" r="6" fill="currentColor" fill-opacity=".16"/><circle cx="41" cy="34" r="6" fill="currentColor" fill-opacity=".16"/><path d="M29 34h6"/></svg>',
  'series-foreign-current':'<svg viewBox="0 0 64 64"><circle cx="32" cy="34" r="16"/><ellipse cx="32" cy="34" rx="26" ry="9" transform="rotate(-22 32 34)"/><path d="M16 34h32M32 18c5 5 5 27 0 32M32 18c-5 5-5 27 0 32"/><path d="M25 12l3 4 4-5 4 5 3-4-2 6H27z" fill="currentColor" fill-opacity=".28"/></svg>',
  'knowledge-history':'<svg viewBox="0 0 64 64"><path d="M8 20L32 8l24 12z" fill="currentColor" fill-opacity=".18"/><path d="M8 20h48M12 52h40M8 56h48"/><path d="M16 24v24M26 24v24M38 24v24M48 24v24"/></svg>',
  'knowledge-geography':'<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="21"/><path d="M11 32h42M32 11c-9 8-9 34 0 42M32 11c9 8 9 34 0 42"/><path d="M18 20c5 2 7 6 12 5s5-6 9-5M20 44c4-3 8-2 12-1s7-3 11-1" fill="currentColor" fill-opacity=".18"/><path d="M32 4v6" /></svg>',
  'knowledge-science':'<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="4.5" fill="currentColor" fill-opacity=".4"/><ellipse cx="32" cy="32" rx="24" ry="9"/><ellipse cx="32" cy="32" rx="24" ry="9" transform="rotate(60 32 32)"/><ellipse cx="32" cy="32" rx="24" ry="9" transform="rotate(120 32 32)"/></svg>',
  'sport-arena':'<svg viewBox="0 0 64 64"><path d="M20 10h24v12c0 9-5 15-12 15s-12-6-12-15z" fill="currentColor" fill-opacity=".16"/><path d="M20 14h-8c0 9 4 13 9 14M44 14h8c0 9-4 13-9 14"/><path d="M32 37v10M22 54h20M26 47h12v7H26z"/></svg>',
  soon:'<svg viewBox="0 0 64 64"><path d="M16 36v-4a16 16 0 0 1 32 0v4"/><rect x="12" y="34" width="8" height="14" rx="4"/><rect x="44" y="34" width="8" height="14" rx="4"/><circle cx="32" cy="36" r="6" fill="currentColor" fill-opacity=".2"/></svg>',
};
const ICON_LOCK='<svg class="story-lock-svg" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
const starSvg=count=>`<span class="story-stars-row" aria-hidden="true">${[0,1,2].map(i=>`<svg class="${i<count?'lit':''}" viewBox="0 0 20 20"><polygon points="10,1.8 12.6,7.1 18.4,7.9 14.2,12 15.2,17.8 10,15 4.8,17.8 5.8,12 1.6,7.9 7.4,7.1"/></svg>`).join('')}</span>`;
const STORY_THEMES={
  zeno:{
    id:'zeno',
    curves:[[-.34,-.92,-.46],[.34,.92,.46]],
    palette:['#26ebb4','#ffc247','#ff5e9c','#35d8ff','#9d6eff','#ff8457','#23e3c6','#e56aff'],
    base:['#14378c','#1a3f9c','#243599','#17459e','#283396','#213c9c','#134796','#233391'],
    rim:['#4debd0','#ffd070','#ff85b8','#7ddfff','#b694ff','#ffb08a','#6ef5de','#eb9cff'],
    lit:['#8affef','#35ebd2','#18c7b8','#6efaea'],
    skyTiles:[['#8a96cf','#4b578f','#28315c','#1a2145'],['#9860a3','#552f66','#311640','#241030'],['#ba8466','#6e4332','#3d2117','#2d170f'],['#9ba4bf','#596485','#303852','#1e2438'],['#cfa065','#7a4e28','#472b12','#331d0a'],['#6a88c2','#364d82','#1c2c52','#142040']],
    spotlight:'#6fe3ff',
  },
  istanbul:{
    id:'istanbul',
    curves:[[-.34,-.92,-.46],[.34,.92,.46]],
    palette:['#26ebb4','#ffc247','#ff5e9c','#35d8ff','#9d6eff','#ff8457','#23e3c6','#e56aff'],
    base:['#14378c','#1a3f9c','#243599','#17459e','#283396','#213c9c','#134796','#233391'],
    rim:['#4debd0','#ffd070','#ff85b8','#7ddfff','#b694ff','#ffb08a','#6ef5de','#eb9cff'],
    lit:['#fff3cf','#e7b664','#c98341'],
    skyTiles:null,
    spotlight:null,
  },
};
if(window.ZENO_AURORA) STORY_THEMES[window.ZENO_AURORA.id]=window.ZENO_AURORA.story;
const storyTheme=()=>STORY_THEMES[activeBackdropTheme()]||STORY_THEMES.zeno;
function renderStory(){
  const progress=readStory(),current=currentChapterIndex(progress),activeChapter=STORY_CHAPTERS[current],cleared=STORY_CHAPTERS.filter(chapter=>chapterCleared(progress,chapter)).length,stars=STORY_CHAPTERS.reduce((sum,chapter)=>sum+chapterStars(progress,chapter),0);
  $('storyClearedStat').textContent=`${cleared}/${STORY_CHAPTERS.length}`;
  $('storyStarsStat').textContent=`★ ${stars}/${STORY_CHAPTERS.length*3}`;
  if($('storyHudSub'))$('storyHudSub').textContent=cleared===STORY_CHAPTERS.length?'TÜM YOL TAMAMLANDI':`${STORY_WORLDS[activeChapter.stage.path[0]].kicker} • BÖLÜM ${activeChapter.number}`;
  if($('storyHudProgress'))$('storyHudProgress').style.width=`${Math.max(4,cleared/STORY_CHAPTERS.length*100)}%`;
  const theme=storyTheme(),{curves:stageCurves,palette:stagePalette,base:stageBase,rim:stageRim}=theme;
  $('storyPath').dataset.theme=theme.id;
  const skySvg='<svg class="story-sky" aria-hidden="true"></svg>';
  const stops=colors=>colors.map((c,i)=>`<stop offset="${colors.length>1?Math.round(i/(colors.length-1)*100):0}%" stop-color="${c}"/>`).join('');
  const roadSvg=`<svg class="story-road" aria-hidden="true"><defs><linearGradient id="storyRoadCurbGrad" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="3000">${stops(stageRim)}</linearGradient><linearGradient id="storyRoadAuraGrad" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="3000">${stops(stagePalette)}</linearGradient><linearGradient id="storyRoadBaseGrad" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="3000">${stops(stageBase)}</linearGradient><linearGradient id="storyRoadLit" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="3000">${stops(theme.lit)}</linearGradient></defs><path class="story-road-aura" data-road="full"/><path class="story-road-shadow" data-road="full"/><path class="story-road-curb" data-road="full"/><path class="story-road-base" data-road="full"/><path class="story-road-dash" data-road="full"/><path class="story-road-lit-glow" data-road="lit"/><path class="story-road-lit" data-road="lit"/></svg>`;
  const worldIcons={general:'<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="11"/><ellipse cx="16" cy="16" rx="5.5" ry="11"/><path d="M5 16h22M16 2v3M16 27v3"/><polygon points="16,8 18,14 24,16 18,18 16,24 14,18 8,16 14,14" fill="currentColor" fill-opacity=".35"/></svg>',media:'<svg viewBox="0 0 32 32"><rect x="4" y="9" width="24" height="17" rx="3.5"/><path d="M4 14h24M10 9l3 5M19 9l3 5"/><polygon points="14,17.5 14,23.5 20,20.5" fill="currentColor"/></svg>',knowledge:'<svg viewBox="0 0 32 32"><path d="M4 11L16 5l12 6z" fill="currentColor" fill-opacity=".3"/><path d="M4 11h24M6 26h20M4 29h24M8 14v10M13 14v10M19 14v10M24 14v10"/></svg>',sport:'<svg viewBox="0 0 32 32"><path d="M10 5h12v6c0 5-3 8-6 8s-6-3-6-8z" fill="currentColor" fill-opacity=".3"/><path d="M10 7H6c0 5 2 7 5 7.5M22 7h4c0 5-2 7-5 7.5M16 19v5M11 28h10M13 24h6v4h-6z"/></svg>'};
  $('storyPath').innerHTML=skySvg+roadSvg+STORY_STAGES.map((stage,stageIndex)=>{
    const chapters=STORY_CHAPTERS.filter(chapter=>chapter.stageIndex===stageIndex),stageStars=chapters.reduce((sum,chapter)=>sum+chapterStars(progress,chapter),0),stageLocked=!chapterUnlocked(progress,STORY_CHAPTERS.indexOf(chapters[0])),xs=stageCurves[stageIndex%2],side=stageIndex%2===0?'right':'left',maxStars=chapters.length*3,accent=stagePalette[stageIndex%stagePalette.length];
    const landmark=`<aside class="story-landmark ${side}${stageLocked?' locked':''}"><div class="story-landmark-orb"><div class="story-landmark-art">${STORY_ART[stage.id]||STORY_ART.general}</div><b>${STORY_ROMAN[stageIndex]}</b></div><div class="story-landmark-body"><span class="story-landmark-pill">ETAP ${STORY_ROMAN[stageIndex]} <i>•</i> ★ ${stageStars}/${maxStars}</span><strong>${stage.title}</strong><em>${stage.description}</em></div></aside>`;
    const nodes=chapters.map((chapter,levelIndex)=>{const index=STORY_CHAPTERS.indexOf(chapter),unlocked=chapterUnlocked(progress,index),done=chapterCleared(progress,chapter),isCurrent=index===current&&!done,status=done?'done':isCurrent?'current':unlocked?'open':'locked';
      return `<button class="story-node ${status}" style="--x:${xs[levelIndex]}" data-chapter="${chapter.id}" aria-label="Bölüm ${chapter.number}, ${chapter.stage.title}, ${chapter.label}${unlocked?'':', kilitli'}"><span class="story-node-ring"><span class="story-node-circle"><b>${chapter.number}</b></span>${unlocked?'':`<span class="story-node-lock" aria-hidden="true">${ICON_LOCK}</span>`}</span><span class="story-node-caption diff-${chapter.difficulty}"><i></i><strong>${chapter.label}</strong>${starSvg(chapterStars(progress,chapter))}</span>${isCurrent?'<i class="story-here">OYNA</i>':''}</button>`;}).join('');
    const worldId=stage.path[0],world=STORY_WORLDS[worldId],firstOfWorld=world&&(stageIndex===0||STORY_STAGES[stageIndex-1].path[0]!==worldId);
    let banner='';
    if(firstOfWorld){const worldChapters=STORY_CHAPTERS.filter(chapter=>chapter.stage.path[0]===worldId),worldStars=worldChapters.reduce((sum,chapter)=>sum+chapterStars(progress,chapter),0),worldStages=STORY_STAGES.filter(item=>item.path[0]===worldId).length;
      banner=`<header class="story-world world-${worldId}${stageLocked?' locked':''}" data-world-index="${stageIndex}"><div class="story-world-crest">${worldIcons[worldId]||worldIcons.general}</div><div class="story-world-copy"><span class="story-world-kicker">${world.kicker} <i>•</i> ${worldStages} Etap <i>•</i> ${worldChapters.length} Bölüm</span><h2>${world.title}</h2><p>${world.description}</p></div><strong class="story-world-star">★ ${worldStars}/${worldChapters.length*3}</strong></header>`;}
    return `${banner}<section class="story-stage${stageLocked?' locked':''}" style="--stage:${accent}">${landmark}<div class="story-nodes">${nodes}</div></section>`;
  }).join('')+`<footer class="story-finale"><div class="story-finale-emblem">${STORY_ART.soon}</div><div class="story-finale-copy"><span class="story-finale-kicker">DÜNYA V • YAKINDA</span><strong>Müzik Dünyası</strong><small>Yeni etaplar yakında açılıyor</small></div><div class="story-finale-tags"><span>🎵 Müzik</span><span>🎧 Yerli &amp; Yabancı</span></div></footer>`;
  $('storyPath').querySelectorAll('.story-node').forEach(node=>node.addEventListener('click',()=>openStorySheet(node.dataset.chapter)));
  drawStoryRoad();
}
function drawStoryRoad(){
  const pathEl=$('storyPath'),svg=pathEl?.querySelector('.story-road'),sky=pathEl?.querySelector('.story-sky');
  if(!pathEl||!svg||!pathEl.clientWidth)return;
  const width=pathEl.clientWidth,height=pathEl.scrollHeight;
  svg.setAttribute('viewBox',`0 0 ${width} ${height}`);
  svg.querySelectorAll('linearGradient').forEach(grad=>grad.setAttribute('y2',String(height)));
  const offsetOf=(el,stop)=>{let x=0,y=0;while(el&&el!==stop){x+=el.offsetLeft;y+=el.offsetTop;el=el.offsetParent;}return{x,y};};
  const nodes=[...pathEl.querySelectorAll('.story-node')];if(!nodes.length)return;
  const nodePts=nodes.map(node=>{
    const circle=node.querySelector('.story-node-circle'),pos=offsetOf(circle,pathEl),tx=new DOMMatrixReadOnly(getComputedStyle(node).transform).m41;
    return{x:pos.x+circle.offsetWidth/2+tx,y:pos.y+circle.offsetHeight/2,lit:node.classList.contains('done')||node.classList.contains('current')};
  });
  const worlds=[...pathEl.querySelectorAll('.story-world')];
  const firstWorld=worlds[0],worldPos=firstWorld?offsetOf(firstWorld,pathEl):null;
  const finale=pathEl.querySelector('.story-finale'),finalePos=finale?offsetOf(finale,pathEl):null;
  const start={x:width/2,y:worldPos?worldPos.y+firstWorld.offsetHeight-4:Math.max(14,nodePts[0].y-68),lit:true};
  const end={x:width/2,y:finalePos?finalePos.y+10:height-40,lit:false};
  const midGates=worlds.slice(1).map(w=>{const p=offsetOf(w,pathEl),unlocked=!w.classList.contains('locked');return[{x:width/2,y:p.y+8,lit:unlocked},{x:width/2,y:p.y+w.offsetHeight-8,lit:unlocked}];}).flat();
  const points=[...nodePts,...midGates].sort((a,b)=>a.y-b.y);
  const all=[start,...points,end],t=.22;
  let full=`M ${start.x.toFixed(1)} ${start.y.toFixed(1)}`,lit=full;
  for(let i=0;i<all.length-1;i++){
    const p0=all[Math.max(0,i-1)],p1=all[i],p2=all[i+1],p3=all[Math.min(all.length-1,i+2)];
    const seg=` C ${(p1.x+(p2.x-p0.x)*t).toFixed(1)} ${(p1.y+(p2.y-p0.y)*t).toFixed(1)}, ${(p2.x-(p3.x-p1.x)*t).toFixed(1)} ${(p2.y-(p3.y-p1.y)*t).toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
    full+=seg;if(p2.lit)lit+=seg;
  }
  svg.querySelectorAll('[data-road="full"]').forEach(el=>el.setAttribute('d',full));
  svg.querySelectorAll('[data-road="lit"]').forEach(el=>el.setAttribute('d',lit));
  const theme=STORY_THEMES[pathEl.dataset.theme]||storyTheme();
  if(sky&&!theme.skyTiles)sky.innerHTML='';
  if(sky&&theme.skyTiles){
    sky.setAttribute('viewBox',`0 0 ${width} ${height}`);
    const tileThemes=theme.skyTiles;
    const compact=width<560,outerSpan=Math.max(width*.44,((window.innerWidth||width)/2)-36),innerSpan=compact?width*.42:width*.39;
    const step=(height-200)/ALPHABET.length;
    let tiles='';
    ALPHABET.forEach((letter,idx)=>{
      const [topCol,midCol,depthCol,inkCol]=tileThemes[idx%tileThemes.length];
      const side=idx%2===0?-1:1,jitter=((idx*17)%9)/9;
      const lx=width/2+side*(innerSpan+(outerSpan-innerSpan)*jitter),ly=96+idx*step;
      const rot=(side===-1?-18:16)+((idx*13)%15)-7,sc=compact?.68:(.82+((idx*7)%4)*.06);
      tiles+=`<g transform="translate(${lx.toFixed(0)},${ly.toFixed(0)}) rotate(${rot}) scale(${sc.toFixed(2)})" opacity="${compact?.44:.68}"><rect x="-22" y="-17" width="44" height="44" rx="10" fill="${depthCol}"/><rect x="-22" y="-22" width="44" height="42" rx="10" fill="${midCol}" stroke="${topCol}" stroke-width="1.4"/><path d="M-14 -19 H14" stroke="#ffffff" stroke-opacity=".35" stroke-width="1.6" stroke-linecap="round"/><text y="6" text-anchor="middle" fill="${inkCol}" font-family="Manrope,sans-serif" font-weight="800" font-size="22">${letter}</text></g>`;
    });
    const stages=[...pathEl.querySelectorAll('.story-stage')].map((stage,idx)=>{
      const pos=offsetOf(stage,pathEl),cy=pos.y+stage.offsetHeight/2,fromRight=idx%2===0,bx=fromRight?width+120:-120;
      return `<polygon points="${bx},${(cy-180).toFixed(0)} ${bx},${(cy-90).toFixed(0)} ${(width/2).toFixed(0)},${(cy+60).toFixed(0)} ${(width/2).toFixed(0)},${(cy-20).toFixed(0)}" fill="${theme.spotlight}" fill-opacity=".035"/>`;
    }).join('');
    sky.innerHTML=stages+tiles;
  }
}
let storyRoadFrame=0,storyRoadSize='';
if(typeof ResizeObserver!=='undefined')new ResizeObserver(entries=>{const rect=entries[0].contentRect,size=`${Math.round(rect.width)}x${Math.round(rect.height)}`;if(size===storyRoadSize)return;storyRoadSize=size;cancelAnimationFrame(storyRoadFrame);storyRoadFrame=requestAnimationFrame(drawStoryRoad);}).observe($('storyPath'));
window.addEventListener('resize',drawStoryRoad);
function openStory(){endStoryRun();state.theme='general';applyTheme();playZenoMenuMusic();setActiveLobbyTab('navHome');showHubScreen('storyScreen');renderStory();if(currentChapterIndex(readStory())>1)requestAnimationFrame(()=>document.querySelector('.story-node.current')?.scrollIntoView({block:'center',behavior:'smooth'}));}
function openStorySheet(chapterId){
  const progress=readStory(),index=STORY_CHAPTERS.findIndex(chapter=>chapter.id===chapterId),chapter=STORY_CHAPTERS[index],unlocked=chapterUnlocked(progress,index),goals=chapterGoals(progress,chapter),best=progress[chapter.id]?.best;
  $('storySheetCard').innerHTML=`<button class="story-sheet-close" data-sheet="close" aria-label="Kapat">✕</button><div class="story-sheet-emblem">${STORY_ART[chapter.stage.id]||STORY_ART.general}</div><small>ETAP ${STORY_ROMAN[chapter.stageIndex]} · ${chapter.stage.title.toLocaleUpperCase('tr-TR')}</small><h2 id="storySheetTitle">Bölüm ${chapter.number}</h2><div class="story-sheet-meta"><span>${chapter.label}</span><span>29 Harf</span>${starSvg(chapterStars(progress,chapter))}</div><h3>BÖLÜM HEDEFLERİ</h3><ul class="story-goals">${chapter.goals.map((goal,goalIndex)=>`<li class="${goals[goalIndex]?'done':''}"><span>${goals[goalIndex]?'✓':goalIndex+1}</span><p>${goal.text}${goalIndex===0?' <em>Geçiş şartı</em>':''}</p></li>`).join('')}</ul><p class="story-sheet-note">Her hedef bir yıldız ve ilk açılışta +${STORY_STAR_BONUS} genel puan ve 1 joker kazandırır.${best!==undefined?` En yüksek skor: <b>${formatPoints(best)}</b>`:''}</p><button class="story-launch" data-sheet="start" ${unlocked?'':'disabled'}><strong>${unlocked?(chapterCleared(progress,chapter)?'Bölümü Tekrar Oyna':'Yarışmaya Başla'):'Önceki Bölümü Tamamla'}</strong><span>${unlocked?'→':''}</span></button>`;
  $('storySheetCard').querySelector('[data-sheet="close"]').addEventListener('click',closeStorySheet);
  $('storySheetCard').querySelector('[data-sheet="start"]').addEventListener('click',()=>{closeStorySheet();startStoryChapter(chapter.id);});
  $('storySheet').classList.remove('hidden');
}
function closeStorySheet(){$('storySheet').classList.add('hidden');if(state.onlineMusic){state.onlineMusic=false;$('setupScreen').classList.contains('hidden')?playZenoMenuMusic():playZenoHomeMusic();}}
$('storySheet').addEventListener('click',event=>{if(event.target===$('storySheet'))closeStorySheet();});
function categoryNodes(ids){let siblings=CATEGORY_TREE;return ids.map(id=>{const node=siblings.find(item=>item.id===id);siblings=node?.children||[];return node;});}
function startStoryChapter(chapterId){
  const chapter=STORY_CHAPTERS.find(item=>item.id===chapterId);if(!chapter||state.gameStartPending)return;
  state.story={id:chapter.id,previousDifficulty:state.story?.previousDifficulty??state.difficulty};state.lastStoryId=chapter.id;state.difficulty=chapter.difficulty;
  // startSelectedGame resolves as soon as the opening starts. Keep the story
  // state alive while its countdown is visible; the previous check treated
  // that intentional transition as a failed launch and returned to the lobby.
  startSelectedGame(categoryNodes(chapter.stage.path));
}
function endStoryRun(){if(!state.story)return;state.difficulty=state.story.previousDifficulty;state.story=null;}
function completeStoryChapter(){
  const chapter=STORY_CHAPTERS.find(item=>item.id===state.story.id),run={correct:state.correct,wrong:state.wrong,passed:state.passed,score:state.score},goals=chapter.goals.map(goal=>goal.test(run));
  const progress=readStory(),previous=storedChapterGoals(progress,chapter),merged=previous.map((done,index)=>done||goals[index]),newStars=merged.filter(Boolean).length-previous.filter(Boolean).length;
  progress[chapter.id]={goals:merged,best:Math.max(progress[chapter.id]?.best??-Infinity,state.score)};localStorage.setItem('harfharf-story',JSON.stringify(progress));
  return{chapter,goals,cleared:merged[0],bonus:newStars*STORY_STAR_BONUS,jokers:grantJokers(newStars)};
}
function renderStoryResult(result){
  const box=$('resultStory');if(!result){box.classList.add('hidden');box.innerHTML='';$('resultActions').classList.remove('hidden');return;}
  const {chapter,goals,cleared,bonus,jokers=[]}=result,next=STORY_CHAPTERS[STORY_CHAPTERS.indexOf(chapter)+1];
  box.className=`story-result ${goals[0]?'cleared':'failed'}`;
  box.innerHTML=`<small>BÖLÜM ${chapter.number} · ${chapter.stage.title.toLocaleUpperCase('tr-TR')} · ${chapter.label.toLocaleUpperCase('tr-TR')}</small><strong>${goals[0]?'Bölüm tamamlandı!':'Bölüm geçilemedi'}</strong><div class="story-result-stars">${starText(goals.filter(Boolean).length)}</div><ul class="story-goals">${chapter.goals.map((goal,index)=>`<li class="${goals[index]?'done':'missed'}"><span>${goals[index]?'✓':'✕'}</span><p>${goal.text}</p></li>`).join('')}</ul>${bonus?`<p class="story-bonus">✦ +${bonus} yıldız bonusu genel puanına eklendi${jokers.length?` • 🃏 Yeni joker: ${jokers.map(jokerLabel).join(', ')}`:''}</p>`:''}<div class="story-result-actions"><button data-story="map">🗺️ Yola dön</button><button data-story="retry">↻ Tekrar dene</button>${cleared&&next?`<button data-story="next" class="primary">Bölüm ${next.number} →</button>`:''}</div>`;
  box.querySelector('[data-story="map"]').addEventListener('click',openStory);
  box.querySelector('[data-story="retry"]').addEventListener('click',()=>startStoryChapter(chapter.id));
  box.querySelector('[data-story="next"]')?.addEventListener('click',()=>startStoryChapter(next.id));
  $('resultActions').classList.add('hidden');
}
$('startButton').addEventListener('click',openStory);
$('homeStatStory').addEventListener('click',openStory);
$('storyJumpButton').addEventListener('click',()=>{const active=document.querySelector('.story-node.current')||document.querySelector('.story-node:last-of-type');active?.scrollIntoView({block:'center',behavior:'smooth'});if(active?.dataset.chapter)openStorySheet(active.dataset.chapter);});
$('navRewards').addEventListener('click',()=>{setActiveLobbyTab('navRewards');renderRewards();showHubScreen('rewardsScreen');playLobbyMusic('rewardsScreen');});
$('navLeaderboard').addEventListener('click',()=>{setActiveLobbyTab('navLeaderboard');renderLeaderboard();showHubScreen('leaderboardScreen');playLobbyMusic('leaderboardScreen');});
$('navOnline').addEventListener('click',()=>{
  $('storySheetCard').innerHTML=`<button class="story-sheet-close" data-sheet="close" aria-label="Kapat">✕</button><div class="story-sheet-emblem">${STORY_ART.general}</div><small>ÇOK OYUNCULU MOD</small><h2 id="storySheetTitle">Çevrimiçi Oyun</h2><div class="story-sheet-meta"><span>Yakında</span><span>Gerçek zamanlı</span></div><ul class="story-goals"><li><span>⚔</span><p>Arkadaşlarınla aynı 29 harfte eş zamanlı yarış</p></li><li><span>🏆</span><p>Rakiplerinle canlı skor tablosunda kapış</p></li><li><span>🎯</span><p>Kategori ve zorluğu odadaki herkes birlikte seçsin</p></li></ul><p class="story-sheet-note">Çevrimiçi mod geliştirme aşamasında. Hazır olduğunda bu butondan doğrudan bir odaya katılabileceksin.</p><button class="story-launch" data-sheet="ok" type="button"><strong>Tamam • Lobiye Dön</strong><span>→</span></button>`;
  $('storySheetCard').querySelector('[data-sheet="close"]').addEventListener('click',closeStorySheet);
  $('storySheetCard').querySelector('[data-sheet="ok"]').addEventListener('click',closeStorySheet);
  $('storySheet').classList.remove('hidden');
  playOnlineMusic();
});

function findCategory(nodes,id){for(const node of nodes){if(node.id===id)return node;const found=node.children&&findCategory(node.children,id);if(found)return found;}return null;}
function categoryPath(){const nodes=[];let siblings=CATEGORY_TREE;for(const id of state.selectionPath){const node=siblings.find(item=>item.id===id);if(!node)break;nodes.push(node);siblings=node.children||[];}return nodes;}
function randomLeaf(nodes,prefix=[]){const node=nodes[Math.floor(Math.random()*nodes.length)];const path=[...prefix,node];return node.children?.length?randomLeaf(node.children,path):path;}
/* Yanlışlarım */
const mistakeKey=q=>`${q.category}|${q.text}`;
function readMistakes(){try{const list=JSON.parse(localStorage.getItem('harfharf-mistakes')||'[]');return Array.isArray(list)?list.filter(q=>validQuizChoices(q.letter,q.options,q.answer)):[];}catch{return[];}}
function recordMistake(q){const key=mistakeKey(q),list=readMistakes().filter(item=>item.k!==key);list.unshift({k:key,letter:q.letter,text:q.text,options:q.options,answer:q.answer,category:q.category});localStorage.setItem('harfharf-mistakes',JSON.stringify(list.slice(0,200)));}
function clearMistake(q){const key=mistakeKey(q),list=readMistakes(),next=list.filter(item=>item.k!==key);if(next.length!==list.length)localStorage.setItem('harfharf-mistakes',JSON.stringify(next));}
/* Jokerler */
const JOKERS=[{id:'fifty',label:'50/50',icon:'½',hint:'İki yanlış şıkkı eler'},{id:'time',label:'+3 sn',icon:'⏱',hint:'Bu soruya 3 saniye ekler'},{id:'pass',label:'Pas Jokeri',icon:'↷',hint:'Soruyu pas ve puan sayılmadan geçer'}];
const JOKER_START={fifty:2,time:2,pass:2},JOKER_MAX=9;
const jokerLabel=id=>JOKERS.find(joker=>joker.id===id)?.label||id;
function readJokers(){try{const raw=localStorage.getItem('harfharf-jokers');if(raw===null){localStorage.setItem('harfharf-jokers',JSON.stringify(JOKER_START));return{...JOKER_START};}const stored=JSON.parse(raw);return{fifty:+stored.fifty||0,time:+stored.time||0,pass:+stored.pass||0};}catch{return{...JOKER_START};}}
function grantJokers(count){const inventory=readJokers(),given=[];for(let i=0;i<count;i++){const id=JOKERS[Math.floor(Math.random()*JOKERS.length)].id;if(inventory[id]<JOKER_MAX){inventory[id]++;given.push(id);}}localStorage.setItem('harfharf-jokers',JSON.stringify(inventory));return given;}
const jokersUnlimited=()=>state.mode==='free'||state.mode==='review';
function updateJokerBar(){
  const bar=$('jokerBar');if(!bar)return;
  bar.classList.toggle('hidden',state.mode==='fast');if(state.mode==='fast')return;
  const inventory=readJokers(),unlimited=jokersUnlimited();
  bar.innerHTML=JOKERS.map(joker=>{const left=inventory[joker.id],disabled=state.locked||state.jokerUsed?.[joker.id]||(!unlimited&&left<=0)||(joker.id==='time'&&!state.timerActive);return `<button type="button" class="joker-btn" data-joker="${joker.id}" title="${joker.hint}"${disabled?' disabled':''}><i>${joker.icon}</i><span>${joker.label}</span><b>${unlimited?'∞':`×${left}`}</b></button>`;}).join('');
  bar.querySelectorAll('.joker-btn').forEach(button=>button.addEventListener('click',()=>useJoker(button.dataset.joker)));
}
function useJoker(id){
  if(state.locked||state.jokerUsed[id])return;const unlimited=jokersUnlimited(),inventory=readJokers();if(!unlimited&&inventory[id]<=0)return;
  if(id==='time'){if(!state.timerActive)return;state.deadline+=3000;state.duration+=3000;}
  if(id==='fifty'){const q=currentQuestion(),wrong=shuffle([...document.querySelectorAll('.answer-button')].filter(button=>!button.classList.contains('eliminated')&&Number(button.dataset.choice)!==q.answer)).slice(0,2);if(wrong.length<2)return;wrong.forEach(button=>{button.classList.add('eliminated');button.disabled=true;});}
  if(!unlimited){inventory[id]--;localStorage.setItem('harfharf-jokers',JSON.stringify(inventory));}
  state.jokerUsed[id]=true;bumpStats({jokers:1});
  if(id==='pass'){resolveQuestion('joker');return;}
  updateJokerBar();
}
/* Günlük meydan okuma */
const dateKey=(date=new Date())=>`${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;
/* Arcade görevleri ve tur kuralları */
const ARCADE_TASK_KEY='harfharf-arcade-tasks';
function readArcadeTasks(){
  const today=dateKey();
  try{
    const saved=JSON.parse(localStorage.getItem(ARCADE_TASK_KEY)||'null');
    if(saved?.day===today&&saved.metrics&&Array.isArray(saved.claimed))return saved;
  }catch{}
  return {day:today,metrics:{},claimed:[]};
}
function writeArcadeTasks(tasks){localStorage.setItem(ARCADE_TASK_KEY,JSON.stringify(tasks));}
function recordArcadeProgress(delta,combo=0){
  const tasks=readArcadeTasks();
  for(const [key,value] of Object.entries(delta))tasks.metrics[key]=(tasks.metrics[key]||0)+value;
  tasks.metrics.bestCombo=Math.max(tasks.metrics.bestCombo||0,combo);
  writeArcadeTasks(tasks);
}
function renderArcadeTasks(){
  const list=$('dailyTaskList');if(!list)return;
  const saved=readArcadeTasks();
  list.innerHTML=ARCADE.dailyTasks(saved.day).map(task=>{
    const current=Math.min(task.target,Math.max(0,Number(saved.metrics[task.metric])||0));
    const claimed=saved.claimed.includes(task.id),ready=current>=task.target;
    return `<article class="daily-task"><div><strong>${task.title}</strong><small>${current}/${task.target} · +${task.reward} puan</small><div class="daily-task-track"><i style="width:${current/task.target*100}%"></i></div></div><button type="button" data-claim="${task.id}" ${!ready||claimed?'disabled':''}>${claimed?'Alındı':ready?'Ödülü al':'Devam ediyor'}</button></article>`;
  }).join('');
  list.querySelectorAll('[data-claim]').forEach(button=>button.addEventListener('click',()=>{
    const fresh=readArcadeTasks(),task=ARCADE.dailyTasks(fresh.day).find(item=>item.id===button.dataset.claim);
    if(!task||fresh.claimed.includes(task.id)||(fresh.metrics[task.metric]||0)<task.target)return;
    fresh.claimed.push(task.id);writeArcadeTasks(fresh);
    localStorage.setItem('harfharf-total',totalScore()+task.reward);
    updateTotal();renderArcadeTasks();toast(`Görev ödülü: +${task.reward} puan`);
  }));
}
function fastRemaining(){return Math.max(0,(state.fastDeadline||0)-Date.now());}
function currentIsFinal(){
  return ARCADE.isFinal(state.mode,state.index,state.questions.length,state.mode==='fast'?fastRemaining():Infinity);
}
function updateArcadeStatus(){
  const level=ARCADE.comboLevel(state.streak||0),final=currentIsFinal();
  if(final&&!state.finalActive)playQuizFeedback('final');
  state.finalActive=final;
  const status=$('comboStatus');
  const text=level?`${level.name} · ${state.streak} kombo${state.freePlay?'':` · +${level.bonus}`}`:`Kombo ${state.streak||0} / 3`;
  if(status.textContent!==text)status.textContent=text;
  $('arcadeStatus').dataset.level=level?String(level.min):'0';
  $('finalStatus').classList.toggle('hidden',!final);
  const finalLabel=state.freePlay?'Final turu':'Final turu · yüksek puan';
  if($('finalStatus').textContent!==finalLabel)$('finalStatus').textContent=finalLabel;
  document.body.classList.toggle('final-round',final);
}
function stopFastClock(){clearInterval(state.fastTimer);state.fastTimer=null;state.fastDeadline=0;}
function drawFastClock(){
  const left=fastRemaining();
  $('timerBar').style.width=`${left/ARCADE.fastDuration*100}%`;
  $('timerText').textContent=(left/1000).toFixed(1);
  $('activeLetter').textContent=String(Math.ceil(left/1000));
  $('questionCount').textContent=`${state.results.filter(Boolean).length} cevap`;
  $('ringProgress').style.strokeDashoffset=String(2*Math.PI*132*(1-left/ARCADE.fastDuration));
  updateArcadeStatus();
  if(left<=0){stopFastClock();clearTimeout(state.nextTimer);state.locked=true;finishGame();}
}
function startFastClock(){
  stopFastClock();state.fastDeadline=Date.now()+ARCADE.fastDuration;
  state.fastTimer=setInterval(drawFastClock,50);drawFastClock();
}
const prevDateKey=()=>{const date=new Date();date.setDate(date.getDate()-1);return dateKey(date);};
function readDaily(){try{const daily=JSON.parse(localStorage.getItem('harfharf-daily')||'{}');return daily&&typeof daily==='object'?daily:{};}catch{return{};}}
const currentStreak=(daily=readDaily())=>daily.last===dateKey()||daily.last===prevDateKey()?(daily.streak||0):0;
const dailyBonus=streak=>25+Math.min(Math.max(streak-1,0),6)*5;
function seededRandom(seed){let h=1779033703^seed.length;for(let i=0;i<seed.length;i++){h=Math.imul(h^seed.charCodeAt(i),3432918353);h=h<<13|h>>>19;}let a=h>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const arcadeBankSources=()=>[[generalQuestions,'Genel Kültür'],[sportQuestions,'Spor'],[historyQuestions,'Tarih'],[geographyQuestions,'Coğrafya'],[scienceQuestions,'Bilim & Teknoloji'],[filmNostalgiaQuestions,'Dizi & Film'],[localCurrentSeriesQuestions,'Dizi & Film'],[localNostalgiaSeriesQuestions,'Dizi & Film'],[foreignCurrentFilmQuestions,'Dizi & Film'],[foreignNostalgiaFilmQuestions,'Dizi & Film'],[foreignCurrentSeriesQuestions,'Dizi & Film'],[foreignNostalgiaSeriesQuestions,'Dizi & Film']];
async function buildDailyQuestions(){
  const sources=arcadeBankSources();
  const banks=(await Promise.all(sources.map(async([promise,label])=>({bank:await promise,label})))).filter(({bank})=>['kolay','orta','zor'].every(key=>Array.isArray(bank?.[key])&&bank[key].length===ALPHABET.length));
  if(!banks.length)return null;
  const random=seededRandom(`zeno-${dateKey()}`);
  try{return ALPHABET.map((_,index)=>{const {bank,label}=banks[Math.floor(random()*banks.length)],rows=bank[['kolay','orta','zor'][Math.min(2,Math.floor(index/10))]];return normalizeFilmQuestion(rows[index],rows,label);});}
  catch(error){console.error(error);return null;}
}
let fastPreparing=false;
async function startFast(){
  if(fastPreparing||state.gameStartPending)return;
  fastPreparing=true;
  try{
    const banks=await Promise.all(arcadeBankSources().map(async([promise,label])=>({bank:await promise,label})));
    const pool=[],seen=new Set();
    for(const {bank,label} of banks){
      for(const key of ['kolay','orta','zor']){
        for(const row of bank?.[key]||[]){
          try{
            const question=normalizeFilmQuestion(row,[],label);
            if(!seen.has(question.text)){seen.add(question.text);pool.push(question);}
          }catch{}
        }
      }
    }
    if(pool.length<29){toast('Hızlı tur için yeterli soru yüklenemedi.');return;}
    await startCustomGame('fast',shuffle(pool),'Hızlı Tur');
  }catch(error){console.error(error);toast('Hızlı tur başlatılamadı.');}
  finally{fastPreparing=false;}
}
function completeDaily(){
  const daily=readDaily(),today=dateKey(),streak=daily.last===prevDateKey()?(daily.streak||0)+1:1,bonus=dailyBonus(streak),days={...(daily.days||{}),[today]:{correct:state.correct}},kept={};
  Object.keys(days).sort().slice(-30).forEach(key=>{kept[key]=days[key];});
  localStorage.setItem('harfharf-daily',JSON.stringify({last:today,streak,best:Math.max(daily.best||0,streak),days:kept}));
  return{streak,bonus,jokers:grantJokers(1)};
}
async function startCustomGame(mode,questions,label){
  if(state.gameStartPending)return;primeGameMusic();stopMenuMusic();state.gameStartPending=true;
  state.mode=mode;state.freePlay=mode!=='fast';state.selectionPath=[];state.selectionLabels=[label];state.theme='general';applyTheme();
  try{state.questions=questions;state.theme=SPECIAL_EVENTS.find(item=>item.title===label)?.theme||'general';applyTheme();state.musicTracks=await loadGameMusic();beginMusicIntro();}finally{state.gameStartPending=false;}
}
async function startDaily(){
  if(state.gameStartPending)return;
  if(readDaily().days?.[dateKey()]){toast('Bugünkü meydan okumayı tamamladın. Yarın yeni set geliyor!');return;}
  primeGameMusic();
  const questions=await buildDailyQuestions();if(!questions){toast('Günlük sorular yüklenemedi.');return;}
  startCustomGame('daily',questions,'Günün Meydan Okuması');
}
function startReview(){
  const list=readMistakes();if(!list.length){toast('Henüz tekrar edilecek soru yok.');return;}
  startCustomGame('review',shuffle(list.slice(0,29).map(({letter,text,options,answer,category})=>({letter,text,options:[...options],answer,category}))),'Yanlışlarım');
}
function categoryGlyph(id){
  const icons={
    general:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18z"/>',
    knowledge:'<path d="M4 5h6c2 0 2 2 2 2s0-2 2-2h6v14h-6c-2 0-2 1-2 1s0-1-2-1H4zM12 7v13"/>',
    media:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 9h18M7 5l3 4m3-4 3 4"/>',
    music:'<path d="M9 17V6l11-3v12M9 17c0 3-6 4-6 1s6-5 6-1zm11-2c0 3-6 4-6 1s6-5 6-1z"/>',
    sport:'<path d="M7 4h10v6a5 5 0 0 1-10 0zM7 6H4v3c0 2 2 4 5 4m8-7h3v3c0 2-2 4-5 4M12 15v4m-4 2h8"/>',
    history:'<path d="m3 9 9-6 9 6H3zm2 11h14M7 10v7m5-7v7m5-7v7M3 18h18"/>',
    geography:'<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15m6-12v15"/>',
    science:'<path d="M9 3h6m-5 0v7l-5 8a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-8V3M7 15h10"/>',
    film:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 5v14m10-14v14M3 10h4m-4 4h4m10-4h4m-4 4h4"/>',
    series:'<rect x="3" y="6" width="18" height="14" rx="3"/><path d="m8 2 4 4 4-4"/>',
    local:'<path d="M5 21V3m0 1c5-3 9 3 15 0v10c-6 3-10-3-15 0"/>',
    foreign:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18z"/>',
    daily:'<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M8 3v4m8-4v4M4 10h16m-11 5 2 2 4-4"/>',
    fast:'<path d="m13 2-9 12h7l-1 8 10-13h-7z"/>',
    review:'<path d="M4 12a8 8 0 1 1 3 6M4 7v5h5m3-5v5l3 2"/>',
  };
  return `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${icons[id]||'<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>'}</svg>`;
}
const SPECIAL_EVENTS=[
  {id:'cinema',title:'Sinema Haftası',description:'Yeşilçam klasikleriyle 29 harf',bank:filmNostalgiaQuestions,category:'Dizi & Film',icon:'film',theme:'cinema'},
  {id:'history',title:'Tarih Gecesi',description:'Çağlar boyunca tarih soruları',bank:historyQuestions,category:'Tarih',icon:'history',theme:'general'},
  {id:'sport',title:'Spor Turnuvası',description:'Spor dünyasından 29 harf',bank:sportQuestions,category:'Spor',icon:'sport',theme:'sport'},
];
async function startEvent(id){
  if(state.gameStartPending)return;
  const event=SPECIAL_EVENTS.find(item=>item.id===id);if(!event)return;
  const bank=await event.bank,key={easy:'kolay',normal:'orta',hard:'zor'}[state.difficulty],rows=bank?.[key];
  if(!Array.isArray(rows)||rows.length!==ALPHABET.length){toast('Etkinlik soruları yüklenemedi.');return;}
  try{await startCustomGame('event',rows.map(item=>normalizeFilmQuestion(item,rows,event.category)),event.title);}
  catch(error){console.error(error);toast('Etkinlik soruları yüklenemedi.');}
}
function renderSpecialModes(){
  const box=$('specialModes');if(!box)return;
  $('specialModesSection').classList.toggle('hidden',Boolean(state.selectionPath.length));
  if(state.selectionPath.length){box.innerHTML='';return;}
  const daily=readDaily(),done=daily.days?.[dateKey()],streak=currentStreak(daily),nextStreak=daily.last===prevDateKey()?(daily.streak||0)+1:1,mistakes=readMistakes().length;
  box.innerHTML=`<button type="button" class="category-row" data-mode="daily"><span class="category-icon">${categoryGlyph('daily')}</span><span class="category-copy"><strong>Günün Meydan Okuması</strong><small>${done?`Tamamlandı · ${done.correct}/${ALPHABET.length} doğru`:`${streak} gün seri · +${dailyBonus(nextStreak)} puan bonus`}</small></span><span class="category-arrow" aria-hidden="true">›</span></button><button type="button" class="category-row" data-mode="review"><span class="category-icon">${categoryGlyph('review')}</span><span class="category-copy"><strong>Yanlışlarım</strong><small>${mistakes?String(mistakes)+' soru · Tekrar çalış':'Tekrar edilecek soru yok'}</small></span><span class="category-arrow" aria-hidden="true">›</span></button>`;
  box.insertAdjacentHTML('afterbegin',`<button type="button" class="category-row" data-mode="fast"><span class="category-icon">${categoryGlyph('fast')}</span><span class="category-copy"><strong>Hızlı Tur</strong><small>60 saniye · Son 10 saniye final</small></span><span class="category-arrow" aria-hidden="true">›</span></button>`);
  box.querySelector('[data-mode="fast"]').addEventListener('click',startFast);
  SPECIAL_EVENTS.forEach(event=>{
    const button=document.createElement('button');button.type='button';button.className='category-row event-row';
    button.innerHTML=`<span class="category-icon">${categoryGlyph(event.icon)}</span><span class="category-copy"><strong>${event.title}</strong><small>${event.description}</small></span><span class="category-arrow" aria-hidden="true">›</span>`;
    button.addEventListener('click',()=>startEvent(event.id));box.append(button);
  });
  box.querySelector('[data-mode="daily"]').addEventListener('click',startDaily);
  box.querySelector('[data-mode="review"]').addEventListener('click',startReview);
}
function renderCategoryPicker(){
  const path=categoryPath(),current=path.at(-1),options=current?current.children||[]:CATEGORY_TREE;
  $('selectionTitle').textContent=current?current.label:'Bir kategori seç';
  $('selectionScreen').querySelector('.free-play-note').classList.toggle('hidden',Boolean(current));
  $('categoryListTitle').textContent=current?'Alt kategoriler':'Oyun kategorileri';
  $('selectionBreadcrumb').textContent=path.length?path.map(node=>node.label).join('  ›  ').toLocaleUpperCase('tr-TR'):'SERBEST OYUN • 29 HARF';
  $('quickPlayHint').textContent=current?`${current.label} içinden rastgele bir alt tür seç`:'Rastgele kategori ve alt tür seç';
  $('selectionOptions').innerHTML='';renderSpecialModes();
  $('dailyTasksSection').classList.toggle('hidden',Boolean(state.selectionPath.length));
  if(!state.selectionPath.length)renderArcadeTasks();
  options.forEach(node=>{const button=document.createElement('button');button.type='button';button.className='category-row';button.dataset.category=node.id;button.innerHTML=`<span class="category-icon">${categoryGlyph(node.id)}</span><span class="category-copy"><strong>${escapeHtml(node.label)}</strong><small>${escapeHtml(node.description||(node.children?'Alt seçenekleri gör':'29 harf · Oyuna başla'))}</small></span><span class="category-arrow" aria-hidden="true">›</span>`;button.addEventListener('click',()=>selectCategory(node));$('selectionOptions').append(button);});
  const quick=$('quickPlayButton');quick.disabled=!options.length;
}
function openCategoryPicker(){endStoryRun();playZenoHomeMusic();setActiveLobbyTab('navCategories');state.selectionPath=[];state.selectionLabels=[];state.theme='general';applyTheme();showHubScreen('selectionScreen');renderCategoryPicker();window.scrollTo(0,0);}
function selectCategory(node){const path=[...categoryPath(),node];if(node.children?.length){state.selectionPath=path.map(item=>item.id);state.theme=path[0].theme||THEMES[({media:'cinema',general:'general',music:'music',sport:'sport'})[path[0].id]].class;applyTheme();renderCategoryPicker();window.scrollTo(0,0);return;}startSelectedGame(path);}
function startRandomCategory(){const path=randomLeaf(state.selectionPath.length?categoryPath().at(-1).children:CATEGORY_TREE,state.selectionPath.length?categoryPath():[]);startSelectedGame(path);}
function validQuizChoices(letter,options,answer){
  const upper=value=>String(value||'').trim().toLocaleUpperCase('tr-TR');
  return ALPHABET.includes(letter)&&Array.isArray(options)&&options.length===4&&
    Number.isInteger(answer)&&answer>=0&&answer<4&&new Set(options.map(upper)).size===4&&
    options.every(value=>typeof value==='string'&&(letter==='Ğ'?upper(value).includes('Ğ'):upper(value).startsWith(letter)));
}
function normalizeFilmQuestion(item,rows=[],category='Dizi & Film'){
  const upper=value=>String(value||'').trim().toLocaleUpperCase('tr-TR');
  const options=(item.secenekler||[]).map(value=>String(value).trim());
  const answer=options.findIndex(value=>upper(value)===upper(item.dogru_cevap));
  if(!item.soru?.trim()||!validQuizChoices(item.harf,options,answer))throw new Error('Geçersiz soru seçenekleri');
  return{letter:item.harf,text:item.soru,options,answer,category};
}
async function startSelectedGame(path){
  if(state.gameStartPending)return;primeGameMusic();stopMenuMusic();state.gameStartPending=true;state.mode=state.story?'story':'free';state.freePlay=!state.story;
  state.selectionPath=path.map(node=>node.id);state.selectionLabels=path.map(node=>node.label);state.theme=path[0].theme||({media:'cinema',general:'general',music:'music',sport:'sport'})[path[0].id];applyTheme();
  try{
    state.questions=QUESTIONS;state.musicTracks=[];
    const selectedPath=state.selectionPath.join('/'),bankEntry={
      'general':[generalQuestions,'Genel Kültür'],
      'sport':[sportQuestions,'Spor'],
      'knowledge/history':[historyQuestions,'Tarih'],
      'knowledge/geography':[geographyQuestions,'Coğrafya'],
      'knowledge/science':[scienceQuestions,'Bilim & Teknoloji'],
      'media/film/local/nostalgia':[filmNostalgiaQuestions,'Dizi & Film'],
      'media/series/local/current':[localCurrentSeriesQuestions,'Dizi & Film'],
      'media/series/local/nostalgia':[localNostalgiaSeriesQuestions,'Dizi & Film'],
      'media/film/foreign/current':[foreignCurrentFilmQuestions,'Dizi & Film'],
      'media/film/foreign/nostalgia':[foreignNostalgiaFilmQuestions,'Dizi & Film'],
      'media/series/foreign/current':[foreignCurrentSeriesQuestions,'Dizi & Film'],
      'media/series/foreign/nostalgia':[foreignNostalgiaSeriesQuestions,'Dizi & Film'],
    }[selectedPath];
    if(bankEntry){
      const [bankPromise,categoryLabel]=bankEntry,bank=await bankPromise,key={easy:'kolay',normal:'orta',hard:'zor'}[state.difficulty],rows=bank?.[key];
      if(!Array.isArray(rows)||rows.length!==ALPHABET.length){toast('Seçilen oyun soru seti yüklenemedi.');return;}
      state.questions=rows.map(item=>normalizeFilmQuestion(item,rows,categoryLabel));
    }
    if(state.story?.id===STORY_CHAPTERS.at(-1).id){
      state.questions=[...state.questions,{letter:'M',text:'42 kilometre 195 metrelik koşu yarışının adı nedir?',options:['Maraton','Mil koşusu','Mekik koşusu','Meydan koşusu'],answer:0,category:'Büyük Final',final:true}];
    }
    state.musicTracks=await loadGameMusic();
    beginMusicIntro();
  }catch(error){console.error(error);toast('Soru seti yüklenemedi.');}finally{state.gameStartPending=false;}
}
const OPENING_PALETTES=['aurora','violet','ocean','sunset','mint','indigo'];
function applyOpeningPalette(){
  const previous=localStorage.getItem('harfharf-opening-palette');
  const choices=OPENING_PALETTES.filter(palette=>palette!==previous);
  const palette=choices[Math.floor(Math.random()*choices.length)];
  $('musicIntro').dataset.palette=palette;
  localStorage.setItem('harfharf-opening-palette',palette);
}
function beginMusicIntro(){
  clearTimeout(state.musicIntroTimer);clearInterval(state.musicCountdownTimer);state.musicCountdownTimer=null;state.gameOpeningReady=false;state.musicIntroActive=true;state.musicCountdownStarted=false;$('selectionScreen').classList.add('hidden');
  $('musicIntro').classList.remove('opening-stage','opening-classic');
  $('musicIntro').classList.toggle('opening-classic',selectedOpening()==='classic');
  $('musicIntro').querySelector('.music-intro-kicker').innerHTML='<span></span> ZENO • YARIŞMA BAŞLIYOR <span></span>';
  prepareCountdownAudio();
  const track=pickBackgroundTrack(),title=track?(TRACK_TITLES[track]||track.split('/').at(-1).replace(/\.mp3$/i,'')):'Bu oyun için müzik eklenmedi';
  $('musicIntroTitle').textContent=title;$('musicPoster').dataset.track=track||'';const nowPlaying=document.querySelector('.music-now-playing');if(nowPlaying)nowPlaying.innerHTML=`<i></i> ${track?'SIRADAKİ PARÇA':'MÜZİK BEKLENİYOR'}`;
  const countdown=$('musicCountdown');countdown.textContent='';countdown.style.setProperty('--countdown-progress','0%');$('musicIntro').style.setProperty('--countdown-progress','0%');countdown.classList.add('waiting');$('introTime').textContent='4 sn';$('musicIntroCaption').textContent=track?'BİRAZDAN BAŞLIYOR':'MÜZİK EKLENMEMİŞ';
  $('musicIntro').classList.remove('hidden');$('musicIntro').setAttribute('aria-hidden','false');
  // Mobile browsers can retain the scroll offset of a deeply nested category.
  // Reset before presenting the fixed opening so it always fills the viewport.
  window.scrollTo(0,0);
  if(track)playTrack(track,.38,true);
  state.musicIntroTimer=setTimeout(()=>{
    let count=3;countdown.textContent=String(count);countdown.style.setProperty('--countdown-progress',`${((4-count)/3)*100}%`);$('musicIntro').style.setProperty('--countdown-progress',`${((4-count)/3)*100}%`);$('introTime').textContent='3 sn';countdown.classList.remove('waiting');$('musicIntroCaption').textContent='OYUN BAŞLIYOR';countdown.classList.add('tick');state.musicCountdownStarted=true;syncBackgroundMusic();if(nowPlaying&&track)nowPlaying.innerHTML='<i></i> ŞİMDİ ÇALIYOR';playCountdownTick(count);
    state.musicCountdownTimer=setInterval(()=>{
      count-=1;
      if(count>0){countdown.textContent=String(count);countdown.style.setProperty('--countdown-progress',`${((4-count)/3)*100}%`);$('musicIntro').style.setProperty('--countdown-progress',`${((4-count)/3)*100}%`);$('introTime').textContent=count+' sn';countdown.classList.remove('tick');void countdown.offsetWidth;countdown.classList.add('tick');playCountdownTick(count);return;}
      clearInterval(state.musicCountdownTimer);state.musicCountdownTimer=null;state.musicIntroTimer=null;state.musicIntroActive=false;state.gameOpeningReady=true;$('musicIntro').classList.add('hidden');$('musicIntro').setAttribute('aria-hidden','true');startGame();
    },1000);
  },1000);
}
function cancelMusicIntro(){clearTimeout(state.musicIntroTimer);clearInterval(state.musicCountdownTimer);state.musicIntroTimer=null;state.musicCountdownTimer=null;state.musicIntroActive=false;$('musicIntro').classList.add('hidden');$('musicIntro').setAttribute('aria-hidden','true');stopBackgroundMusic();if(state.story){openStory();return;}state.selectionPath.pop();showHubScreen('selectionScreen');renderCategoryPicker();window.scrollTo(0,0);}
function leaveCategoryPicker(){if(state.selectionPath.length){state.selectionPath.pop();state.theme=state.selectionPath.length?(CATEGORY_TREE.find(node=>node.id===state.selectionPath[0])?.theme||'general'):'general';applyTheme();renderCategoryPicker();return;}closeHubScreen();}
$('quickPlayButton').addEventListener('click',startRandomCategory);
$('musicIntroCancel').addEventListener('click',cancelMusicIntro);
$('selectionBack').addEventListener('click',leaveCategoryPicker);
$('selectionHome').addEventListener('click',closeHubScreen);
$('selectionSettings').addEventListener('click',openSettingsScreen);

function makeRing(){
  const ring=$('letterRing');ring.innerHTML='';
  ALPHABET.forEach((letter,index)=>{const angle=(index/ALPHABET.length)*Math.PI*2-Math.PI/2;const node=document.createElement('span');node.className='ring-letter';node.textContent=letter;node.style.left=`${50+41.25*Math.cos(angle)}%`;node.style.top=`${50+41.25*Math.sin(angle)}%`;ring.append(node);});
}
function makeAuroraRing(ring){
  const c=180,step=360/ALPHABET.length,r=137,pt=d=>[+(c+r*Math.cos(d*Math.PI/180)).toFixed(2),+(c+r*Math.sin(d*Math.PI/180)).toFixed(2)];
  const chips=ALPHABET.map((letter,index)=>{const [x,y]=pt((index-3)*step-90);return `<g class="home-wedge aurora-chip${index===3?' current':''}"><circle class="aurora-chip-face" cx="${x}" cy="${y}" r="12.6"/><text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central">${letter}</text></g>`;}).join('');
  ring.innerHTML=`<svg class="home-wheel-svg aurora-wheel" viewBox="0 0 360 360" aria-hidden="true"><defs><linearGradient id="auroraSilver" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="45%" stop-color="#dfe7fb"/><stop offset="100%" stop-color="#9eb0dc"/></linearGradient><radialGradient id="auroraBand" cx="50%" cy="50%" r="50%"><stop offset="70%" stop-color="#1b3a9c"/><stop offset="100%" stop-color="#234cc0"/></radialGradient><linearGradient id="auroraChip" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#3f7cf0"/><stop offset="100%" stop-color="#1b3f9f"/></linearGradient><linearGradient id="auroraChipOn" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#b6fbff"/><stop offset="100%" stop-color="#2bd6f2"/></linearGradient></defs><circle cx="180" cy="180" r="178" fill="#5ad4ff" opacity=".16"/><circle cx="180" cy="180" r="172" fill="url(#auroraSilver)"/><circle cx="180" cy="180" r="162" fill="url(#auroraBand)" stroke="#7fc8ff" stroke-width="1.4"/><g class="home-wedges">${chips}</g><circle cx="180" cy="180" r="113" fill="none" stroke="#bfefff" stroke-width="3"/><circle cx="180" cy="180" r="110" fill="#173a9a" stroke="#62d6ff" stroke-width="1.2"/></svg>`;
}
function makeIstanbulRing(ring){
  const c=180,step=360/ALPHABET.length,r=137,pt=d=>[+(c+r*Math.cos(d*Math.PI/180)).toFixed(2),+(c+r*Math.sin(d*Math.PI/180)).toFixed(2)];
  const tiles=ALPHABET.map((letter,index)=>{const deg=(index-3)*step-90,[x,y]=pt(deg);return `<g class="home-wedge ist-tile${index===3?' current':''}"><path class="ist-tile-face" transform="translate(${x} ${y}) rotate(${(deg+90).toFixed(2)})" d="M-11 13V0C-11-7-5-11 0-16 5-11 11-7 11 0V13Z"/><text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central">${letter}</text></g>`;}).join('');
  ring.innerHTML=`<svg class="home-wheel-svg ist-wheel" viewBox="0 0 360 360" aria-hidden="true"><defs><linearGradient id="istGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fff1b8"/><stop offset="45%" stop-color="#e8b85a"/><stop offset="100%" stop-color="#9a6420"/></linearGradient><radialGradient id="istBand" cx="50%" cy="50%" r="50%"><stop offset="68%" stop-color="#0d1640"/><stop offset="100%" stop-color="#1a2a66"/></radialGradient><linearGradient id="istTile" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#26397a"/><stop offset="100%" stop-color="#141f52"/></linearGradient><linearGradient id="istTileOn" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#a8fff4"/><stop offset="100%" stop-color="#1fb0aa"/></linearGradient></defs><circle cx="180" cy="180" r="178" fill="#e8b85a" opacity=".16"/><circle cx="180" cy="180" r="172" fill="url(#istGold)"/><circle cx="180" cy="180" r="165" fill="url(#istBand)"/><circle cx="180" cy="180" r="161" fill="none" stroke="#e8b85a" stroke-width="1.2" stroke-dasharray="1.5 5" opacity=".8"/><g class="home-wedges">${tiles}</g><circle cx="180" cy="180" r="113" fill="none" stroke="url(#istGold)" stroke-width="4"/><circle cx="180" cy="180" r="110" fill="#0b1336"/><g transform="translate(180 180)" fill="none" stroke="#e8b85a" stroke-opacity=".55" stroke-width="1.4"><rect x="-75" y="-75" width="150" height="150"/><rect x="-75" y="-75" width="150" height="150" transform="rotate(45)"/><circle r="102" stroke-dasharray="2 6"/></g></svg>`;
}
function makeHomeRing(){
  const ring=$('homeLetterRing');if(!ring)return;
  if(document.body.classList.contains('backdrop-aurora')){makeAuroraRing(ring);return;}
  if(document.body.classList.contains('backdrop-istanbul')){makeIstanbulRing(ring);return;}
  const cx=180,cy=180,rOut=162,rIn=111,rTxt=136.5,step=360/ALPHABET.length,rad=d=>d*Math.PI/180,pt=(r,d)=>[+(cx+r*Math.cos(rad(d))).toFixed(2),+(cy+r*Math.sin(rad(d))).toFixed(2)];
  const wedges=ALPHABET.map((letter,index)=>{
    const deg=(index-3)*step-90,a0=deg-step/2,a1=deg+step/2,[x0,y0]=pt(rOut,a0),[x1,y1]=pt(rOut,a1),[x2,y2]=pt(rIn,a1),[x3,y3]=pt(rIn,a0),[tx,ty]=pt(rTxt,deg);
    return `<g class="home-wedge${index===3?' current':''}"><path class="home-wedge-face" d="M${x0} ${y0}A${rOut} ${rOut} 0 0 1 ${x1} ${y1}L${x2} ${y2}A${rIn} ${rIn} 0 0 0 ${x3} ${y3}Z"/><text x="${tx}" y="${ty}" transform="rotate(${(deg+90).toFixed(2)} ${tx} ${ty})" text-anchor="middle" dominant-baseline="central">${letter}</text></g>`;
  }).join('');
  ring.innerHTML=`<svg class="home-wheel-svg" viewBox="0 0 360 360" aria-hidden="true"><defs><linearGradient id="wheelOuterRim" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#3c7eff"/><stop offset="50%" stop-color="#1d44b8"/><stop offset="100%" stop-color="#132982"/></linearGradient><radialGradient id="wedgeBaseGrad" cx="50%" cy="50%" r="50%"><stop offset="62%" stop-color="#142b78"/><stop offset="84%" stop-color="#1e429f"/><stop offset="100%" stop-color="#163287"/></radialGradient><linearGradient id="wedgeActiveGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#5ffae0"/><stop offset="55%" stop-color="#22d3be"/><stop offset="100%" stop-color="#109b96"/></linearGradient><linearGradient id="wheelBronzeRim" x1=".2" y1="0" x2=".8" y2="1"><stop offset="0%" stop-color="#e5aa52"/><stop offset="48%" stop-color="#8f5720"/><stop offset="100%" stop-color="#593210"/></linearGradient></defs><circle cx="180" cy="180" r="175" fill="#08103d"/><circle cx="180" cy="180" r="171" fill="url(#wheelOuterRim)" stroke="#58a6ff" stroke-width="1.6"/><circle cx="180" cy="180" r="164.5" fill="#08113d" stroke="#2a59c7" stroke-width="1.2"/><g class="home-wedges">${wedges}</g><circle cx="180" cy="180" r="111" fill="#09123f" stroke="#2d5ec9" stroke-width="1.5"/><circle cx="180" cy="180" r="102" fill="url(#wheelBronzeRim)" stroke="#f0b65e" stroke-width="1.3"/><circle cx="180" cy="180" r="91" fill="#2c1708"/></svg>`;
}
makeHomeRing();
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){let homeLetterIndex=3;setInterval(()=>{if($('setupScreen').classList.contains('hidden'))return;const wedges=$('homeLetterRing').querySelectorAll('.home-wedge');if(!wedges.length)return;wedges.forEach(wedge=>wedge.classList.remove('current'));homeLetterIndex=(homeLetterIndex+1)%wedges.length;wedges[homeLetterIndex]?.classList.add('current');},1100);}
$('homeStatReward').addEventListener('click',()=>$('navRewards').click());
$('homeStatBest').addEventListener('click',()=>$('navLeaderboard').click());
const currentQuestion=()=>state.questions[state.index]||QUESTIONS[state.index];
function shuffle(items){for(let i=items.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[items[i],items[j]]=[items[j],items[i]];}return items;}
function gameScene(){
  const path=state.selectionPath||[],label=state.selectionLabels?.[0];
  if(path[0]==='sport'||state.theme==='sport')return 'sport';
  if(path[0]==='music'||state.theme==='music')return 'music';
  if(path[0]==='media')return path[1]==='series'?'series':'cinema';
  if(state.theme==='cinema')return 'cinema';
  if(path[0]==='knowledge'){
    if(path[1]==='history')return 'history';
    if(path[1]==='geography')return 'geography';
    if(path[1]==='science')return 'science';
  }
  if(label==='Tarih Gecesi')return 'history';
  return 'general';
}
function startGame(){
  if(!state.gameOpeningReady){beginMusicIntro();return;}
  state.gameOpeningReady=false;
  stopTimer();stopFastClock();clearTimeout(state.nextTimer);state.nextTimer=null;
  state.pausedNextRemaining=null;state.pausedTimerRemaining=null;state.gameId=(state.gameId||0)+1;
  state.index=0;state.score=0;state.correct=0;state.wrong=0;state.passed=0;state.results=[];state.locked=false;state.jokerUsed={};
  state.streak=0;state.bestStreak=0;state.streakBonus=0;state.fastest=null;state.performanceAnswers=[];state.finalActive=false;
  applyTheme();
  document.body.dataset.scene=gameScene();
  document.body.classList.add('in-game');
  showHubScreen('gameScreen');$('gameCategory').textContent=state.selectionLabels.length?state.selectionLabels.join(' · '):THEMES[state.theme].label;window.scrollTo(0,0);if(state.backgroundAudio)setGameMusicVolume(state.backgroundAudio,.2*musicVolume());else if(!state.muted){const track=state.backgroundTrack||pickBackgroundTrack();if(track)playTrack(track,.2);}
  $('difficultyLabel').textContent={daily:'GÜNLÜK',review:'TEKRAR',event:'ETKİNLİK',fast:'HIZLI TUR'}[state.mode]||DIFFICULTIES[state.difficulty].label;
  document.querySelector('.live-score span').textContent={free:'SERBEST OYUN',daily:'GÜNLÜK',review:'TEKRAR',event:'ETKİNLİK',fast:'HIZLI TUR'}[state.mode]||'BU YARIŞMA';
  document.body.classList.toggle('fast-mode',state.mode==='fast');
  document.querySelector('.ring-kicker').textContent=state.mode==='fast'?'KALAN SÜRE':'ŞİMDİKİ HARF';
  makeRing();if(state.mode==='fast')startFastClock();renderQuestion();
}
const roundScoreHtml=()=>state.freePlay?`${state.correct} <small>DOĞRU</small>`:`${state.score} <small>PUAN</small>`;
function renderQuestion(){
  if(state.index>=state.questions.length){finishGame();return;}
  stopTimer();state.locked=false;state.jokerUsed={};state.questionShownAt=Date.now();if(state.mode!=='fast')resetTimerUi();const question=currentQuestion(),letter=question.letter||ALPHABET[state.index],count=4;
  $('activeLetter').textContent=letter;$('questionCount').innerHTML=`${String(state.index+1).padStart(2,'0')} <i>/</i> ${state.questions.length}`;$('questionNumber').textContent=String(state.index+1).padStart(2,'0');
  $('questionCategory').textContent=question.category.toLocaleUpperCase('tr-TR')+(question.final?' · 30 PUAN':'')+(letter==='Ğ'?' · ŞIKLAR Ğ İÇERİR':'');$('questionText').textContent=question.text;$('roundScore').innerHTML=roundScoreHtml();
  const completedLetters=new Set(state.questions.slice(0,state.index).map(item=>item.letter));
  document.querySelectorAll('.ring-letter').forEach((el,i)=>{el.classList.toggle('done',completedLetters.has(ALPHABET[i]));el.classList.toggle('current',ALPHABET[i]===letter);});
  const circumference=2*Math.PI*132;$('ringProgress').style.strokeDashoffset=String(circumference*(1-state.index/state.questions.length));
  $('answerFeedback').classList.add('hidden');$('answerFeedback').textContent='';
  const choices=question.options.map((text,index)=>({text,index}));
  const correct=choices.find(c=>c.index===question.answer);const wrong=shuffle(choices.filter(c=>c.index!==question.answer)).slice(0,count-1);const shown=shuffle([...wrong,correct]);
  const answers=$('answers');answers.innerHTML='';shown.forEach((choice,index)=>{const button=document.createElement('button');button.className='answer-button';button.dataset.choice=choice.index;button.innerHTML=`<span class="answer-key">${index+1}</span><span>${escapeHtml(choice.text)}</span>`;button.addEventListener('click',()=>answer(choice.index,button));answers.append(button);});
  updateJokerBar();updateArcadeStatus();
  if(state.mode==='fast'){drawFastClock();return;}
  if(!state.muted&&ttsEnabled()){
    [...answers.children].forEach(button=>button.disabled=true);
    announceQuestion(question.text,{startWithNarration:isMobileGameLayout()});
  }else startTimer();
}
const activeSpeed=()=>{
  return (state.difficulty==='hard'?6:7)*1000;
};
function stopTimer(){clearInterval(state.timer);state.timer=null;state.timerActive=false;}
function resetTimerUi(duration=activeSpeed()){$('timerBar').style.width='100%';$('timerText').textContent=(duration/1000).toFixed(1);}
function scheduleNext(ms){clearTimeout(state.nextTimer);const id=state.gameId;state.nextDeadline=Date.now()+ms;state.nextTimer=setTimeout(()=>{state.nextTimer=null;if(id!==state.gameId)return;state.index++;renderQuestion();},ms);}
function startTimer(duration=activeSpeed()){stopTimer();state.duration=duration;state.deadline=Date.now()+state.duration;state.timerActive=true;resetTimerUi(duration);updateJokerBar();state.timer=setInterval(()=>{const left=Math.max(0,state.deadline-Date.now());$('timerBar').style.width=`${Math.min(100,left/state.duration*100)}%`;$('timerText').textContent=(left/1000).toFixed(1);if(left<=0){stopTimer();resolveQuestion('timeout');}},50);}
function trackAnswer(question,correct){
  state.performanceAnswers.push({category:question.category,correct});
  if(correct&&(state.mode==='fast'||state.deadline)){
    const elapsed=Math.max(1,state.mode==='fast'?Date.now()-state.questionShownAt:state.duration-Math.max(0,state.deadline-Date.now()));
    state.fastest=state.fastest===null?elapsed:Math.min(state.fastest,elapsed);
  }
}
function answer(optionIndex,button){
  if(state.locked||button.disabled)return;
  if(state.mode==='fast'&&fastRemaining()<=0){drawFastClock();return;}
  playQuizFeedback('select');
  state.locked=true;stopTimer();stopSpeech();
  const q=currentQuestion(),correct=optionIndex===q.answer;
  const nextLevel=ARCADE.comboLevel(state.streak+1);
  playQuizFeedback(correct?(nextLevel?.min===state.streak+1?'combo':'correct'):'wrong');
  document.querySelectorAll('.answer-button').forEach(b=>{b.disabled=true;if(Number(b.dataset.choice)===q.answer)b.classList.add('correct');else if(Number(b.dataset.choice)===optionIndex)b.classList.add('wrong');});
  state.results[state.index]=correct?'correct':'wrong';trackAnswer(q,correct);
  if(correct)clearMistake(q);else recordMistake(q);
  const final=currentIsFinal(),delta=state.freePlay?0:ARCADE.correctPoints(final,Boolean(q.final));
  if(correct){
    state.correct++;state.streak++;state.bestStreak=Math.max(state.bestStreak,state.streak);state.score+=delta;
    const level=ARCADE.comboLevel(state.streak);
    if(!state.freePlay&&level){state.score+=level.bonus;state.streakBonus+=level.bonus;}
    recordArcadeProgress({correct:1,...(state.mode==='fast'?{fastCorrect:1}:{}),...(final?{finalCorrect:1}:{})},state.streak);
  }else{state.wrong++;state.streak=0;state.score-=state.freePlay?0:state.mode==='fast'?5:10;}
  const feedback=$('answerFeedback'),bonus=correct&&!state.freePlay?delta+(ARCADE.comboLevel(state.streak)?.bonus||0):0;
  feedback.textContent=correct?(state.freePlay?'Doğru cevap':`Doğru cevap · +${bonus} puan`):(state.freePlay?'Yanlış cevap':`Yanlış cevap · −${state.mode==='fast'?5:10} puan`);
  feedback.classList.remove('hidden');feedback.classList.toggle('feedback-wrong',!correct);
  $('roundScore').innerHTML=roundScoreHtml();scheduleNext(state.mode==='fast'?320:1200);updateJokerBar();updateArcadeStatus();
}
function resolveQuestion(kind){
  if(state.locked)return;
  state.locked=true;stopTimer();stopSpeech();state.results[state.index]='pass';state.streak=0;updateArcadeStatus();
  document.querySelectorAll('.answer-button').forEach(b=>b.disabled=true);
  const question=currentQuestion();trackAnswer(question,false);
  if(kind!=='joker'){state.passed++;recordMistake(question);}
  scheduleNext(1200);updateJokerBar();
}
function finishGame(){
  savePerformance();stopTimer();stopFastClock();clearTimeout(state.nextTimer);state.nextTimer=null;stopSpeech();stopBackgroundMusic();
  document.body.classList.remove('in-game','fast-mode','final-round');
  recordArcadeProgress({games:1});
  const playedDifficulty=state.difficulty,storyResult=state.story?completeStoryChapter():null;
  endStoryRun();renderStoryResult(storyResult);
  const dailyResult=state.mode==='daily'?completeDaily():null,previous=totalScore();
  const gain=state.mode==='story'?state.score+(storyResult?.bonus||0):state.mode==='fast'?Math.max(0,state.score):(dailyResult?.bonus||0);
  const updated=Math.max(0,previous+gain);
  if(state.mode==='story'||state.mode==='fast'||dailyResult)localStorage.setItem('harfharf-total',updated);
  updateTotal();$('gameScreen').classList.add('hidden');$('resultScreen').classList.remove('hidden');
  $('correctCount').textContent=state.correct;$('wrongCount').textContent=state.wrong;$('passCount').textContent=state.passed;
  $('resultScoreLabel').textContent=state.freePlay?'DOĞRU CEVAP':'OYUN SKORU';
  $('resultEarned').innerHTML=dailyResult?`✦ <b>+${dailyResult.bonus} puan</b> günlük bonus • 🔥 ${dailyResult.streak} gün seri${dailyResult.jokers.length?` • 🃏 +1 ${jokerLabel(dailyResult.jokers[0])}`:''}`:state.mode==='review'?`✦ <b>Tekrar</b> • doğru bildiklerin listeden çıktı • kalan ${readMistakes().length}`:state.freePlay?'✦ <b>Serbest oyun</b> • puan değişmedi':`✦ <b id="earnedText">${Math.max(0,state.score).toLocaleString('tr-TR')} puan</b> eklendi`;
  if(state.mode==='story'||state.mode==='fast'){const history=readHistory();history.unshift({date:new Date().toISOString(),score:state.score,correct:state.correct,wrong:state.wrong,passed:state.passed,difficulty:playedDifficulty,category:state.selectionLabels.length?state.selectionLabels.join(' · '):THEMES[state.theme].label});localStorage.setItem('harfharf-history',JSON.stringify(history.slice(0,200)));}
  bumpStats({games:1,correct:state.correct,...(state.questions.length&&state.correct===state.questions.length?{perfect:1}:{}),...(state.mode==='free'?{free:1}:{}),...(state.mode==='review'?{review:1}:{}),...(state.mode==='daily'?{daily:1}:{})});
  const unlocked=REWARDS.filter(reward=>previous<reward.points&&updated>=reward.points),newAchievements=checkAchievements(),unlockEl=$('resultUnlock'),unlockLines=[unlocked.length?`🎁 Yeni ödül açıldı: ${unlocked.map(reward=>reward.title).join(', ')}`:'',newAchievements.length?`🏆 Yeni kazanım: ${newAchievements.map(item=>item.title).join(', ')}`:''].filter(Boolean);
  unlockEl.textContent=unlockLines.join(' • ');unlockEl.classList.toggle('hidden',!unlockLines.length);
  const milestones=SCORE_MILESTONES.filter(points=>previous<points&&updated>=points);
  if(state.streakBonus&&!state.freePlay)$('resultEarned').innerHTML+=` · Kombo bonusu: +${state.streakBonus} puan`;
  renderResultScreen(previous,updated);
  showResultCelebration(unlocked,newAchievements,milestones);
}
function showResultCelebration(rewards,achievements,milestones){
  if(!rewards.length&&!achievements.length&&!milestones.length)return;
  const overlay=$('celebrationOverlay'),items=[
    ...rewards.map(item=>({icon:item.icon,title:item.title,detail:`${formatPoints(item.points)} puan ödülü`})),
    ...achievements.map(item=>({icon:item.icon,title:item.title,detail:'Yeni kazanım'})),
  ];
  $('celebrationEyebrow').textContent=rewards.length?'ÖDÜL KAZANDIN':achievements.length?'YENİ KAZANIM':'PUAN HEDEFİNE ULAŞTIN';
  $('celebrationTitle').textContent=rewards.length?'Harika iş çıkardın!':achievements.length?'Başarın kutlu olsun!':'Yeni bir zirve!';
  $('celebrationSubtitle').textContent=milestones.length?`${milestones.map(formatPoints).join(' · ')} genel puan eşiğini geçtin.`:'Emeklerin yeni içeriklerin kilidini açtı.';
  $('celebrationItems').innerHTML=items.map((item,index)=>`<article class="celebration-item" style="--item-index:${index}"><span>${item.icon}</span><div><strong>${escapeHtml(item.title)}</strong><small>${escapeHtml(item.detail)}</small></div><b>✓</b></article>`).join('');
  $('.celebration-confetti').innerHTML=Array.from({length:46},(_,index)=>`<i style="--confetti-x:${(index*37)%100}%;--confetti-delay:${(index%13)*-0.17}s;--confetti-speed:${2.8+(index%7)*.28}s;--confetti-drift:${(index%2?1:-1)*(5+(index*7)%17)}vw;--confetti-turn:${(index*53)%300}deg;--confetti-hue:${(index*41)%360}deg"></i>`).join('');
  overlay.classList.remove('hidden');overlay.setAttribute('aria-hidden','false');
  requestAnimationFrame(()=>overlay.classList.add('is-visible'));
  $('celebrationClose').focus();
}
function closeResultCelebration(){const overlay=$('celebrationOverlay');if(!overlay||overlay.classList.contains('hidden'))return;overlay.classList.remove('is-visible');overlay.setAttribute('aria-hidden','true');setTimeout(()=>overlay.classList.add('hidden'),220);}
$('celebrationClose').addEventListener('click',closeResultCelebration);
$('celebrationDone').addEventListener('click',closeResultCelebration);
$('celebrationOverlay').addEventListener('click',event=>{if(event.target===$('celebrationOverlay'))closeResultCelebration();});
function renderResultScreen(previousTotal,total){
  const shownQuestions=state.mode==='fast'?state.questions.slice(0,state.results.length):state.questions;
  const questionCount=shownQuestions.length||1;
  const ratio=state.correct/questionCount,accuracy=Math.round(ratio*100),tiers=[[.86,'Efsane bir tur!','Alfabeye hükmettin. Harflerin hepsi senden yana.'],[.62,'Harika iş!','Güçlü bir performans; zirveye çok az kaldı.'],[.41,'İyi bir tur','Sağlam bir temel attın, bir sonraki turda daha da iyisi gelir.'],[0,'Bir dahakine!','Her tur yeni bir şey öğretir. Tekrar dene, harfler seni bekliyor.']],[,title,subtitle]=tiers.find(([min])=>ratio>=min);
  $('resultTitle').textContent=title;$('resultSubtitle').textContent=subtitle;$('resultAccuracy').textContent=`%${accuracy} isabet`;
  $('resultCategory').textContent=(state.selectionLabels.length?state.selectionLabels.join(' · '):THEMES[state.theme].label).toLocaleUpperCase('tr-TR');
  $('resultLetters').innerHTML=shownQuestions.map((item,index)=>`<span class="${state.results?.[index]||'pass'}" style="--i:${index}">${escapeHtml(item.letter||ALPHABET[index]||'?')}</span>`).join('');
  $('arcadeResult').textContent=`En yüksek kombo: ${state.bestStreak||0}${state.mode==='fast'?` · ${state.results.length} cevap`:''}`;
  const ring=$('resultRing'),circumference=2*Math.PI*86;ring.style.strokeDasharray=String(circumference);ring.style.transition='none';ring.style.strokeDashoffset=String(circumference);void ring.getBoundingClientRect();ring.style.transition='';requestAnimationFrame(()=>{ring.style.strokeDashoffset=String(circumference*(1-ratio));});
  const animateNumber=(el,from,to)=>{const start=performance.now(),duration=1100;const step=now=>{const t=Math.min(1,(now-start)/duration),eased=1-Math.pow(1-t,3);el.textContent=Math.round(from+(to-from)*eased).toLocaleString('tr-TR');if(t<1)requestAnimationFrame(step);};requestAnimationFrame(step);};
  animateNumber($('finalScore'),0,state.freePlay?state.correct:state.score);animateNumber($('resultTotal'),previousTotal,total);
  $('replayButton').classList.toggle('hidden',state.mode==='fast'?false:state.mode==='review'?!readMistakes().length:state.mode==='daily'||!state.selectionPath.length);
}
$('replayButton').addEventListener('click',()=>state.mode==='fast'?startFast():state.mode==='review'?startReview():startSelectedGame(categoryNodes(state.selectionPath)));
async function playNarration(data,signal,done=()=>{},failed=()=>{},started=()=>{}){
  if(signal.aborted)return;
  const context=state.countdownAudioContext;
  if(context){
    try{
      if(context.state!=='running'&&context.state!=='closed')await context.resume();
      if(signal.aborted)return;
      const buffer=await context.decodeAudioData(data.slice(0));
      if(signal.aborted)return;
      const source=context.createBufferSource();source.buffer=buffer;source.connect(context.destination);
      state.narrationSource=source;
    source.onended=()=>{try{source.disconnect();}catch{}if(state.narrationSource===source)state.narrationSource=null;if(!signal.aborted)done();};
      source.start();started();return;
    }catch(error){if(signal.aborted)return;console.warn('Web Audio playback unavailable; using ElevenLabs audio element:',error);}
  }
  const url=URL.createObjectURL(new Blob([data],{type:'audio/mpeg'}));
  const audio=new Audio(url);audio.preload='auto';audio.playsInline=true;state.audio=audio;
  audio.onended=()=>{URL.revokeObjectURL(url);if(!signal.aborted)done();};
  audio.onerror=()=>{URL.revokeObjectURL(url);if(!signal.aborted)failed();};
  signal.addEventListener('abort',()=>{audio.pause();URL.revokeObjectURL(url);},{once:true});
  try{await audio.play();if(!signal.aborted)started();}catch(error){URL.revokeObjectURL(url);throw error;}
}
function playBrowserNarration(text,signal,done=()=>{},failed=()=>{},started=()=>{}){
  if(!('speechSynthesis' in window)||!('SpeechSynthesisUtterance' in window)){failed();return;}
  try{
    window.speechSynthesis.cancel();window.speechSynthesis.resume();
    const utterance=new SpeechSynthesisUtterance(text);
    utterance.lang='tr-TR';utterance.rate=0.96;
    const voice=window.speechSynthesis.getVoices().find(item=>item.lang?.toLocaleLowerCase('tr').startsWith('tr'));
    if(voice)utterance.voice=voice;
    utterance.onstart=()=>{if(!signal.aborted)started();};
    utterance.onend=()=>{if(!signal.aborted)done();};
    utterance.onerror=()=>{if(!signal.aborted)failed();};
    signal.addEventListener('abort',()=>{try{window.speechSynthesis.cancel();}catch{}},{once:true});
    window.speechSynthesis.speak(utterance);
  }catch{failed();}
}
async function announceQuestion(text,{startWithNarration=false}={}){
  clearTimeout(state.narrationWatchdog);clearTimeout(state.narrationStartWatchdog);
  const token=++state.questionToken;
  state.speechController?.abort();
  const controller=new AbortController(),signal=controller.signal;
  state.speechController=controller;
  if(startWithNarration){
    $('skipNarration').classList.add('hidden');
    $('narrationStatus').classList.remove('hidden');
  }else{
    $('skipNarration').classList.remove('hidden');
    $('narrationStatus').classList.add('hidden');
  }
  prepareCountdownAudio();
  let settled=false,fallbackStarted=false;
  const active=()=>!settled&&token===state.questionToken&&!state.locked&&!signal.aborted;
  const done=(cancelAudio=false)=>{
    if(!active())return;
    settled=true;clearTimeout(state.narrationWatchdog);clearTimeout(state.narrationStartWatchdog);
    state.narrationWatchdog=null;state.narrationStartWatchdog=null;
    $('skipNarration').classList.add('hidden');
    $('narrationStatus').classList.add('hidden');
    try{if(cancelAudio)stopSpeech();}finally{beginQuestionTimer();}
  };
  const started=()=>{
    if(!active())return;
    clearTimeout(state.narrationStartWatchdog);
    if(startWithNarration){
      $('narrationStatus').classList.add('hidden');
      beginQuestionTimer();
    }
  };
  const fallback=(notice='')=>{
    if(!active()||fallbackStarted)return;
    fallbackStarted=true;
    clearTimeout(state.narrationStartWatchdog);
    if('speechSynthesis' in window&&'SpeechSynthesisUtterance' in window){
      if(!startWithNarration&&!state.ttsNoticeShown){toast(notice?notice+' Cihazın Türkçe sesi deneniyor.':'Sunucu sesine ulaşılamadı; cihazın Türkçe sesi deneniyor.');state.ttsNoticeShown=true;}
      state.narrationStartWatchdog=setTimeout(()=>done(true),2500);
      playBrowserNarration(text,signal,()=>done(),()=>done(true),started);return;
    }
    if(!startWithNarration&&!state.ttsNoticeShown){toast(notice||'Seslendirme açılamadı; yarışma süreyle devam ediyor.');state.ttsNoticeShown=true;}
    done();
  };
  // Neither Web Audio nor browser speech reliably emits an end event on every device.
  // Bound the whole narration, including playback, so the round can always continue.
  const watchdogMs=Math.min(25000,Math.max(10000,7000+text.length*65));
  state.narrationWatchdog=setTimeout(()=>{
    if(!active())return;
    if(!startWithNarration)toast('Seslendirme tamamlanamadı; soru süresi başlatıldı.');
    done(true);
  },watchdogMs);
  const requestController=new AbortController();
  const abortRequest=()=>requestController.abort();
  signal.addEventListener('abort',abortRequest,{once:true});
  const requestTimeout=setTimeout(abortRequest,6000);
  let data,notice='';
  try{
    const response=await fetch('/api/tts',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text,voice:currentNarratorVoice(),pack:selectedNarratorPack(),mood:selectedMood()}),signal:requestController.signal});
    if(!response.ok){
      try{notice=(await response.json()).error||'';}catch{}
      throw new Error('Seslendirme isteği başarısız.');
    }
    data=await response.arrayBuffer();
  }catch{
    fallback(notice);return;
  }finally{
    clearTimeout(requestTimeout);signal.removeEventListener('abort',abortRequest);
  }
  if(!active())return;
  const playback=new AbortController();
  signal.addEventListener('abort',()=>playback.abort(),{once:true});
  const failed=()=>{playback.abort();fallback();};
  state.narrationStartWatchdog=setTimeout(failed,2500);
  try{await playNarration(data,playback.signal,()=>done(),failed,started);}
  catch{failed();}
}
function beginQuestionTimer(duration=activeSpeed()){
  if(state.timerActive||state.locked)return;
  if(document.hidden){state.pausedTimerRemaining=duration;return;}
  document.querySelectorAll('.answer-button:not(.eliminated)').forEach(button=>button.disabled=false);
  startTimer(duration);
}
async function speak(text,pack=selectedNarratorPack(),mood=selectedMood(),voice=currentNarratorVoice()){
  prepareCountdownAudio();
  const controller=new AbortController();state.speechController?.abort();state.speechController=controller;
  try{const response=await fetch('/api/tts',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text,voice,pack,mood}),signal:controller.signal});if(!response.ok){let msg='Seslendirme kullanılamıyor.';try{const err=await response.json();if(err?.error)msg=err.error;}catch{}throw new Error(msg);}await playNarration(await response.arrayBuffer(),controller.signal);}
  catch(error){if(error.name!=='AbortError'){if('speechSynthesis' in window&&'SpeechSynthesisUtterance' in window)playBrowserNarration(text,controller.signal,()=>{},()=>toast('Seslendirme kullanılamıyor.'));else toast(error?.message||'Seslendirme kullanılamıyor.');}}
}
function stopSpeech(){
  clearTimeout(state.narrationWatchdog);clearTimeout(state.narrationStartWatchdog);
  $('skipNarration').classList.add('hidden');$('narrationStatus').classList.add('hidden');
  state.narrationWatchdog=null;state.narrationStartWatchdog=null;state.questionToken++;
  state.speechController?.abort();state.speechController=null;
  if(state.narrationSource){
    const source=state.narrationSource;state.narrationSource=null;source.onended=null;
    try{source.stop();}catch{}
    try{source.disconnect();}catch{}
  }
  if(state.audio){try{state.audio.pause();}catch{}state.audio=null;}
}
$('skipNarration').addEventListener('click',()=>{
  if(state.locked||state.timerActive)return;
  stopSpeech();beginQuestionTimer();
});
function escapeHtml(value){return value.replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));}
function toggleSound(){state.muted=!state.muted;if(state.muted){radioPlayer.audio?.pause();stopSpeech();state.menuAudio?.pause();}else if(state.menuMusicActive)state.menuAudio?.play().catch(()=>{});syncBackgroundMusic();syncAudioUi();if(state.muted){if(!$('gameScreen').classList.contains('hidden')&&!state.locked&&state.mode!=='fast')beginQuestionTimer();}toast(state.muted?'Seslendirme kapatıldı':'Seslendirme açıldı');}
function toast(text){const el=$('toast');el.textContent=text;el.classList.remove('hidden');setTimeout(()=>el.classList.add('hidden'),1500);}
$('againButton').addEventListener('click',()=>{$('resultScreen').classList.add('hidden');$('setupScreen').classList.remove('hidden');setActiveLobbyTab('navHome');state.theme='general';applyTheme();document.body.classList.remove('in-game');playZenoHomeMusic();window.scrollTo(0,0);});
$('soundToggle').addEventListener('click',toggleSound);
$('gameSoundToggle').addEventListener('click',toggleSound);
$('quitButton').addEventListener('click',()=>{
  stopTimer();stopFastClock();clearTimeout(state.nextTimer);state.gameId++;stopSpeech();stopBackgroundMusic();
  document.body.classList.remove('in-game','fast-mode','final-round');
  if(state.story){openStory();return;}
  $('gameScreen').classList.add('hidden');$('selectionScreen').classList.add('hidden');$('setupScreen').classList.remove('hidden');
  playZenoHomeMusic();window.scrollTo(0,0);
});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!$('celebrationOverlay').classList.contains('hidden')){closeResultCelebration();return;}if(event.key==='Escape'&&!$('storySheet').classList.contains('hidden')){closeStorySheet();return;}if(state.musicIntroActive&&event.key==='Escape'){cancelMusicIntro();return;}if($('gameScreen').classList.contains('hidden')||state.locked)return;if(event.key>='1'&&event.key<='5'){const button=$('answers').children[Number(event.key)-1];button?.click();}if(event.key==='Escape')$('quitButton').click();});
/* Kazanımlar */
const STATS_KEY='harfharf-stats',ACH_KEY='harfharf-ach';
function readStats(){try{const stats=JSON.parse(localStorage.getItem(STATS_KEY)||'{}');return stats&&typeof stats==='object'?stats:{};}catch{return{};}}
function bumpStats(delta){const stats=readStats();Object.entries(delta).forEach(([key,value])=>{stats[key]=(stats[key]||0)+value;});localStorage.setItem(STATS_KEY,JSON.stringify(stats));}
const worldChapters=worldId=>STORY_CHAPTERS.filter(chapter=>chapter.stage.path[0]===worldId);
const ACHIEVEMENTS=[
  {id:'chapters-1',icon:'🚩',title:'İlk Adım',description:'Harf Yolu’nda ilk bölümü geç.',target:1,value:c=>c.cleared},
  {id:'chapters-10',icon:'🛣️',title:'Yola Koyuldun',description:'Harf Yolu’nda 10 bölüm geç.',target:10,value:c=>c.cleared},
  {id:'chapters-half',icon:'🧭',title:'Yolun Yarısı',description:'Harf Yolu’nun yarısını tamamla.',target:Math.ceil(STORY_CHAPTERS.length/2),value:c=>c.cleared},
  {id:'chapters-all',icon:'🏁',title:'Harf Yolu Şampiyonu',description:'Harf Yolu’ndaki bütün bölümleri geç.',target:STORY_CHAPTERS.length,value:c=>c.cleared},
  {id:'stars-10',icon:'⭐',title:'Yıldız Avcısı',description:'Harf Yolu’nda 10 yıldız topla.',target:10,value:c=>c.stars},
  {id:'stars-50',icon:'🌟',title:'Yıldız Koleksiyoncusu',description:'Harf Yolu’nda 50 yıldız topla.',target:50,value:c=>c.stars},
  {id:'stars-all',icon:'💫',title:'Kusursuz Yol',description:'Harf Yolu’ndaki tüm yıldızları topla.',target:STORY_CHAPTERS.length*3,value:c=>c.stars},
  {id:'world-general',icon:'🌐',title:'Genel Kültür Ustası',description:'Genel Kültür dünyasındaki bölümleri geç.',target:worldChapters('general').length,value:c=>c.world('general')},
  {id:'world-media',icon:'🎬',title:'Beyaz Perde Gurusu',description:'Dizi & Film dünyasındaki bütün bölümleri geç.',target:worldChapters('media').length,value:c=>c.world('media')},
  {id:'world-knowledge',icon:'🧠',title:'Bilgi Avcısı',description:'Tarih, coğrafya ve bilim bölümlerini geç.',target:worldChapters('knowledge').length,value:c=>c.world('knowledge')},
  {id:'world-sport',icon:'🏆',title:'Saha Efsanesi',description:'Spor Dünyası’ndaki bölümleri geç.',target:worldChapters('sport').length,value:c=>c.world('sport')},
  {id:'perfect',icon:'💯',title:'Kusursuz Tur',description:'Herhangi bir oyunda bütün soruları doğru bil.',target:1,value:c=>c.stats.perfect||0},
  {id:'correct-100',icon:'🎯',title:'Keskin Nişancı',description:'Toplam 100 doğru cevap ver.',target:100,value:c=>c.stats.correct||0},
  {id:'correct-500',icon:'🔥',title:'Bilgi Kaynağı',description:'Toplam 500 doğru cevap ver.',target:500,value:c=>c.stats.correct||0},
  {id:'correct-1000',icon:'👑',title:'Alfabe Efendisi',description:'Toplam 1.000 doğru cevap ver.',target:1000,value:c=>c.stats.correct||0},
  {id:'games-10',icon:'🎮',title:'Alışkanlık Oldu',description:'10 oyun tamamla.',target:10,value:c=>Math.max(c.stats.games||0,c.history)},
  {id:'daily-1',icon:'📅',title:'Günün Oyuncusu',description:'Günün Meydan Okuması’nı bir kez tamamla.',target:1,value:c=>Math.max(c.stats.daily||0,c.dailyDays)},
  {id:'streak-3',icon:'🔥',title:'Seri Başladı',description:'Günlük meydan okumada 3 gün üst üste seri yap.',target:3,value:c=>c.daily.best||0},
  {id:'streak-7',icon:'☄️',title:'Haftalık Seri',description:'Günlük meydan okumada 7 gün üst üste seri yap.',target:7,value:c=>c.daily.best||0},
  {id:'jokers-10',icon:'🃏',title:'Joker Ustası',description:'Toplam 10 joker kullan.',target:10,value:c=>c.stats.jokers||0},
  {id:'free-5',icon:'🗺️',title:'Gezgin',description:'Kategorilerde 5 serbest oyun oyna.',target:5,value:c=>c.stats.free||0},
  {id:'review-3',icon:'🧩',title:'Hatalardan Öğren',description:'Yanlışlarım tekrarını 3 kez tamamla.',target:3,value:c=>c.stats.review||0},
  {id:'points-1000',icon:'💰',title:'Puan Avcısı',description:'1.000 genel puana ulaş.',target:1000,value:c=>c.total},
  {id:'points-3000',icon:'💎',title:'Zirve Yolcusu',description:'3.000 genel puana ulaş.',target:3000,value:c=>c.total},
];
function achievementContext(){
  const progress=readStory(),daily=readDaily();
  return{progress,stats:readStats(),daily,total:totalScore(),history:readHistory().length,dailyDays:Object.keys(daily.days||{}).length,
    cleared:STORY_CHAPTERS.filter(chapter=>chapterCleared(progress,chapter)).length,stars:STORY_CHAPTERS.reduce((sum,chapter)=>sum+chapterStars(progress,chapter),0),
    world:worldId=>worldChapters(worldId).filter(chapter=>chapterCleared(progress,chapter)).length};
}
const achievementStates=()=>{const context=achievementContext();return ACHIEVEMENTS.map(item=>{const value=Math.min(item.target,item.value(context));return{...item,current:value,done:value>=item.target};});};
function readAchievementIds(){try{const ids=JSON.parse(localStorage.getItem(ACH_KEY)||'null');return Array.isArray(ids)?ids:null;}catch{return null;}}
function checkAchievements(){
  const states=achievementStates(),known=readAchievementIds(),done=states.filter(item=>item.done);
  localStorage.setItem(ACH_KEY,JSON.stringify(done.map(item=>item.id)));
  return known?done.filter(item=>!known.includes(item.id)):[];
}
function renderAchievements(){
  const list=$('achievementsList');if(!list)return;
  const states=achievementStates(),doneCount=states.filter(item=>item.done).length,tones=['tone-emerald','tone-rose','tone-cyan','tone-violet','tone-gold'];
  $('achCount').textContent=`${doneCount}/${states.length}`;$('achTotal').textContent=`${doneCount} / ${states.length}`;$('achBar').style.width=`${doneCount/states.length*100}%`;
  $('achHint').textContent=doneCount===states.length?'Tüm kazanımlar tamamlandı!':`${states.length-doneCount} kazanım kaldı`;
  list.innerHTML=[...states].sort((a,b)=>Number(b.done)-Number(a.done)||b.current/b.target-a.current/a.target).map((item,idx)=>`<article class="hub-item zeno-squircle-card ${item.done?tones[idx%tones.length]:'tone-sapphire'} ${item.done?'unlocked':'locked'}"><span class="hub-item-icon">${item.done?item.icon:ICON_LOCK}</span><div class="hub-item-copy"><strong>${item.title}</strong><small>${item.description}</small><div class="hub-bar"><i style="width:${item.current/item.target*100}%"></i></div></div><div class="hub-item-side"><b>${formatPoints(item.current)}/${formatPoints(item.target)}</b><small>${item.done?'KAZANILDI ✓':'DEVAM EDİYOR'}</small></div></article>`).join('');
}
function applyRewardsTab(){
  const tab=state.rewardsTab==='achievements'?'achievements':'rewards',isAch=tab==='achievements';
  document.querySelectorAll('#rewardsTabs button').forEach(button=>button.classList.toggle('active',button.dataset.tab===tab));
  $('rewardsList').classList.toggle('hidden',isAch);$('achievementsList').classList.toggle('hidden',!isAch);
  $('rewardFilters').classList.toggle('hidden',isAch);
  $('rewardViewControls').classList.toggle('hidden',isAch);
  $('rewardsHero').classList.toggle('hidden',isAch);$('achievementsHero').classList.toggle('hidden',!isAch);
  $('rewardsNote').classList.toggle('hidden',isAch);
}
document.querySelectorAll('#rewardsTabs button').forEach(button=>button.addEventListener('click',()=>{state.rewardsTab=button.dataset.tab;applyRewardsTab();window.scrollTo(0,0);}));
if(readAchievementIds()===null)checkAchievements();

/* Ayarlar: ek tercihler */
function syncSettingsExtras(){
  applyProfile();
  syncPromoUI();
  const volume=Math.round(musicVolume()*100);
  $('musicVolume').value=volume;$('musicVolumeValue').textContent=`%${volume}`;$('musicVolume').style.setProperty('--fill',`${volume}%`);
  document.querySelectorAll('#ttsGroup button').forEach(button=>button.classList.toggle('active',(button.dataset.tts==='on')===ttsEnabled()));
  document.querySelectorAll('#motionGroup button').forEach(button=>button.classList.toggle('active',(button.dataset.motion==='reduce')===reduceMotion()));
  const active=activeBackdropTheme(),total=totalScore();
  $('themeGroup').innerHTML=REWARDS.filter(reward=>reward.theme).map(reward=>{const open=rewardAvailable(reward);return `<button type="button" class="${reward.theme===active?'active':''}${open?'':' locked'}" data-theme="${reward.theme}"${open?'':' disabled'}>${open?`${reward.icon} `:''}${reward.title}${open?'':` · ${formatPoints(reward.points)}`}</button>`;}).join('');
  $('themeGroup').querySelectorAll('button:not([disabled])').forEach(button=>button.addEventListener('click',()=>{toggleBackdrop(button.dataset.theme);syncSettingsExtras();}));
  const stats=readStats(),mistakes=readMistakes().length;
  $('dataSummary').innerHTML=`<span><b>${formatPoints(Math.max(stats.games||0,readHistory().length))}</b>Oyun</span><span><b>${formatPoints(stats.correct||0)}</b>Doğru</span><span><b>${formatPoints(total)}</b>Puan</span><span><b>${mistakes}</b>Yanlış</span>`;
  $('clearMistakesBtn').disabled=!mistakes;
}
function syncPromoUI(){
  const active=promoActive();
  $('promoCodeStatus').textContent=active?'Kullanılan kod: ZENO2027 · Etkin; tüm bölümler ve özellikler açık.':'Kodunu girerek oyunun tüm bölümlerini ve özelliklerini aç.';
  $('removePromoCodeBtn').classList.toggle('hidden',!active);
}
function refreshPromoAccess(){
  syncPromoUI();syncRewardPerks();applyBackdrop();updateTotal();renderRewards();syncSettingsExtras();
}
$('applyPromoCodeBtn').addEventListener('click',()=>{
  const entered=$('promoCodeInput').value.trim();
  if(entered.toLowerCase()!=='zeno2027'){
    $('promoCodeStatus').textContent=`Girilen kod: ${entered||'—'} · Geçersiz.`;
    toast('Promosyon kodu geçersiz.');
    return;
  }
  localStorage.setItem(PROMO_KEY,'zeno2027');
  $('promoCodeInput').value='';
  refreshPromoAccess();
});
$('promoCodeInput').addEventListener('keydown',event=>{if(event.key==='Enter')$('applyPromoCodeBtn').click();});
$('removePromoCodeBtn').addEventListener('click',()=>{
  localStorage.removeItem(PROMO_KEY);
  refreshPromoAccess();
  toast('Promosyon kodu silindi. Kaydedilmiş ilerlemen kaldığı yerden devam ediyor.');
});
$('avatarPicker').innerHTML=['',...AVATARS].map(avatar=>`<button type="button" data-avatar="${avatar}" aria-label="${avatar?`Avatar ${avatar}`:'Varsayılan avatar'}">${avatar||'👤'}</button>`).join('');
$('avatarPicker').querySelectorAll('button').forEach(button=>button.addEventListener('click',()=>saveProfile({avatar:button.dataset.avatar})));
$('profileName').addEventListener('input',event=>saveProfile({name:event.target.value.slice(0,14)}));
applyProfile();
$('musicVolume').addEventListener('input',event=>{
  const value=Number(event.target.value)/100;localStorage.setItem(MUSIC_VOL_KEY,String(value));$('musicVolumeValue').textContent=`%${event.target.value}`;event.target.style.setProperty('--fill',`${event.target.value}%`);
  if(state.menuAudio&&!state.muted)state.menuAudio.volume=.34*value;
  if(state.backgroundAudio)setGameMusicVolume(state.backgroundAudio,(state.musicIntroActive?.38:.2)*value);
});
document.querySelectorAll('#ttsGroup button').forEach(button=>button.addEventListener('click',()=>{const on=button.dataset.tts==='on';on?localStorage.removeItem(TTS_KEY):localStorage.setItem(TTS_KEY,'0');syncSettingsExtras();}));
document.querySelectorAll('#motionGroup button').forEach(button=>button.addEventListener('click',()=>{const reduce=button.dataset.motion==='reduce';reduce?localStorage.setItem(MOTION_KEY,'1'):localStorage.removeItem(MOTION_KEY);applyMotionPref();syncSettingsExtras();}));
$('clearMistakesBtn').addEventListener('click',()=>{if(!readMistakes().length)return;if(!confirm('Yanlışlarım listesi temizlensin mi?'))return;localStorage.removeItem('harfharf-mistakes');syncSettingsExtras();toast('Yanlışlarım temizlendi');});
$('resetProgressBtn').addEventListener('click',()=>{
  if(!confirm('Tüm ilerlemen silinecek: Harf Yolu, puanlar, ödüller, kazanımlar, jokerler ve geçmiş. Bu işlem geri alınamaz. Devam edilsin mi?'))return;
  ['harfharf-total','harfharf-history','harfharf-story','harfharf-mistakes','harfharf-jokers','harfharf-daily',ARCADE_TASK_KEY,NARRATOR_PACK_KEY,MOOD_KEY,STATS_KEY,ACH_KEY,PERFORMANCE_KEY,RADIO_KEY,MUSIC_PACK_KEY,BACKDROP_KEY,OPENING_KEY,PROMO_KEY].forEach(key=>localStorage.removeItem(key));
  location.reload();
});
function initializeOpeningScreen(){
  const screen=$('openingScreen'),progress=$('openingProgress'),percent=$('openingPercent'),status=$('openingStatus');
  if(!screen||!progress){document.body.classList.remove('opening-active');playZenoHomeMusic();return;}
  screen.dataset.theme=activeBackdropTheme();
  const background=[document.querySelector('.topbar'),document.querySelector('main')].filter(Boolean);
  background.forEach(element=>{element.inert=true;});
  const setProgress=value=>{
    progress.style.setProperty('--loading-progress',value+'%');
    progress.setAttribute('aria-valuenow',String(value));
    if(percent)percent.textContent=value+'%';
  };
  setProgress(70);
  let finished=false,timeout;
  const finish=()=>{
    if(finished)return;
    finished=true;clearTimeout(timeout);window.removeEventListener('load',finish);
    setProgress(100);if(status)status.textContent='Hazır';
    const delay=Math.max(0,350-performance.now());
    setTimeout(()=>{
      screen.classList.add('opening-finished');
      setTimeout(()=>{
        screen.hidden=true;document.body.classList.remove('opening-active');
        background.forEach(element=>{element.inert=false;});
        playZenoHomeMusic();
      },200);
    },delay);
  };
  timeout=setTimeout(finish,4000);
  if(document.readyState==='complete')finish();
  else window.addEventListener('load',finish,{once:true});
}
initializeOpeningScreen();
