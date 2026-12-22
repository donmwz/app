import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFileSync } from 'node:fs';

// Exercise the real game handlers with a minimal DOM and a controlled clock.
function createGame({ fetchImpl = () => new Promise(() => {}), speech = false, mobile = false } = {}) {
  class Element {
    constructor() {
      const classes = new Set();
      this.classList = {
        add: (...names) => names.forEach(name => classes.add(name)),
        remove: (...names) => names.forEach(name => classes.delete(name)),
        contains: name => classes.has(name),
        toggle: (name, force = !classes.has(name)) => {
          if (force) classes.add(name); else classes.delete(name);
          return force;
        },
      };
      this.dataset = {};
      this.style = { setProperty() {} };
      this.children = [];
      this.textContent = '';
      this.disabled = false;
      this.listeners = {};
    }
    addEventListener(type, callback) { this.listeners[type] = callback; }
    click() { if (!this.disabled) this.listeners.click?.({ target: this }); }
    setAttribute() {}
    append(...items) { this.children.push(...items); }
    replaceChildren(...items) { this.children = items; }
    querySelector() { return new Element(); }
    querySelectorAll(selector) {
      if (selector !== '[data-claim]') return [];
      this.claimButtons = [...(this.innerHTML || '').matchAll(/data-claim="([^"]+)"/g)].map(match => {
        const button = new Element();
        button.dataset.claim = match[1];
        return button;
      });
      return this.claimButtons;
    }
    getBoundingClientRect() { return { width: 0, height: 0 }; }
    focus() {}
    scrollIntoView() {}
  }
  const elements = new Map(), storage = new Map();
  const element = id => {
    if (!elements.has(id)) {
      const node = new Element();
      if (['storyScreen','gameScreen','selectionScreen','resultScreen','skipNarration','narrationStatus'].includes(id)) node.classList.add('hidden');
      elements.set(id, node);
    }
    return elements.get(id);
  };
  const document = {
    body: new Element(), readyState: 'complete',
    getElementById: element, querySelector: () => new Element(),
    querySelectorAll: () => [], createElement: () => new Element(),
    addEventListener() {},
  };
  let timer = 0;
  const timeouts = new Map();
  const context = vm.createContext({
    document, console, Date, Math, JSON, AbortController, URL, Blob,
    performance, fetch: (url, options) => url === '/api/tts' ? fetchImpl(url, options) : new Promise(() => {}),
    localStorage: {
      getItem: key => storage.get(key) ?? null,
      setItem: (key, value) => storage.set(key, String(value)),
      removeItem: key => storage.delete(key),
    },
    setTimeout: (fn, ms) => { const id = ++timer; timeouts.set(id, { fn, ms }); return id; },
    clearTimeout: id => timeouts.delete(id),
    setInterval: () => ++timer, clearInterval() {},
    requestAnimationFrame() {}, cancelAnimationFrame() {},
    matchMedia: query => ({ matches: query.includes('max-width') ? mobile : true }),
    addEventListener() {}, removeEventListener() {}, scrollTo() {},
    Audio: class { play() { return Promise.resolve(); } pause() {} },
    Option: class { constructor(text, value) { this.textContent = text; this.value = value; } },
  });
  context.window = context;
  if (speech) {
    context.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; } };
    context.speechSynthesis = { cancel() {}, resume() {}, getVoices: () => [], speak() {} };
  }
  const run = source => vm.runInContext(source, context);
  run(readFileSync(new URL('../arcade-rules.js', import.meta.url), 'utf8'));
  run(readFileSync(new URL('../client.js', import.meta.url), 'utf8'));
  const fireTimeout = id => {
    const task = timeouts.get(id);
    assert.ok(task, 'Zaman aşımı kayıtlı olmalı');
    timeouts.delete(id);
    task.fn();
  };
  return { run, storage, element, timeouts, fireTimeout };
}

test('gerçek cevap işleyicisi kombo, final ve görev ilerlemesini işler', () => {
  const { run, storage } = createGame();
  run("state.muted=true;state.mode='story';state.freePlay=false;state.gameOpeningReady=true;startGame()");
  for (let i = 0; i < 3; i++) {
    run("answer(currentQuestion().answer,{disabled:false});");
    if (i < 2) run("state.index++;renderQuestion();");
  }
  assert.equal(run('state.score'), 35);
  assert.equal(run('state.streak'), 3);
  run("state.index=26;renderQuestion();answer(currentQuestion().answer,{disabled:false});");
  assert.equal(run('state.score'), 60);
  assert.equal(run('state.streak'), 4);
  const tasks = JSON.parse(storage.get('harfharf-arcade-tasks'));
  assert.equal(tasks.metrics.correct, 4);
  assert.equal(tasks.metrics.bestCombo, 4);
  assert.equal(tasks.metrics.finalCorrect, 1);
  run("state.index=27;renderQuestion();answer(-1,{disabled:false});");
  assert.equal(run('state.streak'), 0);
});

test('hızlı tur ortak süreyi kullanır ve son on saniyeyi final sayar', () => {
  const { run, storage } = createGame();
  run("state.muted=true;state.mode='fast';state.freePlay=false;state.gameOpeningReady=true;startGame()");
  assert.ok(run('fastRemaining()') > 59000);
  run("state.fastDeadline=Date.now()+9000;drawFastClock();answer(currentQuestion().answer,{disabled:false});");
  assert.equal(run('state.score'), 20);
  assert.equal(run('state.correct'), 1);
  assert.equal(JSON.parse(storage.get('harfharf-arcade-tasks')).metrics.fastCorrect, 1);
  run("state.fastDeadline=Date.now()-1;drawFastClock();");
  assert.equal(run('state.fastTimer'), null);
  assert.equal(storage.get('harfharf-total'), '20');
  assert.equal(JSON.parse(storage.get('harfharf-arcade-tasks')).metrics.games, 1);
});

test('günlük görev ödülü yalnızca bir kez alınabilir', () => {
  const { run, storage, element } = createGame();
  run("writeArcadeTasks({day:dateKey(),metrics:{correct:100,games:10,bestCombo:20,fastCorrect:10,finalCorrect:10},claimed:[]});renderArcadeTasks();");
  const button = element('dailyTaskList').claimButtons[0];
  const reward = run(`ARCADE.dailyTasks(dateKey()).find(task=>task.id==='${button.dataset.claim}').reward`);
  button.click();
  assert.equal(storage.get('harfharf-total'), String(reward));
  button.click();
  assert.equal(storage.get('harfharf-total'), String(reward));
});

test('yanıt vermeyen ses isteği oyunu kilitlemez', () => {
  let requestSignal;
  const { run, fireTimeout } = createGame({
    fetchImpl: (_url, options) => {
      requestSignal = options.signal;
      return new Promise(() => {});
    },
  });
  run("state.locked=false;announceQuestion('Örnek soru');");
  assert.equal(run('state.timerActive'), undefined);
  fireTimeout(run('state.narrationWatchdog'));
  assert.equal(run('state.timerActive'), true);
  assert.equal(requestSignal.aborted, true);
});

test('cihaz sesi başlamazsa süre otomatik başlar', async () => {
  const { run, fireTimeout } = createGame({
    fetchImpl: async () => { throw new Error('offline'); },
    speech: true,
  });
  await run("state.locked=false;announceQuestion('Örnek soru');");
  fireTimeout(run('state.narrationStartWatchdog'));
  assert.equal(run('state.timerActive'), true);
  assert.equal(run('state.speechController'), null);
});

test('ses çalıp bitiş olayı gelmezse süre yine başlar', async () => {
  const { run, fireTimeout } = createGame({
    fetchImpl: async () => ({ ok: true, arrayBuffer: async () => new ArrayBuffer(8) }),
  });
  await run("state.locked=false;announceQuestion('Örnek soru');");
  fireTimeout(run('state.narrationWatchdog'));
  assert.equal(run('state.timerActive'), true);
});

test('normal ses bitişi süreyi bir kez başlatır', async () => {
  const { run, timeouts } = createGame({
    fetchImpl: async () => ({ ok: true, arrayBuffer: async () => new ArrayBuffer(8) }),
  });
  await run("state.locked=false;announceQuestion('Örnek soru');");
  const watchdog = run('state.narrationWatchdog');
  run('state.audio.onended()');
  assert.equal(run('state.timerActive'), true);
  assert.equal(timeouts.has(watchdog), false);
});

test('seslendirmeyi geçmek beklemeyi iptal eder', () => {
  const { run, element } = createGame();
  run("state.locked=false;announceQuestion('Örnek soru');");
  element('skipNarration').click();
  assert.equal(run('state.timerActive'), true);
  assert.equal(run('state.speechController'), null);
});

test('eski ses zaman aşımı yeni soruyu başlatmaz', () => {
  const { run, timeouts } = createGame();
  run("state.locked=false;announceQuestion('İlk soru');");
  const oldCallback = timeouts.get(run('state.narrationWatchdog')).fn;
  run("announceQuestion('İkinci soru');");
  oldCallback();
  assert.equal(run('state.timerActive'), undefined);
});

test('mobilde ses başlar başlamaz sayaç çalışır ve geç düğmesi gizlidir', async () => {
  const { run, element } = createGame({
    mobile: true,
    fetchImpl: async () => ({ ok: true, arrayBuffer: async () => new ArrayBuffer(8) }),
  });
  run("state.muted=false;state.locked=false;renderQuestion();");
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(run('state.timerActive'), true);
  assert.equal(element('skipNarration').classList.contains('hidden'), true);
  assert.equal(element('narrationStatus').classList.contains('hidden'), true);
  // Sesin bitiş olayı henüz gönderilmedi.
  assert.ok(run('state.audio'));
});

test('mobilde ses açılamazsa süre yine başlar', async () => {
  const { run, fireTimeout } = createGame({
    mobile: true, speech: true,
    fetchImpl: async () => { throw new Error('offline'); },
  });
  run("state.muted=false;state.locked=false;renderQuestion();");
  await new Promise(resolve => setImmediate(resolve));
  fireTimeout(run('state.narrationStartWatchdog'));
  assert.equal(run('state.timerActive'), true);
});
