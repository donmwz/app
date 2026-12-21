// Shared, deterministic rules for the browser and the Node test suite.
(() => {
  const comboLevels = Object.freeze([
    { min: 3, name: 'Alev', bonus: 5 },
    { min: 5, name: 'Seri', bonus: 8 },
    { min: 8, name: 'Fırtına', bonus: 12 },
    { min: 12, name: 'Zirve', bonus: 15 },
  ]);
  const tasks = Object.freeze([
    { id: 'correct', title: '10 doğru cevap ver', metric: 'correct', target: 10, reward: 20 },
    { id: 'games', title: '2 yarışma tamamla', metric: 'games', target: 2, reward: 25 },
    { id: 'combo', title: '5 cevaplık kombo yap', metric: 'bestCombo', target: 5, reward: 25 },
    { id: 'fast', title: 'Hızlı turda 5 doğru yap', metric: 'fastCorrect', target: 5, reward: 25 },
    { id: 'final', title: 'Finalde 3 doğru yap', metric: 'finalCorrect', target: 3, reward: 20 },
    { id: 'correct20', title: '20 doğru cevap ver', metric: 'correct', target: 20, reward: 35 },
  ]);
  function comboLevel(streak) {
    return [...comboLevels].reverse().find(level => streak >= level.min) || null;
  }
  function dailyTasks(day) {
    // A stable shuffle for each local calendar date.
    let seed = [...day].reduce((n, c) => (Math.imul(n, 31) + c.charCodeAt(0)) >>> 0, 7);
    const shuffled = [...tasks];
    for (let i = shuffled.length - 1; i > 0; i--) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const j = Math.floor(seed / 4294967296 * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled.slice(0, 3);
  }
  function isFinal(mode, index, count, remainingMs = Infinity) {
    if (mode === 'review') return false;
    return mode === 'fast' ? remainingMs > 0 && remainingMs <= 10000 : count >= 3 && index >= count - 3;
  }
  function correctPoints(final, special = false) {
    return special ? 30 : final ? 20 : 10;
  }
  globalThis.ZenoArcadeRules = Object.freeze({ comboLevels, comboLevel, dailyTasks, isFinal, correctPoints, fastDuration: 60000 });
})();
