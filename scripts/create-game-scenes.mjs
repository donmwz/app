import { mkdir, writeFile } from 'node:fs/promises';

const directory = new URL('../assets/game-scenes/', import.meta.url);
await mkdir(directory, { recursive: true });
const range = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
const circle = (x,y,r,fill,extra='') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
const line = (d,stroke='var(--accent)',width=2,extra='') => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const stars = range(55,i=>circle((i*137+39)%780,(i*83+19)%780, i%5===0?2:1,'var(--light)',`opacity="${.2+i%4*.12}"`));
const scenes = {
  general: {
    colors:['#102756','#284e9c','#55dfd2','#b8faff'],
    art:`
      ${circle(405,360,235,'url(#sphere)')}
      <g clip-path="url(#globeClip)" opacity=".68">
        ${range(9,i=>line(`M155 ${155+i*49} Q405 ${225+i*38} 655 ${155+i*49}`))}
        ${range(7,i=>line(`M405 122 Q${110+i*98} 360 405 598`))}
        <path d="M236 219l65-30 49 12 26 33-31 23-13 43-45 17-19-38-38-18zM400 192l64-30 72 37 45 49-43 22-33-16-19 43-49 26-33-42 15-38zM474 330l44 10 23 41-30 58-19 47-35-19-23-63 11-53zM278 353l40 8 25 44-14 66-27 45-24-23-14-74z" fill="var(--accent)" opacity=".7"/>
      </g>
      ${circle(405,360,238,'none','stroke="var(--light)" stroke-width="3" opacity=".65"')}
      <ellipse cx="405" cy="360" rx="310" ry="84" transform="rotate(-25 405 360)" fill="none" stroke="var(--accent)" stroke-width="2" opacity=".55"/>
      ${circle(153,448,8,'var(--light)')}`,
  },
  sport: {
    colors:['#092c38','#176477','#55e3bb','#c2ffdf'],
    art:`
      <path d="M10 417 Q400 159 790 417 L790 635 Q400 425 10 635Z" fill="url(#surface)" stroke="var(--accent)" stroke-width="3"/>
      ${range(8,i=>line(`M10 ${435+i*23} Q400 ${192+i*26} 790 ${435+i*23}`,'var(--light)',1,'opacity=".48"'))}
      ${range(44,i=>circle(20+i*17, 427-110*Math.sin(i/43*Math.PI),2,'var(--light)','opacity=".7"'))}
      <path d="M0 635 Q400 405 800 635 L800 800H0Z" fill="#124842"/>
      ${line('M0 701 Q400 471 800 701 M80 800 L300 586 M720 800 L500 586 M0 761 Q400 570 800 761','var(--accent)',3,'opacity=".7"')}
      ${range(2,i=>`<g transform="translate(${95+i*610} 220)"><path d="M0 170L0 0M-37 0H37" stroke="var(--light)" stroke-width="5"/>${range(5,j=>`<rect x="${-37+j*16}" y="-14" width="12" height="19" rx="3" fill="var(--light)" opacity=".8"/>`)}</g>`)}
      ${circle(548,557,81,'url(#sphere)')}
      <g transform="translate(548 557)" fill="#123b3d" stroke="var(--light)" stroke-width="1.5">
        <path d="M-18-17L12-22 29 3 12 28-19 22-31 1Z M-66-40l22-18 17 9-7 22-25 8z M52-57l20 24-4 24-22 2-14-24z M-41 55l22-18 29 10 4 29-26 5z M53 37l20-18 4 20-16 24-17-5z"/>
      </g>`,
  },
  cinema: {
    colors:['#301126','#713343','#ffad6e','#ffe0a1'],
    art:`
      <path d="M18 70H782V716H18Z" fill="url(#surface)" stroke="var(--accent)" stroke-width="3"/>
      <path d="M67 130H733V584H67Z" fill="#2b1425" stroke="var(--light)" stroke-width="5"/>
      <path d="M67 130H733V584H67Z" fill="url(#sphere)" opacity=".7"/>
      ${range(7,i=>`<path d="M${20+i*16} 75 Q${100+i*14} 280 ${38+i*10} 611 L${18+i*9} 640 Q${65+i*14} 270 ${20+i*16} 75Z" fill="var(--accent)" opacity="${.14+i*.045}"/><path d="M${780-i*16} 75 Q${700-i*14} 280 ${762-i*10} 611 L${782-i*9} 640 Q${735-i*14} 270 ${780-i*16} 75Z" fill="var(--accent)" opacity="${.14+i*.045}"/>`)}
      <g transform="translate(558 541) rotate(-12)">
        ${circle(0,0,112,'url(#sphere)','stroke="var(--light)" stroke-width="4"')}
        ${range(5,i=>{const a=i*2*Math.PI/5;return circle(Math.round(65*Math.cos(a)),Math.round(65*Math.sin(a)),22,'#28162a','stroke="var(--accent)" stroke-width="2"')})}
        ${circle(0,0,12,'var(--light)')}
      </g>
      <path d="M550 645 Q460 705 330 650 T112 673" fill="none" stroke="var(--accent)" stroke-width="19" opacity=".65"/>
      ${line('M75 598H725 M30 660H770','var(--light)',3,'opacity=".45"')}`,
  },
  series: {
    colors:['#211449','#513b85','#bda0ff','#f2d5ff'],
    art:`
      <g transform="rotate(-7 400 380)">
      <rect x="84" y="153" width="630" height="431" rx="49" fill="url(#surface)" stroke="var(--accent)" stroke-width="5"/>
      <rect x="112" y="184" width="511" height="365" rx="34" fill="url(#sphere)" stroke="var(--light)" stroke-width="3"/>
      ${range(25,i=>line(`M130 ${208+i*13} Q370 ${200+i*13} 605 ${208+i*13}`,'var(--light)',1,'opacity=".18"'))}
      <path d="M153 456L245 324 314 391 417 261 585 461Z" fill="var(--accent)" opacity=".45"/>
      ${circle(467,275,35,'var(--light)','opacity=".75"')}
      ${range(3,i=>circle(665,240+i*67,19,'var(--accent)','stroke="var(--light)" stroke-width="2"'))}
      ${line('M209 584L181 627 M581 584L609 627 M154 630H637','var(--accent)',8)}
      ${line('M273 151L211 80 M364 151L420 66','var(--light)',5)}
      </g>`,
  },
  music: {
    colors:['#102241','#234773','#5bd6ff','#c4f5ff'],
    art:`
      <g transform="translate(400 390)">
        ${circle(0,0,224,'url(#surface)','stroke="var(--accent)" stroke-width="3"')}
        ${range(21,i=>circle(0,0,65+i*7,'none','stroke="var(--light)" stroke-width="1" opacity=".28"'))}
        ${circle(0,0,53,'url(#sphere)','stroke="var(--accent)" stroke-width="3"')}
        ${circle(0,0,8,'var(--light)')}
        <path d="M125-198L192-148 80-25" fill="none" stroke="var(--light)" stroke-width="12" stroke-linecap="round"/>
        <rect x="65" y="-44" width="32" height="46" rx="5" transform="rotate(35 80 -25)" fill="var(--accent)"/>
      </g>
      ${range(31,i=>{const h=12+(i*31%89);return `<rect x="${85+i*21}" y="${682-h/2}" width="7" height="${h}" rx="3.5" fill="var(--accent)" opacity=".65"/>`})}`,
  },
  history: {
    colors:['#30223b','#73505a','#f1b477','#ffe1aa'],
    art:`
      ${circle(520,190,98,'var(--light)','opacity=".65"')}
      <path d="M35 635L153 284 647 284 765 635Z" fill="url(#surface)" stroke="var(--accent)" stroke-width="3"/>
      <path d="M100 276L400 105 700 276Z" fill="url(#sphere)" stroke="var(--light)" stroke-width="5"/>
      <path d="M142 262L400 130 658 262Z" fill="none" stroke="var(--accent)" stroke-width="3"/>
      <rect x="100" y="278" width="600" height="31" rx="4" fill="var(--accent)"/>
      ${range(6,i=>`<g transform="translate(${125+i*100} 0)"><path d="M0 323H50L45 587H5Z" fill="url(#sphere)" stroke="var(--light)" stroke-width="2"/>${range(4,j=>line(`M${9+j*10} 335V577`,'var(--light)',1,'opacity=".55"'))}<rect x="-6" y="309" width="62" height="16" rx="3" fill="var(--accent)"/><rect x="-8" y="585" width="66" height="17" rx="3" fill="var(--accent)"/></g>`)}
      ${line('M70 617H730 M45 638H755 M20 663H780','var(--light)',5,'opacity=".7"')}`,
  },
  geography: {
    colors:['#0c2939','#1c5b6c','#7be5be','#d1ffed'],
    art:`
      ${circle(535,186,88,'url(#sphere)')}
      <path d="M0 490L155 287 240 376 370 158 518 350 627 248 800 460V745H0Z" fill="url(#surface)"/>
      <path d="M155 287L108 365 155 338 183 362 201 336Z M370 158L285 307 365 245 415 287 444 265Z M627 248L565 317 624 293 672 326Z" fill="var(--light)" opacity=".8"/>
      ${range(12,i=>line(`M0 ${489+i*17} Q130 ${325+i*21} 249 ${446+i*13} Q380 ${250+i*24} 517 ${419+i*15} Q660 ${320+i*20} 800 ${460+i*17}`,'var(--accent)',1.5,'opacity=".48"'))}
      <g transform="translate(600 586)">
        ${circle(0,0,63,'url(#surface)','stroke="var(--light)" stroke-width="3"')}
        <path d="M0-49L12 0 0 49-12 0Z" fill="var(--accent)"/><path d="M0-49L12 0H0Z" fill="var(--light)"/>
      </g>`,
  },
  science: {
    colors:['#171c42','#343c85','#83b6ff','#e0efff'],
    art:`
      ${circle(400,365,84,'url(#sphere)')}
      <g transform="translate(400 365)" fill="none" stroke="var(--accent)" stroke-width="3">
        ${range(3,i=>`<ellipse rx="270" ry="86" transform="rotate(${i*60-15})"/>`)}
      </g>
      ${range(3,i=>{const a=(i*60-15)*Math.PI/180;return circle(Math.round(400+270*Math.cos(a)),Math.round(365+270*Math.sin(a)),12,'var(--light)')})}
      <g opacity=".4">${range(7,i=>line(`M${100+i*100} 650v100 M70 ${660+i*14}H730`,'var(--accent)',1))}</g>`,
  },
};

function render(scene, mobile) {
  const [dark, mid, accent, light] = scene.colors;
  const width = mobile?600:1600, height = mobile?900:900;
  const placement = mobile?'translate(34 -20) scale(.67)':'translate(900 25) scale(.97)';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" style="--accent:${accent};--light:${light}">
    <defs>
      <linearGradient id="bg" x2=".9" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="${dark}"/><stop offset=".55" stop-color="#0a122d"/><stop offset="1" stop-color="${dark}"/></linearGradient>
      <radialGradient id="glow"><stop stop-color="${mid}" stop-opacity=".9"/><stop offset="1" stop-color="${dark}" stop-opacity="0"/></radialGradient>
      <radialGradient id="sphere" cx=".32" cy=".22" r=".9"><stop stop-color="${light}"/><stop offset=".24" stop-color="${accent}"/><stop offset=".61" stop-color="${mid}"/><stop offset="1" stop-color="${dark}"/></radialGradient>
      <linearGradient id="surface" x2=".75" y2="1"><stop stop-color="${mid}"/><stop offset=".52" stop-color="${dark}"/><stop offset="1" stop-color="#0b1731"/></linearGradient>
      <clipPath id="globeClip"><circle cx="405" cy="360" r="235"/></clipPath>
    </defs>
    <rect width="100%" height="100%" fill="url(#bg)"/>
    <ellipse cx="${mobile?300:1260}" cy="${mobile?230:390}" rx="${mobile?440:650}" ry="500" fill="url(#glow)"/>
    ${mobile?'':`<g transform="translate(-115 465) scale(.46)" opacity=".22">${stars}</g>`}
    <g transform="${placement}">${stars}${scene.art}</g>
    ${mobile?`<linearGradient id="fade" x2="0" y2="1"><stop offset=".25" stop-color="${dark}" stop-opacity="0"/><stop offset=".66" stop-color="#0a122d" stop-opacity=".85"/><stop offset="1" stop-color="#0a122d"/></linearGradient><rect width="100%" height="100%" fill="url(#fade)"/>`:`<linearGradient id="fade"><stop stop-color="#09122c" stop-opacity=".2"/><stop offset=".33" stop-color="#09122c" stop-opacity=".9"/><stop offset=".58" stop-color="#09122c" stop-opacity=".68"/><stop offset=".75" stop-color="#09122c" stop-opacity="0"/></linearGradient><rect width="100%" height="100%" fill="url(#fade)"/>`}
  </svg>`;
}
for (const [name, scene] of Object.entries(scenes)) {
  for (const mobile of [false,true]) {
    await writeFile(new URL(`${name}${mobile?'-mobile':''}.svg`,directory),render(scene,mobile));
  }
}
