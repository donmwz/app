import fs from 'node:fs';
const alphabet=[...'ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ'];
const upper=value=>String(value||'').trim().toLocaleUpperCase('tr-TR');
const matches=(value,letter)=>letter==='Ğ'?upper(value).includes('Ğ'):upper(value).startsWith(letter);
const errors=[];
let count=0;
function check(label,letter,text,options,answer){
  count++;
  if(!alphabet.includes(letter)||!String(text||'').trim()||!Array.isArray(options)||options.length!==4||
    new Set(options.map(upper)).size!==4||!options.every(value=>matches(value,letter))||
    !Number.isInteger(answer)||answer<0||answer>=4) errors.push(label+' / '+letter);
}
const dir=new URL('../data/',import.meta.url);
for(const file of fs.readdirSync(dir).filter(name=>name.endsWith('.json')&&!name.includes('.eski.'))){
  const bank=JSON.parse(fs.readFileSync(new URL(file,dir),'utf8'));
  for(const [level,rows] of Object.entries(bank)){
    if(rows.length!==alphabet.length)errors.push(file+' / '+level+' / soru sayısı');
    rows.forEach((q,index)=>{
      const answer=q.secenekler.findIndex(value=>upper(value)===upper(q.dogru_cevap));
      if(q.harf!==alphabet[index])errors.push(file+' / '+level+' / sıra '+index);
      check(file+' / '+level,q.harf,q.soru,q.secenekler,answer);
    });
  }
}
const source=fs.readFileSync(new URL('../client.js',import.meta.url),'utf8');
const literal=source.match(/const QUESTIONS = (\[[\s\S]*?\])\.map\(/)?.[1];
if(!literal)errors.push('client.js / yedek soru seti bulunamadı');
else {
  const rows=Function('return '+literal)();
  rows.forEach(([letter,text,options,answer])=>check('client.js',letter,text,options,answer));
}
if(errors.length){console.error(errors.join('\n'));process.exitCode=1;}
else console.log(count+' soru harf, seçenek ve cevap kontrolünden geçti. Ğ için tüm seçeneklerde ğ bulunması gerekir.');
