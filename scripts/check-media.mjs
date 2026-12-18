import fs from 'node:fs';
const dir = new URL('../data/', import.meta.url);
const files = fs.readdirSync(dir).filter(name => /^(film|dizi).*\.json$/.test(name));
const upper = value => value.trim().toLocaleUpperCase('tr-TR');
const errors = [];
let count = 0;
for (const file of files) {
  const levels = JSON.parse(fs.readFileSync(new URL(file, dir), 'utf8'));
  for (const [level, questions] of Object.entries(levels)) {
    for (const q of questions) {
      count++;
      const answer = upper(q.dogru_cevap);
      if (!(q.harf === 'Ğ' ? answer.includes('Ğ') : answer.startsWith(q.harf)))
        errors.push(file + ' ' + level + ' ' + q.harf + ': harf uyuşmuyor');
      if (!q.soru.trim() || q.secenekler.length !== 4 ||
          new Set(q.secenekler.map(upper)).size !== 4 || !q.secenekler.includes(q.dogru_cevap))
        errors.push(file + ' ' + level + ' ' + q.harf + ': soru veya seçenek hatası');
      if (!q.secenekler.every(value=>q.harf==='Ğ'?upper(value).includes('Ğ'):upper(value).startsWith(q.harf)))
        errors.push(file + ' ' + level + ' ' + q.harf + ': seçenek harfi uyuşmuyor');
    }
  }
}
if (errors.length) { console.error(errors.join('\n')); process.exitCode = 1; }
else console.log(files.length + ' dosyada ' + count + ' soru harf ve seçenek kontrolünden geçti.');
