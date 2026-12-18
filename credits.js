(() => {
  const dialog = document.getElementById('creditsCinema');
  const stage = document.getElementById('creditsStage');
  const roll = stage?.querySelector('.credits-roll');
  const open = document.getElementById('openCredits');
  if (!dialog || !roll || !open) return;
  let frame = 0, last = 0, distance = 0, finishTimer = 0;
  let creditsAudio = null, pausedTracks = [];
  function startCreditsMusic() {
    if (typeof state === 'undefined' || state.muted) return;
    const tracks = [state.menuAudio, state.backgroundAudio,
      typeof radioPlayer !== 'undefined' ? radioPlayer.audio : null];
    pausedTracks = [...new Set(tracks.filter(audio => audio && !audio.paused))];
    pausedTracks.forEach(audio => audio.pause());
    creditsAudio = new Audio('/music/zeno/End.mp3');
    creditsAudio.loop = true;
    creditsAudio.volume = .3 * (typeof musicVolume === 'function' ? musicVolume() : 1);
    creditsAudio.play().catch(() => {
      if (!dialog.open) return;
      pausedTracks.forEach(audio => audio.play().catch(() => {}));
      pausedTracks = [];
    });
  }
  function stopCreditsMusic() {
    if (creditsAudio) {
      creditsAudio.pause();
      creditsAudio.currentTime = 0;
      creditsAudio = null;
    }
    if (typeof state !== 'undefined' && !state.muted) {
      pausedTracks.forEach(audio => audio.play().catch(() => {}));
    }
    pausedTracks = [];
  }
  function tick(now) {
    if (!dialog.open) return;
    if (last) distance += Math.min(now - last, 100) * 0.042;
    last = now;
    const y = stage.clientHeight + 20 - distance;
    roll.style.transform = 'translateY(' + y + 'px)';
    if (y < -roll.offsetHeight - 20) {
      finishTimer = setTimeout(() => { if (dialog.open) dialog.close(); }, 1200);
      return;
    }
    frame = requestAnimationFrame(tick);
  }
  open.addEventListener('click', () => {
    dialog.showModal();
    startCreditsMusic();
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches || document.body.classList.contains('reduce-motion');
    dialog.classList.toggle('manual', reduced);
    distance = 0;
    last = 0;
    stage.scrollTop = 0;
    if (reduced) {
      stage.tabIndex = 0;
      roll.style.transform = '';
    } else {
      stage.removeAttribute('tabindex');
      roll.style.transform = 'translateY(' + (stage.clientHeight + 20) + 'px)';
      frame = requestAnimationFrame(tick);
    }
  });
  document.getElementById('closeCredits').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    cancelAnimationFrame(frame);
    clearTimeout(finishTimer);
    stopCreditsMusic();
    roll.style.transform = '';
    open.focus();
  });
})();
