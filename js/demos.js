/* coin.elyga.lt interaktyvūs pavyzdžiai. Kiekvienas atitinka vieną PHP pavyzdžių katalogą
   (github.com/Eligijus1/Blockchain_in_PHP, ElygaCoin/1_money_core ... 6_final).
   Viskas vyksta naršyklėje: jokie duomenys niekur nesiunčiami. */
(function () {
  'use strict';

  var E = window.ElygaCoin;
  var LANG = document.documentElement.lang === 'en' ? 'en' : 'lt';
  var NAMES = ['Eligijus', 'Petras', 'Jonas'];
  var ZEROS = 4; // grandinės pavyzdžiuose kasama su 4 nuliais (PHP pavyzdyje 6)

  var T = {
    lt: {
      title: 'Išbandykite',
      from: 'Iš', to: 'Kam', amount: 'Suma', send: 'Pervesti', reset: 'Iš naujo',
      coreOn: 'Serveris įjungtas', coreOff: 'Serveris išjungtas',
      coreRefused: 'wget: nepavyko prisijungti (Connection refused)',
      coreNoFunds: 'nepakanka monetų',
      coreHint: 'Išjunkite serverį ir pabandykite pervesti. Sveiki atvykę į centralizuotus finansus.',
      gStep: 'Apsikeisti gandais', gAuto: 'Paleisti automatiškai', gStop: 'Sustabdyti', gLie: 'Jonas pameluoja',
      gOff: 'išjungti', gOn: 'įjungti', gRounds: 'Apsikeitimų: ',
      gHint: 'Kiekvienas mazgas kaskart paskelbia naują atsitiktinį savo monetų skaičių su didesne versija, kad matytųsi, kaip žinia plinta. Išjunkite vieną mazgą: kiti jį pamirš ir dirbs toliau.',
      gLied: 'Jonas paskelbė, kad Eligijus turi 0 monetų, ir prirašė didesnę versiją. Apsikeiskite gandais: Petras patikės.',
      kGen: 'Sugeneruoti raktų porą', kRegen: 'Nauja raktų pora', kPub: 'Viešasis raktas', kPriv: 'Privatusis raktas',
      kPrivNote: 'lieka šioje naršyklėje, niekam nerodomas', kMsg: 'Žinutė', kSign: 'Pasirašyti', kSig: 'Parašas',
      kV0: 'Pirmiausia sugeneruokite raktų porą.', kV1: 'Raktai yra. Dabar pasirašykite žinutę.',
      kOk: 'Parašas galioja: žinutę pasirašė šio viešojo rakto savininkas ir ji nepakeista.',
      kBad: 'Parašas negalioja: žinutė pakeista po pasirašymo.',
      kHint: 'Pasirašę pakeiskite bent vieną žinutės ženklą.', kBusy: 'Generuojama…',
      noCrypto: 'Ši naršyklė čia neleidžia kurti raktų (tam reikia HTTPS).',
      pMsg: 'Žinutė', pZeros: 'Nulių pradžioje', pMine: 'Kasti', pStop: 'Stabdyti',
      pNonce: 'Nonce', pHash: 'Maiša', pTried: 'Bandymų', pTime: 'Laikas', pRate: 'maišų per sekundę',
      pIdle: 'Paspauskite „Kasti“.', pStopped: 'sustabdyta',
      pHint: 'Šeši nuliai reiškia vidutiniškai apie 17 milijonų bandymų. Kompiuterio ventiliatorius gali turėti savo nuomonę.',
      cBlock: 'Blokas', cPrev: 'Ankstesnė maiša', cNone: '(nėra: pirmasis blokas)', cMessage: 'Žinutė',
      cValid: 'galioja', cInvalid: 'negalioja',
      cWhyPow: 'Nonce nebetinka. Su juo maiša dabar: ',
      cWhyLink: 'Ankstesnė maiša nesutampa su prieš tai esančio bloko maiša.',
      cAdd: 'Pridėti bloką', cNew: 'Naujo bloko žinutė', cNewValue: 'dar vienas blokas',
      cSwap: 'Sukeisti du pirmuosius', cRemine: 'Perkasti sugadintus', cReset: 'Atstatyti',
      cNothing: 'Grandinė galioja, perkasti nėra ko.',
      cRemined: 'Perkasta blokų: {n}, bandymų: {t}, laikas: {s} s.',
      cMined: 'Blokas iškastas: {t} bandymų, {s} s.',
      cHint: 'Pakeiskite bet kurio bloko žinutę arba sukeiskite blokus vietomis. Čia kasama su 4 nuliais, kad nereikėtų laukti; PHP pavyzdyje jų 6.',
      fStarting: 'Generuojami trijų dalyvių raktai ir kasamas pirmasis blokas…',
      fHint: 'Pabandykite pervesti daugiau, nei siuntėjas turi: grandinė su neigiamu likučiu negalioja, todėl blokas atmetamas.',
      fNoFunds: 'siuntėjo likutis taptų neigiamas', fBadSig: 'netinka pervedimo parašas',
      fSig: 'parašas ✔', fGenesis: 'pirmasis blokas', fMining: 'Pasirašoma ir kasama…'
    },
    en: {
      title: 'Try it',
      from: 'From', to: 'To', amount: 'Amount', send: 'Transfer', reset: 'Reset',
      coreOn: 'Server is on', coreOff: 'Server is off',
      coreRefused: 'wget: unable to connect (Connection refused)',
      coreNoFunds: 'not enough coins',
      coreHint: 'Switch the server off and try a transfer. Welcome to centralised finance.',
      gStep: 'Gossip once', gAuto: 'Run automatically', gStop: 'Stop', gLie: 'Jonas lies',
      gOff: 'switch off', gOn: 'switch on', gRounds: 'Rounds: ',
      gHint: 'On every round each node publishes a new random coin count with a higher version, so you can watch news spread. Switch one node off: the others forget it and carry on.',
      gLied: 'Jonas announced that Eligijus has 0 coins and attached a higher version. Gossip once: Petras will believe it.',
      kGen: 'Generate a key pair', kRegen: 'New key pair', kPub: 'Public key', kPriv: 'Private key',
      kPrivNote: 'stays in this browser, shown to nobody', kMsg: 'Message', kSign: 'Sign', kSig: 'Signature',
      kV0: 'Generate a key pair first.', kV1: 'Keys are ready. Now sign the message.',
      kOk: 'Signature is valid: the owner of this public key signed the message and it has not changed.',
      kBad: 'Signature is not valid: the message was changed after signing.',
      kHint: 'After signing, change a single character of the message.', kBusy: 'Generating…',
      noCrypto: 'This browser does not allow creating keys here (HTTPS is required).',
      pMsg: 'Message', pZeros: 'Leading zeros', pMine: 'Mine', pStop: 'Stop',
      pNonce: 'Nonce', pHash: 'Hash', pTried: 'Attempts', pTime: 'Time', pRate: 'hashes per second',
      pIdle: 'Press “Mine”.', pStopped: 'stopped',
      pHint: 'Six zeros means about 17 million attempts on average. Your laptop fan may have an opinion.',
      cBlock: 'Block', cPrev: 'Previous hash', cNone: '(none: the first block)', cMessage: 'Message',
      cValid: 'valid', cInvalid: 'not valid',
      cWhyPow: 'The nonce no longer fits. With it the hash is now: ',
      cWhyLink: 'The previous hash does not match the hash of the block before it.',
      cAdd: 'Add block', cNew: 'New block message', cNewValue: 'one more block',
      cSwap: 'Swap the first two', cRemine: 'Re-mine broken blocks', cReset: 'Reset',
      cNothing: 'The chain is valid, nothing to re-mine.',
      cRemined: 'Blocks re-mined: {n}, attempts: {t}, time: {s} s.',
      cMined: 'Block mined: {t} attempts, {s} s.',
      cHint: 'Change the message of any block, or swap two blocks. Mining here uses 4 zeros so you do not have to wait; the PHP example uses 6.',
      fStarting: 'Generating keys for three participants and mining the first block…',
      fHint: 'Try to send more than the sender has: a chain with a negative balance is not valid, so the block is rejected.',
      fNoFunds: 'the sender balance would become negative', fBadSig: 'the transaction signature does not match',
      fSig: 'signature ✔', fGenesis: 'first block', fMining: 'Signing and mining…'
    }
  }[LANG];

  /* ---------- pagalbinės funkcijos ---------- */

  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    for (var k in attrs || {}) {
      var v = attrs[k];
      if (v === false || v === null || v === undefined) continue;
      if (k === 'class') n.className = v;
      else if (k === 'text') n.textContent = v;
      else if (k.slice(0, 2) === 'on') n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v === true ? '' : v);
    }
    (kids || []).forEach(function (c) {
      if (c !== null && c !== undefined) n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    });
    return n;
  }

  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0'); }
  function secs(ms) { var s = (ms / 1000).toFixed(2); return LANG === 'lt' ? s.replace('.', ',') : s; }
  function short(h) { return h.length > 18 ? h.slice(0, 10) + '…' + h.slice(-6) : h; }
  function fill(text, values) { return text.replace(/\{(\w)\}/g, function (m, k) { return values[k]; }); }

  function field(label, control, cls) {
    return el('label', { class: 'field' + (cls ? ' ' + cls : '') }, [el('span', { text: label }), control]);
  }
  function select(options, selected) {
    return el('select', null, options.map(function (o, i) {
      return el('option', { value: o, selected: i === selected, text: o });
    }));
  }
  function button(text, cls, onclick) {
    return el('button', { type: 'button', class: 'btn btn--small ' + (cls || ''), text: text, onclick: onclick });
  }
  function title() { return el('p', { class: 'demo__title', text: T.title }); }
  function hint(text) { return el('p', { class: 'demo__hint', text: text }); }
  function flash(node) { node.classList.remove('flash'); void node.offsetWidth; node.classList.add('flash'); }

  function hashNode(h, zeros) {
    var z = 0;
    while (z < h.length && h.charAt(z) === '0') z++;
    if (zeros !== undefined) z = Math.min(z, zeros);
    return el('span', { class: 'hash' }, [el('b', { text: h.slice(0, z) }), h.slice(z)]);
  }

  function logLine(term, cmd, out, cls) {
    if (cmd) term.appendChild(el('span', { class: 'cmd', text: '$ ' + cmd + '\n' }));
    term.appendChild(el('span', { class: cls, text: out + '\n' }));
    term.scrollTop = term.scrollHeight;
  }

  /* Kasimas dalimis, kad naršyklė liktų gyva. */
  function mineAsync(data, zeros, onTick, isCancelled) {
    return new Promise(function (resolve) {
      var m = E.miner(data, zeros), t0 = performance.now();
      (function loop() {
        if (isCancelled && isCancelled()) { resolve(null); return; }
        var end = performance.now() + 24, r = null;
        while (!r && performance.now() < end) r = m.step(4000);
        if (r) { r.ms = performance.now() - t0; r.tried = r.nonce + 1; resolve(r); return; }
        if (onTick) onTick(m.tried, performance.now() - t0);
        setTimeout(loop, 0);
      })();
    });
  }

  /* Raktai ir parašai: tas pats, ką daro Pki.php (RSA 2048), tik per naršyklės Web Crypto. */
  var RSA = { name: 'RSASSA-PKCS1-v1_5', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' };
  var subtle = window.crypto && window.crypto.subtle;
  var utf8 = new TextEncoder();

  function b64(buf) {
    var b = new Uint8Array(buf), s = '';
    for (var i = 0; i < b.length; i++) s += String.fromCharCode(b[i]);
    return btoa(s);
  }
  function unb64(s) {
    var bin = atob(s), b = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) b[i] = bin.charCodeAt(i);
    return b;
  }
  function newKeys() {
    return subtle.generateKey(RSA, false, ['sign', 'verify']).then(function (pair) {
      return subtle.exportKey('spki', pair.publicKey).then(function (spki) {
        var body = b64(spki).replace(/(.{64})/g, '$1\n');
        return {
          privateKey: pair.privateKey,
          publicKey: pair.publicKey,
          pem: '-----BEGIN PUBLIC KEY-----\n' + body + (body.slice(-1) === '\n' ? '' : '\n') + '-----END PUBLIC KEY-----\n'
        };
      });
    });
  }
  function sign(keys, message) {
    return subtle.sign(RSA.name, keys.privateKey, utf8.encode(message)).then(b64);
  }
  function verify(keys, message, signature) {
    return subtle.verify(RSA.name, keys.publicKey, unb64(signature), utf8.encode(message));
  }

  /* ---------- 1. Pinigų branduolys ---------- */

  function demoCore(box) {
    var balances, up = true, cards = {};
    var grid = el('div', { class: 'balances' }, NAMES.map(function (n) {
      var sum = el('span', { class: 'balance__sum' });
      var card = el('div', { class: 'balance' }, [el('span', { class: 'balance__name', text: n }), sum]);
      cards[n] = { card: card, sum: sum };
      return card;
    }));
    var from = select(NAMES, 0), to = select(NAMES, 1);
    var amount = el('input', { type: 'number', min: '1', step: '1', value: '5', inputmode: 'numeric' });
    var term = el('pre', { class: 'term', 'aria-live': 'polite' });
    var powerText = el('span', { text: T.coreOn });
    var power = el('input', { type: 'checkbox', checked: true, onchange: function () {
      up = power.checked;
      powerText.textContent = up ? T.coreOn : T.coreOff;
      paint([]);
    } });

    function paint(changed) {
      NAMES.forEach(function (n) {
        cards[n].sum.textContent = up ? fmt(balances[n]) : '?';
        cards[n].card.classList.toggle('is-down', !up);
        if (changed.indexOf(n) >= 0) flash(cards[n].card);
      });
    }
    function reset() { balances = { Eligijus: 1000000, Petras: 0, Jonas: 0 }; term.textContent = ''; paint([]); }

    var form = el('form', { class: 'demo__row', onsubmit: function (ev) {
      ev.preventDefault();
      var f = from.value, t = to.value, a = parseInt(amount.value, 10) || 0;
      var cmd = 'wget -q -O - http://localhost:8000/transfer --post-data "from=' + f + '&to=' + t + '&amount=' + a + '"';
      if (!up) { logLine(term, cmd, T.coreRefused, 'err'); return; }
      if (a < 1 || a > balances[f]) { logLine(term, cmd, '404 Not Found (' + T.coreNoFunds + ')', 'err'); return; }
      balances[f] -= a;
      balances[t] += a;
      logLine(term, cmd, 'OK', 'ok');
      paint([f, t]);
    } }, [
      field(T.from, from), field(T.to, to), field(T.amount, amount),
      el('button', { type: 'submit', class: 'btn btn--small', text: T.send })
    ]);

    box.textContent = '';
    box.appendChild(title());
    box.appendChild(grid);
    box.appendChild(form);
    box.appendChild(el('div', { class: 'demo__row' }, [
      el('label', { class: 'switch' }, [power, powerText]),
      button(T.reset, 'btn--ghost', reset)
    ]));
    box.appendChild(term);
    box.appendChild(hint(T.coreHint));
    reset();
  }

  /* ---------- 2. Gandai tarp mazgų ---------- */

  function demoGossip(box) {
    var nodes, rounds, timer = null, views = [];
    var status = el('p', { class: 'demo__hint' });
    var grid = el('div', { class: 'nodes' });
    var autoBtn = button(T.gAuto, 'btn--ghost', function () { timer ? stop() : start(); });

    function byPort(port) { return nodes[port - 8000]; }
    function bump(n) { // State::updateMine
      var v = n.state[n.port] ? n.state[n.port].version + 1 : 1;
      n.state[n.port] = { user: n.name, coins: Math.floor(Math.random() * 101), version: v };
    }
    function merge(n, state) { // State::update: laimi didesnė versija, savęs mazgas neperrašo
      Object.keys(state).forEach(function (port) {
        if (+port === n.port) return;
        if (!n.state[port] || state[port].version > n.state[port].version) {
          n.state[port] = state[port];
          n.changed[port] = true;
        }
      });
    }
    function boot(n, peer) {
      n.state = {};
      n.changed = {};
      if (peer) n.state[peer.port] = { user: '', coins: '', version: 0 };
      bump(n);
    }
    function reset() {
      stop();
      rounds = 0;
      nodes = NAMES.map(function (name, i) { return { name: name, port: 8000 + i, up: true, state: {}, changed: {} }; });
      nodes.forEach(function (n, i) { boot(n, i ? nodes[i - 1] : null); });
      status.textContent = T.gHint;
      paint();
    }
    function step() {
      rounds++;
      nodes.forEach(function (n) { n.changed = {}; });
      nodes.forEach(function (n) {
        if (!n.up) return;
        Object.keys(n.state).forEach(function (port) {
          if (+port === n.port) return;
          var peer = byPort(+port);
          if (!peer.up) { delete n.state[port]; return; } // kaimynas neatsako: pamirštame
          merge(peer, n.state);
          merge(n, peer.state);
        });
      });
      nodes.forEach(function (n) { if (n.up) bump(n); });
      paint();
      if (timer && rounds >= 60) stop();
    }
    function start() { timer = setInterval(step, 1100); autoBtn.textContent = T.gStop; step(); }
    function stop() { clearInterval(timer); timer = null; autoBtn.textContent = T.gAuto; }
    function lie() {
      var liar = nodes[2], victim = nodes[0];
      if (!liar.up) return;
      var cur = liar.state[victim.port];
      liar.state[victim.port] = { user: victim.name, coins: 0, version: (cur ? cur.version : 0) + 100, lie: true };
      liar.changed = {};
      liar.changed[victim.port] = true;
      status.textContent = T.gLied;
      paint();
    }
    function toggle(n) {
      n.up = !n.up;
      if (n.up) {
        var peer = nodes.filter(function (o) { return o !== n && o.up; })[0];
        boot(n, peer);
      }
      paint();
    }
    function paint() {
      nodes.forEach(function (n, i) {
        var v = views[i];
        v.card.classList.toggle('is-down', !n.up);
        v.power.textContent = n.up ? T.gOff : T.gOn;
        v.rows.textContent = '';
        Object.keys(n.state).sort().forEach(function (port) {
          var d = n.state[port];
          var cls = d.lie ? 'is-lie' : +port === n.port ? 'is-own' : d.version === 0 ? 'is-unknown' : '';
          var row = el('div', { class: cls, text: port + '/' + (d.user || '?') + ' -- v' + d.version + '/' + (d.coins === '' ? '?' : d.coins) + ' coins.' });
          v.rows.appendChild(row);
          if (n.changed[port]) flash(row);
        });
      });
      counter.textContent = T.gRounds + rounds;
    }

    var counter = el('span', { class: 'mono', text: '' });
    nodes = [];
    NAMES.forEach(function (name, i) {
      var rows = el('div', { class: 'node__rows' });
      var power = el('button', { type: 'button', class: 'node__power', onclick: function () { toggle(nodes[i]); } });
      var card = el('div', { class: 'node' }, [
        el('div', { class: 'node__head' }, [el('span', null, [name + ' ', el('small', { text: ':' + (8000 + i) })]), power]),
        rows
      ]);
      views.push({ card: card, rows: rows, power: power });
      grid.appendChild(card);
    });

    box.textContent = '';
    box.appendChild(title());
    box.appendChild(grid);
    box.appendChild(el('div', { class: 'demo__row' }, [
      button(T.gStep, '', step), autoBtn, button(T.gLie, 'btn--danger', lie), button(T.reset, 'btn--ghost', reset)
    ]));
    box.appendChild(el('div', { class: 'demo__row' }, [counter]));
    box.appendChild(status);
    document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); });
    reset();
  }

  /* ---------- 3. Raktai ir parašai ---------- */

  function demoPki(box) {
    var keys = null, signature = null;
    var pub = el('dd', { text: '–' }), priv = el('dd', { text: '–' }), sig = el('dd', { text: '–' });
    var message = el('input', { type: 'text', value: 'Eligijus -> Petras: 5', oninput: check });
    var verdict = el('p', { class: 'verdict', 'aria-live': 'polite' });
    var genBtn = button(T.kGen, '', generate);
    var signBtn = button(T.kSign, '', doSign);

    function say(text, cls) { verdict.textContent = text; verdict.className = 'verdict' + (cls ? ' ' + cls : ''); }
    function generate() {
      if (!subtle) { say(T.noCrypto, 'is-bad'); return; }
      genBtn.disabled = true;
      genBtn.textContent = T.kBusy;
      newKeys().then(function (k) {
        keys = k;
        signature = null;
        pub.textContent = k.pem.split('\n').slice(1, -2).join('');
        priv.textContent = T.kPrivNote;
        sig.textContent = '–';
        genBtn.disabled = false;
        genBtn.textContent = T.kRegen;
        signBtn.disabled = false;
        say(T.kV1);
      });
    }
    function doSign() {
      if (!keys) return;
      sign(keys, message.value).then(function (s) {
        signature = s;
        sig.textContent = s;
        check();
      });
    }
    function check() {
      if (!keys || !signature) return;
      var text = message.value;
      verify(keys, text, signature).then(function (ok) {
        if (text !== message.value) return; // žinutė jau vėl pasikeitė
        say(ok ? T.kOk : T.kBad, ok ? 'is-ok' : 'is-bad');
      });
    }

    signBtn.disabled = true;
    box.textContent = '';
    box.appendChild(title());
    box.appendChild(el('div', { class: 'demo__row demo__row--top' }, [genBtn]));
    box.appendChild(el('dl', { class: 'kv' }, [el('dt', { text: T.kPub }), pub, el('dt', { text: T.kPriv }), priv]));
    box.appendChild(el('div', { class: 'demo__row' }, [field(T.kMsg, message, 'field--grow'), signBtn]));
    box.appendChild(el('dl', { class: 'kv' }, [el('dt', { text: T.kSig }), sig]));
    box.appendChild(verdict);
    box.appendChild(hint(T.kHint));
    say(subtle ? T.kV0 : T.noCrypto, subtle ? '' : 'is-bad');
  }

  /* ---------- 4. Darbo įrodymas ---------- */

  function demoPow(box) {
    var run = 0;
    var message = el('input', { type: 'text', value: 'Hello World' });
    var zeros = select(['1', '2', '3', '4', '5', '6'], 3);
    var out = el('div', { class: 'pow__out', 'aria-live': 'polite' }, [el('span', { text: T.pIdle })]);
    var mineBtn = button(T.pMine, '', start);
    var stopBtn = button(T.pStop, 'btn--ghost', function () { run++; });
    stopBtn.hidden = true;

    function show(nonce, hash, tried, ms, done, note) {
      out.textContent = '';
      out.classList.toggle('is-busy', !done);
      [
        [T.pNonce, document.createTextNode(String(nonce))],
        [T.pHash, done ? hashNode(hash, +zeros.value) : el('span', { class: 'hash', text: hash })],
        [T.pTried, document.createTextNode(fmt(tried) + (note ? ' (' + note + ')' : ''))],
        [T.pTime, document.createTextNode(secs(ms) + ' s' + (done && ms > 20 ? ', ' + fmt(Math.round(tried / ms * 1000)) + ' ' + T.pRate : ''))]
      ].forEach(function (row) {
        out.appendChild(el('div', null, [el('span', { text: row[0] + ': ' }), row[1]]));
      });
    }
    function start() {
      var my = ++run, text = message.value, z = +zeros.value;
      mineBtn.disabled = true;
      stopBtn.hidden = false;
      mineAsync(text, z, function (tried, ms) {
        show(tried - 1, E.hash(text + (tried - 1)), tried, ms, false);
      }, function () { return my !== run; }).then(function (r) {
        mineBtn.disabled = false;
        stopBtn.hidden = true;
        if (r) show(r.nonce, r.hash, r.tried, r.ms, true);
        else out.appendChild(el('div', null, [el('span', { text: T.pStopped })]));
      });
    }

    box.textContent = '';
    box.appendChild(title());
    box.appendChild(el('form', { class: 'demo__row demo__row--top', onsubmit: function (ev) { ev.preventDefault(); if (!mineBtn.disabled) start(); } }, [
      field(T.pMsg, message, 'field--grow'), field(T.pZeros, zeros), mineBtn, stopBtn
    ]));
    box.appendChild(out);
    box.appendChild(hint(T.pHint));
  }

  /* ---------- 5. Blokų grandinė ---------- */

  function demoChain(box) {
    // Trys blokai iš test_blockchain.php; nonce iškasti iš anksto su 4 nuliais.
    var INITIAL = [['Genesis block', 42198], ['another block', 56954], ['yet another one', 59232]];
    var blocks, views, busy = false;
    var list = el('div', { class: 'chain' });
    var validB = el('b');
    var valid = el('p', { class: 'valid' }, ['IS VALID? ', validB]);
    var status = el('p', { class: 'demo__hint', 'aria-live': 'polite', text: T.cHint });
    var newMsg = el('input', { type: 'text', value: T.cNewValue });
    var buttons = [];

    function lock(on) { busy = on; buttons.forEach(function (b) { b.disabled = on; }); }
    function reset() {
      var prev = '';
      blocks = INITIAL.map(function (x) {
        var b = new E.Block(x[0], prev, x[1], E.hash(x[0] + prev + x[1]));
        prev = b.hash;
        return b;
      });
      status.textContent = T.cHint;
      render();
    }
    function render() {
      list.textContent = '';
      views = blocks.map(function (b, i) {
        var v = {
          badge: el('span', { class: 'badge' }),
          prev: el('dd'), nonce: el('dd'), hash: el('dd'),
          why: el('p', { class: 'block__why' })
        };
        var input = el('input', { type: 'text', value: b.message, 'aria-label': T.cMessage + ' ' + i, oninput: function () {
          b.message = input.value;
          refresh();
        } });
        v.card = el('div', { class: 'block' }, [
          el('div', { class: 'block__head' }, [el('span', { text: T.cBlock + ' ' + i }), v.badge]),
          el('dl', null, [
            el('dt', { text: T.cPrev }), v.prev,
            el('dt', { text: T.cMessage }), el('dd', null, [input]),
            el('dt', { text: 'Nonce' }), v.nonce,
            el('dt', { text: T.pHash }), v.hash
          ]),
          v.why
        ]);
        list.appendChild(v.card);
        return v;
      });
      refresh();
    }
    function refresh() {
      var res = E.checkChain(blocks, ZEROS);
      views.forEach(function (v, i) {
        var b = blocks[i], st = res.blocks[i], bad = !st.pow || !st.link;
        v.card.classList.toggle('is-bad', bad);
        v.badge.className = 'badge ' + (bad ? 'badge--bad' : 'badge--ok');
        v.badge.textContent = bad ? T.cInvalid : T.cValid;
        v.prev.textContent = b.previousHash ? short(b.previousHash) : T.cNone;
        v.prev.title = b.previousHash;
        v.prev.classList.toggle('is-bad', !st.link);
        v.nonce.textContent = b.nonce;
        v.hash.textContent = short(b.hash);
        v.hash.title = b.hash;
        v.why.textContent = !st.link ? T.cWhyLink : !st.pow ? T.cWhyPow + short(E.hash(b.data() + b.nonce)) : '';
      });
      valid.classList.toggle('is-bad', !res.valid);
      validB.textContent = res.valid ? 'true' : 'false';
      return res;
    }
    function add() {
      if (busy) return;
      var last = blocks[blocks.length - 1], text = newMsg.value;
      lock(true);
      mineAsync(text + last.hash, ZEROS).then(function (r) {
        blocks.push(new E.Block(text, last.hash, r.nonce, r.hash));
        status.textContent = fill(T.cMined, { t: fmt(r.tried), s: secs(r.ms) });
        lock(false);
        render();
      });
    }
    function swap() {
      if (busy) return;
      var first = blocks[0];
      blocks[0] = blocks[1];
      blocks[1] = first;
      render();
    }
    function remine() {
      if (busy) return;
      var res = E.checkChain(blocks, ZEROS), k = -1;
      res.blocks.some(function (st, i) { if (!st.pow || !st.link) { k = i; return true; } return false; });
      if (k < 0) { status.textContent = T.cNothing; return; }
      lock(true);
      var tried = 0, ms = 0, count = 0;
      (function next(i) {
        if (i >= blocks.length) {
          status.textContent = fill(T.cRemined, { n: count, t: fmt(tried), s: secs(ms) });
          lock(false);
          return;
        }
        var b = blocks[i];
        b.previousHash = i ? blocks[i - 1].hash : '';
        mineAsync(b.data(), ZEROS).then(function (r) {
          b.nonce = r.nonce;
          b.hash = r.hash;
          tried += r.tried;
          ms += r.ms;
          count++;
          refresh();
          next(i + 1);
        });
      })(k);
    }

    buttons = [button(T.cAdd, '', add), button(T.cSwap, 'btn--danger', swap), button(T.cRemine, 'btn--ghost', remine), button(T.cReset, 'btn--ghost', function () { if (!busy) reset(); })];
    box.textContent = '';
    box.appendChild(title());
    box.appendChild(el('form', { class: 'demo__row demo__row--top', onsubmit: function (ev) { ev.preventDefault(); add(); } }, [
      field(T.cNew, newMsg, 'field--grow'), buttons[0], buttons[1], buttons[2], buttons[3]
    ]));
    box.appendChild(list);
    box.appendChild(valid);
    box.appendChild(status);
    reset();
  }

  /* ---------- 6. Viskas kartu: pasirašyti pervedimai grandinėje ---------- */

  function demoFinal(box) {
    var wallets = {}, blocks = [], busy = true, cards = {};
    var grid = el('div', { class: 'balances' }, NAMES.map(function (n) {
      var sum = el('span', { class: 'balance__sum', text: '…' }), id = el('span', { class: 'balance__id', text: '\u00a0' });
      var card = el('div', { class: 'balance' }, [el('span', { class: 'balance__name', text: n }), sum, id]);
      cards[n] = { card: card, sum: sum, id: id };
      return card;
    }));
    var from = select(NAMES, 0), to = select(NAMES, 1);
    var amount = el('input', { type: 'number', min: '1', step: '1', value: '60', inputmode: 'numeric' });
    var sendBtn = el('button', { type: 'submit', class: 'btn btn--small', text: T.send, disabled: true });
    var term = el('pre', { class: 'term', 'aria-live': 'polite' });
    var ledger = el('ol', { class: 'ledger' });

    // Transaction::message()
    function txMessage(tx) { return E.hash((tx.from || '') + tx.to + tx.amount); }
    // Blockchain::computeBalances()
    function computeBalances() {
      var b = {};
      blocks.forEach(function (block, i) {
        var tx = block.tx;
        if (i > 0) b[tx.from] = (b[tx.from] || 0) - tx.amount;
        b[tx.to] = (b[tx.to] || 0) + tx.amount;
      });
      return b;
    }
    // Blockchain::isValid(): darbas, nuorodos, parašai ir neneigiami likučiai
    function validate() {
      for (var i = 0; i < blocks.length; i++) {
        var b = blocks[i];
        if (!E.isValidNonce(txMessage(b.tx) + b.previousHash, b.nonce, ZEROS)) return Promise.resolve('pow');
        if (i && blocks[i - 1].hash !== b.previousHash) return Promise.resolve('link');
      }
      var bal = computeBalances();
      for (var key in bal) if (bal[key] < 0) return Promise.resolve(T.fNoFunds);
      var last = blocks[blocks.length - 1];
      if (blocks.length < 2) return Promise.resolve('');
      return verify(wallets[last.tx.fromName], txMessage(last.tx), last.tx.signature).then(function (ok) {
        return ok ? '' : T.fBadSig;
      });
    }
    function mineBlock(tx) {
      var prev = blocks.length ? blocks[blocks.length - 1].hash : '';
      return mineAsync(txMessage(tx) + prev, ZEROS).then(function (r) {
        return { tx: tx, previousHash: prev, nonce: r.nonce, hash: r.hash, tried: r.tried, ms: r.ms };
      });
    }
    function paint(changed) {
      var bal = computeBalances();
      NAMES.forEach(function (n) {
        var w = wallets[n];
        cards[n].sum.textContent = fmt(bal[w.pem] || 0);
        cards[n].id.textContent = w.pem.substr(72, 7); // kaip PHP: substr($publicKey, 72, 7)
        if (changed && changed.indexOf(n) >= 0) flash(cards[n].card);
      });
      ledger.textContent = '';
      blocks.forEach(function (b, i) {
        ledger.appendChild(el('li', null, [
          el('span', { class: 'ledger__no', text: '#' + i }),
          el('span', { class: 'ledger__tx' }, [(b.tx.fromName || 'NONE') + ' → ' + b.tx.toName + ': ', el('b', { text: fmt(b.tx.amount) })]),
          el('span', { class: 'ledger__hash', title: b.hash, text: short(b.hash) }),
          el('span', { class: 'badge badge--ok', text: i ? T.fSig : T.fGenesis })
        ]));
      });
    }
    function lock(on) { busy = on; sendBtn.disabled = on; }

    function transfer(ev) {
      ev.preventDefault();
      var f = from.value, t = to.value, a = parseInt(amount.value, 10);
      if (busy || !(a >= 1)) return;
      var cmd = './transfer.sh ' + f + ' ' + t + ' ' + a;
      var tx = { from: wallets[f].pem, to: wallets[t].pem, amount: a, fromName: f, toName: t };
      lock(true);
      sign(wallets[f], txMessage(tx)).then(function (s) {
        tx.signature = s;
        return mineBlock(tx);
      }).then(function (block) {
        blocks.push(block);
        return validate().then(function (problem) {
          if (problem) {
            blocks.pop();
            logLine(term, cmd, 'ERROR: New blockchain is not valid. (' + problem + ')', 'err');
            paint();
          } else {
            logLine(term, cmd, 'OK  ' + fill(T.cMined, { t: fmt(block.tried), s: secs(block.ms) }), 'ok');
            paint([f, t]);
          }
          lock(false);
        });
      });
    }

    function init() {
      if (!subtle) { logLine(term, '', T.noCrypto, 'err'); return; }
      logLine(term, '', T.fStarting, 'term__c');
      Promise.all(NAMES.map(newKeys)).then(function (list) {
        NAMES.forEach(function (n, i) { wallets[n] = list[i]; });
        // Block::createGenesis(): pirmasis blokas be siuntėjo, 1 000 000 monetų pirmajam mazgui
        var tx = { from: null, to: wallets.Eligijus.pem, amount: 1000000, fromName: null, toName: 'Eligijus' };
        return sign(wallets.Eligijus, txMessage(tx)).then(function (s) { tx.signature = s; return mineBlock(tx); });
      }).then(function (block) {
        blocks.push(block);
        term.textContent = '';
        ['./gossip.sh Eligijus', './gossip.sh Petras Eligijus', './gossip.sh Jonas Petras'].forEach(function (c) {
          term.appendChild(el('span', { class: 'cmd', text: '$ ' + c + '\n' }));
        });
        paint();
        lock(false);
      });
    }

    box.textContent = '';
    box.appendChild(title());
    box.appendChild(grid);
    box.appendChild(el('form', { class: 'demo__row', onsubmit: transfer }, [
      field(T.from, from), field(T.to, to), field(T.amount, amount), sendBtn
    ]));
    box.appendChild(term);
    box.appendChild(ledger);
    box.appendChild(hint(T.fHint));

    // Raktus generuojame tik tada, kai pavyzdys priartėja prie ekrano.
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        if (entries.some(function (e) { return e.isIntersecting; })) { io.disconnect(); init(); }
      }, { rootMargin: '300px' });
      io.observe(box);
    } else {
      init();
    }
  }

  var DEMOS = { core: demoCore, gossip: demoGossip, pki: demoPki, pow: demoPow, chain: demoChain, final: demoFinal };
  document.querySelectorAll('[data-demo]').forEach(function (box) {
    var make = DEMOS[box.getAttribute('data-demo')];
    if (make && E) make(box);
  });
})();
