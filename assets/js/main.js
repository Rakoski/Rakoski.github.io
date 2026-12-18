'use strict';

(function () {
  const root = document.documentElement;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lang = () => (window.I18N ? window.I18N.lang : 'en');
  const pt = () => lang() === 'pt-br';
  const sleep = ms => new Promise(r => setTimeout(r, ms));

  /* ------------------------------------------------------------------
     Boot · tiny prompt in the top-left corner
     ------------------------------------------------------------------ */

  const BOOT = {
    en: {
      ask: 'INITIATE SYSTEM?',
      yes: 'YES',
      no: 'NO',
      init: '> INITIATING PORTFOLIO',
      checks: [
        ['LOADING EXPERIENCE', '3 RECORDS'],
        ['MOUNTING PROJECTS', '3 ENTRIES'],
        ['CALIBRATING STACK', 'OK'],
        ['LOCALE', 'EN-US']
      ],
      ready: 'ACCESS GRANTED.',
      hint: 'Y to answer · N if you dare',
      hintBusy: 'Esc to skip',
      skip: 'skip'
    },
    'pt-br': {
      ask: 'INICIAR SISTEMA?',
      yes: 'SIM',
      no: 'NÃO',
      init: '> INICIANDO PORTFÓLIO',
      checks: [
        ['CARREGANDO EXPERIÊNCIA', '3 REGISTROS'],
        ['MONTANDO PROJETOS', '3 ENTRADAS'],
        ['CALIBRANDO STACK', 'OK'],
        ['IDIOMA', 'PT-BR']
      ],
      ready: 'ACESSO LIBERADO.',
      hint: 'S para responder · N se tiver coragem',
      hintBusy: 'Esc para pular',
      skip: 'pular'
    }
  };

  const boot = document.getElementById('boot');
  const screen = document.getElementById('boot-text');
  const hint = document.getElementById('boot-hint');
  const skipBtn = document.getElementById('boot-skip');
  const main = document.getElementById('main');
  const bar = document.getElementById('bar');
  const footer = document.querySelector('.footer');

  let run = 0;
  let done = true;
  let answer = null;

  function node(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }

  function setInert(on) {
    [main, bar, footer].forEach(n => n && (on ? n.setAttribute('inert', '') : n.removeAttribute('inert')));
  }

  async function runBoot() {
    const id = ++run;
    const alive = () => id === run;
    const t = BOOT[lang()] || BOOT.en;
    done = false;
    answer = null;

    root.classList.add('booting');
    boot.classList.remove('is-leaving');
    boot.setAttribute('tabindex', '-1');
    boot.focus({ preventScroll: true });
    setInert(true);
    skipBtn.textContent = t.skip;
    hint.textContent = t.hintBusy;
    screen.textContent = '';

    const cursor = node('span', 'cursor');
    screen.append(cursor);
    const write = (text, cls) => {
      const s = node('span', cls);
      screen.insertBefore(s, cursor);
      if (text) s.textContent = text;
      return s;
    };
    const type = async (target, text, speed) => {
      for (const ch of text) {
        if (!alive()) return;
        target.textContent += ch;
        await sleep(speed + Math.random() * speed * 0.6);
      }
    };
    const erase = async (target, speed) => {
      while (target.textContent.length) {
        if (!alive()) return;
        target.textContent = target.textContent.slice(0, -1);
        await sleep(speed);
      }
    };

    await sleep(700);
    if (!alive()) return;

    await type(write(), t.ask, 45);
    if (!alive()) return;
    write('\n');

    hint.textContent = t.hint;
    const choice = await new Promise(resolve => {
      answer = resolve;
      setTimeout(() => resolve('auto'), 1800);
    });
    answer = null;
    if (!alive()) return;
    hint.textContent = t.hintBusy;

    const reply = write();
    if (choice === 'no') {
      await type(reply, t.no, 90);
      await sleep(500);
      await erase(reply, 80);
      await sleep(150);
    }
    await type(reply, t.yes, 110);
    if (!alive()) return;
    await sleep(450);
    write('\n');

    const init = write();
    await type(init, t.init, 26);
    for (let i = 0; i < 4; i++) {
      if (!alive()) return;
      await sleep(220);
      init.textContent += '.';
    }
    write('\n');

    const width = Math.max(...t.checks.map(c => c[0].length)) + 3;
    for (const [label, val] of t.checks) {
      if (!alive()) return;
      write('[OK] ', 'dim');
      write(label + ' ' + '.'.repeat(width - label.length) + ' ' + val + '\n');
      await sleep(110 + Math.random() * 120);
    }

    const pb = write();
    const cells = 24;
    for (let i = 0; i <= cells; i++) {
      if (!alive()) return;
      pb.textContent = '[' + '#'.repeat(i) + '.'.repeat(cells - i) + '] ' + String(Math.round(i / cells * 100)).padStart(3, ' ') + '%';
      await sleep(22);
    }
    write('\n');
    await sleep(180);
    write(t.ready, 'inv');
    await sleep(750);
    if (!alive()) return;
    finishBoot();
  }

  function finishBoot() {
    if (done) return;
    done = true;
    run++;
    if (answer) { answer('skip'); answer = null; }
    try { sessionStorage.setItem('rakoski.booted', '1'); } catch (_) {}
    boot.classList.add('is-leaving');
    setInert(false);
    setTimeout(() => {
      root.classList.remove('booting');
      boot.classList.remove('is-leaving');
      revealVisible();
    }, 460);
  }

  skipBtn.addEventListener('click', e => { e.stopPropagation(); finishBoot(); });
  boot.addEventListener('click', () => {
    if (done) return;
    if (answer) answer('yes'); else finishBoot();
  });
  document.addEventListener('keydown', e => {
    if (done) return;
    const k = e.key.toLowerCase();
    if (k === 'tab') return;
    e.preventDefault();
    if (k === 'escape') return finishBoot();
    if (answer) {
      if (k === 'n') answer('no');
      else if (['y', 's', 'enter', ' '].includes(k)) answer('yes');
    } else if (k === 'enter' || k === ' ') {
      finishBoot();
    }
  });

  function reboot() {
    window.scrollTo({ top: 0, behavior: 'instant' });
    runBoot();
  }
  document.getElementById('reboot').addEventListener('click', reboot);

  if (root.classList.contains('booting')) runBoot();

  /* ------------------------------------------------------------------
     Status bar: progress, clock, scroll spy, back-to-top
     ------------------------------------------------------------------ */

  const progress = document.getElementById('progress');
  const toTop = document.getElementById('to-top');
  let ticking = false;
  function onScroll() {
    ticking = false;
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.setProperty('--p', max > 0 ? (y / max).toFixed(4) : 0);
    toTop.classList.toggle('show', y > window.innerHeight * 0.9);
  }
  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  const clock = document.getElementById('clock');
  const tickClock = () => {
    const d = new Date();
    clock.textContent = String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  };
  tickClock();
  setInterval(tickClock, 10000);

  const tabs = [...document.querySelectorAll('.bar-tabs a')];
  const targets = tabs.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const spy = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      tabs.forEach(a => {
        const on = a.getAttribute('href') === '#' + entry.target.id;
        a.classList.toggle('active', on);
        if (on) {
          a.setAttribute('aria-current', 'true');
          a.scrollIntoView({ block: 'nearest', inline: 'nearest' });
        } else a.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  targets.forEach(s => spy.observe(s));

  /* ------------------------------------------------------------------
     Live uptime (since the first production commit) + degree progress
     ------------------------------------------------------------------ */

  const uptimeEl = document.getElementById('uptime');
  const since = new Date(2023, 5, 1);
  function tickUptime() {
    const now = new Date();
    let y = now.getFullYear() - since.getFullYear();
    let m = now.getMonth() - since.getMonth();
    let d = now.getDate() - since.getDate();
    if (d < 0) { m -= 1; d += new Date(now.getFullYear(), now.getMonth(), 0).getDate(); }
    if (m < 0) { y -= 1; m += 12; }
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const ss = String(now.getSeconds()).padStart(2, '0');
    uptimeEl.textContent = pt()
      ? `${y} anos, ${m} meses, ${d} dias, ${hh}:${mm}:${ss}`
      : `${y} years, ${m} months, ${d} days, ${hh}:${mm}:${ss}`;
  }
  tickUptime();
  setInterval(tickUptime, 1000);

  const degreeBar = document.getElementById('degree-bar');
  (function () {
    const start = new Date(2023, 1, 1).getTime();
    const end = new Date(2026, 11, 20).getTime();
    const now = Date.now();
    const p = now >= end ? 1 : Math.max(0, Math.min(0.99, (now - start) / (end - start)));
    const cells = 20, full = Math.round(p * cells);
    degreeBar.textContent = '[' + '█'.repeat(full) + '░'.repeat(cells - full) + '] ' + Math.round(p * 100) + '%';
  })();

  /* ------------------------------------------------------------------
     Reveal on scroll + section commands typed as they appear
     ------------------------------------------------------------------ */

  const typedEls = [...document.querySelectorAll('.typed')];
  typedEls.forEach(el => { el.dataset.cmd = el.textContent; });

  async function typeCmd(el) {
    if (reducedMotion || el.dataset.typing) return;
    el.dataset.typing = '1';
    const cmd = el.dataset.cmd;
    el.textContent = '';
    for (const ch of cmd) {
      el.textContent += ch;
      await sleep(22 + Math.random() * 30);
    }
  }

  const revealables = [...document.querySelectorAll('.reveal')];
  function show(n) {
    n.classList.add('in');
    const t = n.querySelector('.typed');
    if (t) typeCmd(t);
  }
  const reveal = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting || root.classList.contains('booting')) return;
      show(entry.target);
      reveal.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });

  function revealVisible() {
    let i = 0;
    revealables.forEach(n => {
      if (n.classList.contains('in')) return;
      const r = n.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.95) {
        n.style.transitionDelay = (Math.min(i++, 8) * 70) + 'ms';
        show(n);
        reveal.unobserve(n);
        setTimeout(() => { n.style.transitionDelay = ''; }, 1400);
      }
    });
  }

  if (reducedMotion) revealables.forEach(n => n.classList.add('in'));
  else revealables.forEach(n => reveal.observe(n));
  if (!root.classList.contains('booting')) requestAnimationFrame(revealVisible);

  /* ------------------------------------------------------------------
     Interactive shell in the contact section
     ------------------------------------------------------------------ */

  const form = document.getElementById('shell-form');
  const input = document.getElementById('shell-in');
  const out = document.getElementById('shell-out');
  const body = document.getElementById('shell-body');
  const history = [];
  let hIdx = 0;

  const LINKS = {
    email: 'mailto:mastrakoski@gmail.com',
    github: 'https://github.com/Rakoski',
    linkedin: 'https://www.linkedin.com/in/mateus-rakoski/',
    cv: 'https://shorturl.at/DqYD3',
    nahero: 'https://nahero.site'
  };
  const SECTIONS = {
    about: 'about', sobre: 'about',
    experience: 'experience', experiencia: 'experience', 'experiência': 'experience', xp: 'experience',
    projects: 'projects', projetos: 'projects',
    stack: 'stack',
    education: 'education', formacao: 'education', 'formação': 'education',
    contact: 'contact', contato: 'contact',
    home: 'top', top: 'top', '~': 'top'
  };

  function print(text, cls) {
    const p = node('p', cls, text);
    out.append(p);
    body.scrollTop = body.scrollHeight;
    return p;
  }

  function help() {
    const rows = pt()
      ? [
          ['help', 'mostra esta ajuda'],
          ['ls', 'lista as seções'],
          ['cd <seção>', 'vai até uma seção (ex: cd projetos)'],
          ['whoami', 'quem é você?'],
          ['email | github | linkedin | cv', 'abre o link'],
          ['lang en | pt', 'troca o idioma'],
          ['date', 'data e hora'],
          ['reboot', 'reinicia o sistema'],
          ['clear', 'limpa o terminal']
        ]
      : [
          ['help', 'show this help'],
          ['ls', 'list sections'],
          ['cd <section>', 'jump to a section (e.g. cd projects)'],
          ['whoami', 'who are you?'],
          ['email | github | linkedin | cv', 'open the link'],
          ['lang en | pt', 'switch language'],
          ['date', 'date and time'],
          ['reboot', 'restart the system'],
          ['clear', 'clear the terminal']
        ];
    const w = Math.max(...rows.map(r => r[0].length)) + 2;
    print(rows.map(r => '  ' + r[0].padEnd(w) + r[1]).join('\n'));
  }

  function go(id) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
  }

  function exec(raw) {
    const line = raw.trim();
    const echo = print('');
    echo.className = 'echo';
    echo.append(node('span', 'ps1', 'visitor@rakoski:~$ '), document.createTextNode(line));
    if (!line) return;

    const [cmd, ...args] = line.split(/\s+/);
    const c = cmd.toLowerCase();
    const arg = (args[0] || '').toLowerCase().replace(/^\.?\/?/, '').replace(/\/$/, '');

    if (c === 'help' || c === 'ajuda' || c === '?') return help();
    if (c === 'clear' || c === 'cls' || c === 'limpar') { out.textContent = ''; return; }
    if (c === 'ls') return print(pt()
      ? 'sobre/  experiencia/  projetos/  stack/  formacao/  contato/'
      : 'about/  experience/  projects/  stack/  education/  contact/', 'hl');
    if (c === 'cd') {
      if (!arg || arg === '~') { go('top'); return print('~'); }
      if (SECTIONS[arg]) { go(SECTIONS[arg]); return print('→ ~/' + arg); }
      return print((pt() ? 'cd: diretório não encontrado: ' : 'cd: no such directory: ') + args[0], 'err');
    }
    if (c === 'whoami') return print(pt()
      ? 'visitante. mas valeu por passar aqui.'
      : 'a visitor. thanks for stopping by.');
    if (LINKS[c]) {
      if (c === 'email') location.href = LINKS.email;
      else window.open(LINKS[c], '_blank', 'noopener');
      return print((pt() ? 'abrindo ' : 'opening ') + LINKS[c].replace('mailto:', '') + ' ...', 'hl');
    }
    if (c === 'lang') {
      if (arg === 'pt' || arg === 'pt-br') { window.I18N.set('pt-br'); return print('idioma: pt-BR', 'hl'); }
      if (arg === 'en') { window.I18N.set('en'); return print('language: en-US', 'hl'); }
      return print('usage: lang en | pt', 'err');
    }
    if (c === 'date') return print(new Date().toLocaleString(pt() ? 'pt-BR' : 'en-US'));
    if (c === 'reboot') { setTimeout(reboot, 300); return print(pt() ? 'reiniciando...' : 'rebooting...', 'hl'); }
    if (c === 'echo') return print(args.join(' '));
    if (c === 'pwd') return print('/home/visitor/rakoski');
    if (c === 'sudo') return print(pt()
      ? 'visitor não está no arquivo sudoers. este incidente será reportado.'
      : 'visitor is not in the sudoers file. this incident will be reported.', 'err');
    if (c === 'rm') return print(pt() ? 'rm: permissão negada. boa tentativa.' : 'rm: permission denied. nice try.', 'err');
    if (c === 'exit' || c === 'logout') return print(pt() ? 'não tem saída. role pra cima.' : 'there is no exit. scroll up.');
    if (c === 'hire' || c === 'contratar') { location.href = LINKS.email; return print(pt() ? 'ótima escolha. abrindo o e-mail...' : 'great choice. opening email...', 'hl'); }

    print((pt() ? 'comando não encontrado: ' : 'command not found: ') + cmd + (pt() ? '. tente "help"' : '. try "help"'), 'err');
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    const v = input.value;
    if (v.trim()) { history.push(v); hIdx = history.length; }
    input.value = '';
    exec(v);
  });
  input.addEventListener('keydown', e => {
    if (e.key === 'ArrowUp' && history.length) {
      e.preventDefault();
      hIdx = Math.max(0, hIdx - 1);
      input.value = history[hIdx];
    } else if (e.key === 'ArrowDown' && history.length) {
      e.preventDefault();
      hIdx = Math.min(history.length, hIdx + 1);
      input.value = history[hIdx] || '';
    }
  });
  document.querySelector('.shell').addEventListener('click', e => {
    if (!e.target.closest('a')) input.focus({ preventScroll: true });
  });

  /* ------------------------------------------------------------------
     90s homepage bits: hit counter, webring, last updated, cursor trail
     ------------------------------------------------------------------ */

  // Honest hit counter: counts this browser's visits, once per session.
  const counterEl = document.getElementById('counter');
  if (counterEl) {
    let visits = 1;
    try {
      visits = parseInt(localStorage.getItem('rakoski.visits') || '0', 10) || 0;
      if (sessionStorage.getItem('rakoski.counted') !== '1') {
        visits += 1;
        localStorage.setItem('rakoski.visits', String(visits));
        sessionStorage.setItem('rakoski.counted', '1');
      }
      visits = Math.max(visits, 1);
    } catch (_) { visits = 1; }
    counterEl.textContent = String(visits).padStart(6, '0');
  }

  const RING = ['https://nahero.site', 'https://divulgaif.com.br', 'https://amaer.com.br', 'https://github.com/Rakoski'];
  const ringBtn = document.getElementById('ring-random');
  if (ringBtn) ringBtn.addEventListener('click', () => {
    window.open(RING[Math.floor(Math.random() * RING.length)], '_blank', 'noopener');
  });

  const updatedEl = document.getElementById('updated');
  function renderUpdated() {
    if (!updatedEl) return;
    const d = new Date(document.lastModified);
    if (isNaN(d)) return;
    updatedEl.dateTime = d.toISOString().slice(0, 10);
    updatedEl.textContent = d.toLocaleDateString(pt() ? 'pt-BR' : 'en-US', { day: '2-digit', month: '2-digit', year: 'numeric' });
  }
  renderUpdated();
  if (window.I18N) window.I18N.onChange(renderUpdated);

  // Sparkle trail behind the mouse (mouse users only, never with reduced motion)
  if (!reducedMotion && window.matchMedia('(pointer: fine)').matches) {
    const chars = ['*', '✦', '+', '·', '✶'];
    let last = 0, live = 0;
    window.addEventListener('pointermove', e => {
      if (root.classList.contains('booting')) return;
      const now = performance.now();
      if (now - last < 45 || live > 24) return;
      last = now;
      const t = document.createElement('span');
      t.className = 'trail';
      t.setAttribute('aria-hidden', 'true');
      t.textContent = chars[(Math.random() * chars.length) | 0];
      t.style.left = (e.clientX + 6) + 'px';
      t.style.top = (e.clientY + 6) + 'px';
      live++;
      t.addEventListener('animationend', () => { t.remove(); live--; });
      document.body.appendChild(t);
    }, { passive: true });
  }
})();
