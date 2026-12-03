(() => {
  'use strict';

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const $ = (id) => document.getElementById(id);
  const f = (n) => String(Math.round(n * 100) / 100);
  const pt = (r, a) => {
    const t = (a * Math.PI) / 180;
    return [100 + r * Math.sin(t), 100 - r * Math.cos(t)];
  };
  const arc = (r, a1, a2) => {
    const [x1, y1] = pt(r, a1);
    const [x2, y2] = pt(r, a2);
    return `M${f(x1)} ${f(y1)}A${r} ${r} 0 ${a2 - a1 > 180 ? 1 : 0} 1 ${f(x2)} ${f(y2)}`;
  };

  const A0 = -135;
  const SWEEP = 270;
  const MAX = 8;
  const BASE_HEADING = 45;

  const DIALS = [
    { id: 'g-battery', name: 'Body Battery', min: 0, max: 100, minor: 5, major: 10, label: 20, unit: '%', suffix: ' %',
      bands: [[0, 20, 'warn'], [20, 40, 'caution'], [40, 100, 'ok']], rounds: [78, 64, 51, 39, 28, 19, 12, 7, 5] },
    { id: 'g-vo2', name: 'VO2max déclarée', min: 30, max: 90, minor: 2, major: 10, label: 10, unit: 'ML/KG/MIN', suffix: ' ml/kg/min',
      bands: [[40, 60, 'ok'], [60, 75, 'caution'], [75, 90, 'warn']], rounds: [48, 51, 55, 60, 66, 72, 79, 85, 90] },
    { id: 'g-fc', name: 'Fréquence cardiaque de repos', min: 40, max: 120, minor: 2, major: 10, label: 20, unit: 'BPM', suffix: ' battements par minute',
      bands: [[40, 60, 'ok'], [80, 100, 'caution'], [100, 120, 'warn']], rounds: [52, 56, 61, 67, 74, 82, 90, 98, 106] },
    { id: 'g-recup', name: 'Temps de récupération', min: 0, max: 96, minor: 4, major: 12, label: 24, unit: 'HEURES', suffix: ' heures',
      bands: [[0, 24, 'ok'], [48, 72, 'caution'], [72, 96, 'warn']], rounds: [14, 20, 28, 38, 48, 60, 72, 84, 96] },
  ];
  const ROLL = [0, 2, 5, 9, 14, 20, 27, 35, 44];
  const WANDER = [0, 3, 7, 12, 18, 26, 36, 48, 62];

  const LOG = [
    ['Productif', 'ok', 'Séance non commencée. Tous les paramètres sont nominaux.'],
    ['Productif', 'ok', 'Première tournée servie. La Body Battery amorce sa descente. La VO2max déclarée progresse.'],
    ['Pic de forme', 'ok', 'Le membre décrit sa sortie du matin. Les clés ont été remises au comptoir.'],
    ['Maintien', 'ok', 'Le membre évoque un record personnel. Aucun enregistrement ne le confirme.'],
    ['Maintien', 'caution', 'La synchronisation de l’activité est reportée à demain.'],
    ['Non productif', 'caution', 'La montre propose une séance de fractionné à 6 h 30. La proposition est déclinée.'],
    ['Non productif', 'caution', 'Le retour à pied est acté. Le membre s’inscrit à un ultra.'],
    ['Surmenage', 'warn', 'Le cap de retour n’est plus tenu. Le parrain prend le relais.'],
    ['Surmenage', 'warn', 'Plafond de séance atteint. Le membre est raccompagné. Temps de récupération : 96 heures.'],
  ];

  const springs = [];
  const spring = (value) => {
    const s = { cur: value, vel: 0, target: value };
    springs.push(s);
    return s;
  };

  function buildDial(c) {
    const svg = $(c.id);
    if (!svg) return null;
    const ang = (v) => A0 + ((Math.min(c.max, Math.max(c.min, v)) - c.min) / (c.max - c.min)) * SWEEP;
    let h = '<circle class="face" cx="100" cy="100" r="100"/>';
    for (const [a, b, cls] of c.bands) h += `<path class="band band--${cls}" d="${arc(68, ang(a), ang(b))}"/>`;
    for (let v = c.min; v <= c.max; v += c.minor) {
      const major = (v - c.min) % c.major === 0;
      const a = ang(v);
      const [x1, y1] = pt(64, a);
      const [x2, y2] = pt(major ? 52 : 58, a);
      h += `<line class="tick${major ? ' tick--major' : ''}" x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}"/>`;
      if ((v - c.min) % c.label === 0) {
        const [x, y] = pt(83, a);
        h += `<text class="num" x="${f(x)}" y="${f(y)}">${v}</text>`;
      }
    }
    h += `<text class="unit" x="100" y="181">${c.unit}</text>`;
    h += '<rect class="window" x="76" y="133" width="48" height="25" rx="2"/><text class="readout" x="100" y="146"></text>';
    h += '<path class="trend" d="M100 115l5.5 9h-11z"/>';
    h += '<g class="needle"><path d="M100 40l3.2 58-3.2 16-3.2-16z"/></g><circle class="hub" cx="100" cy="100" r="8.5"/>';
    svg.innerHTML = h;
    return {
      c, svg, ang,
      needle: svg.querySelector('.needle'),
      readout: svg.querySelector('.readout'),
      trend: svg.querySelector('.trend'),
      s: spring(c.rounds[0]),
    };
  }

  function buildAttitude() {
    const svg = $('g-assiette');
    if (!svg) return null;
    let h = '<defs><clipPath id="att-clip"><circle cx="100" cy="100" r="88"/></clipPath></defs><circle class="face" cx="100" cy="100" r="100"/>';
    h += '<g clip-path="url(#att-clip)"><g class="horizon"><rect class="sky" x="-200" y="-300" width="600" height="400"/><rect class="ground" x="-200" y="100" width="600" height="400"/><line class="hline" x1="-200" y1="100" x2="400" y2="100"/>';
    for (const p of [10, 20]) {
      const w = p === 10 ? 14 : 26;
      for (const sign of [-1, 1]) {
        const y = 100 + sign * p * 1.7;
        h += `<line class="ladder" x1="${100 - w}" y1="${y}" x2="${100 + w}" y2="${y}"/>`;
      }
    }
    h += '</g></g><circle class="shroud" cx="100" cy="100" r="92"/>';
    for (const a of [-60, -45, -30, -20, -10, 0, 10, 20, 30, 45, 60]) {
      const long = a % 30 === 0;
      const [x1, y1] = pt(98, a);
      const [x2, y2] = pt(long ? 87 : 91, a);
      h += `<line class="banktick" x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}"/>`;
    }
    h += '<g class="bank"><path class="bankptr" d="M100 16l5.5 10h-11z"/></g>';
    h += '<path class="ref" d="M56 100h24l8 9M144 100h-24l-8 9"/><circle class="ref-dot" cx="100" cy="100" r="3"/>';
    svg.innerHTML = h;
    return { svg, horizon: svg.querySelector('.horizon'), bank: svg.querySelector('.bank'), s: spring(0) };
  }

  function buildCompass() {
    const svg = $('g-cap');
    if (!svg) return null;
    const names = ['N', '3', '6', 'E', '12', '15', 'S', '21', '24', 'W', '30', '33'];
    let h = '<circle class="face" cx="100" cy="100" r="100"/><g class="card">';
    for (let a = 0; a < 360; a += 5) {
      const len = a % 30 === 0 ? 13 : a % 10 === 0 ? 9 : 5;
      h += `<line class="tick${a % 30 === 0 ? ' tick--major' : ''}" x1="100" y1="13" x2="100" y2="${13 + len}" transform="rotate(${a} 100 100)"/>`;
      if (a % 30 === 0) h += `<text class="num" x="100" y="41" transform="rotate(${a} 100 100)">${names[a / 30]}</text>`;
    }
    h += '</g><path class="lubber" d="M94 3h12l-6 10z"/>';
    h += '<path class="walker" d="M100 62l15 50-15-11-15 11z"/>';
    svg.innerHTML = h;
    return { svg, card: svg.querySelector('.card'), s: spring(BASE_HEADING) };
  }

  const dials = DIALS.map(buildDial).filter(Boolean);
  const attitude = buildAttitude();
  const compass = buildCompass();
  if (!dials.length || !attitude || !compass) return;

  const lamps = [...document.querySelectorAll('.lamp')];
  const el = {
    statut: $('statut'), journal: $('journal'), compteur: $('compteur'),
    servir: $('servir'), servirLabel: $('servir-label'), raz: $('raz'), tableau: $('tableau'),
  };

  let rounds = 0;
  let wander = 0;
  let testing = false;
  let onScreen = true;
  let raf = 0;
  let last = 0;

  const heading = (v) => String(((Math.round(v) % 360) + 360) % 360).padStart(3, '0') + '°';

  function render() {
    for (const d of dials) {
      d.needle.setAttribute('transform', `rotate(${f(d.ang(d.s.cur))} 100 100)`);
      d.readout.textContent = String(Math.round(Math.min(d.c.max, Math.max(d.c.min, d.s.cur))));
    }
    const roll = attitude.s.cur;
    attitude.horizon.setAttribute('transform', `rotate(${f(roll)} 100 100) translate(0 ${f(roll * 0.35)})`);
    attitude.bank.setAttribute('transform', `rotate(${f(roll)} 100 100)`);
    compass.card.setAttribute('transform', `rotate(${f(-compass.s.cur)} 100 100)`);
  }

  function frame(now) {
    raf = 0;
    const dt = Math.min(0.033, last ? (now - last) / 1000 : 0.016);
    last = now;
    let busy = testing;
    if (wander > 0) {
      compass.s.target = BASE_HEADING + wander * (0.62 * Math.sin(now / 2300) + 0.38 * Math.sin(now / 870 + 1.3));
      busy = true;
    }
    for (const s of springs) {
      const accel = 70 * (s.target - s.cur) - 12 * s.vel;
      s.vel += accel * dt;
      s.cur += s.vel * dt;
      if (Math.abs(s.target - s.cur) > 0.03 || Math.abs(s.vel) > 0.03) busy = true;
    }
    render();
    if (busy && onScreen && !document.hidden) raf = requestAnimationFrame(frame);
    else last = 0;
  }

  function kick() {
    if (reduce.matches) {
      for (const s of springs) { s.cur = s.target; s.vel = 0; }
      compass.s.cur = compass.s.target = BASE_HEADING + wander * 0.5;
      render();
      return;
    }
    if (!raf) raf = requestAnimationFrame(frame);
  }

  function apply(previous) {
    for (const d of dials) {
      const next = d.c.rounds[rounds];
      const before = previous == null ? next : d.c.rounds[previous];
      d.s.target = next;
      d.trend.classList.toggle('is-up', rounds > 0 && next > before);
      d.trend.classList.toggle('is-down', rounds > 0 && next < before);
      d.svg.setAttribute('aria-label', `${d.c.name} : ${next}${d.c.suffix}`);
    }
    attitude.s.target = ROLL[rounds];
    attitude.svg.setAttribute('aria-label', `Assiette du membre : inclinaison de ${ROLL[rounds]} degrés`);
    wander = WANDER[rounds];
    if (!wander) compass.s.target = BASE_HEADING;
    compass.svg.setAttribute('aria-label', rounds < 7 ? `Cap de retour : ${heading(BASE_HEADING)}, écart de ${wander} degrés` : 'Cap de retour : non tenu');
    for (const lamp of lamps) lamp.classList.toggle('is-lit', rounds >= Number(lamp.dataset.from));
    const [label, level, text] = LOG[rounds];
    el.statut.textContent = label;
    el.statut.dataset.level = level;
    el.journal.textContent = text;
    el.compteur.textContent = String(rounds);
    el.servir.disabled = rounds >= MAX;
    el.servirLabel.textContent = rounds >= MAX ? 'Séance terminée' : 'Servir une tournée';
    el.raz.disabled = rounds === 0;
    kick();
  }

  el.servir.addEventListener('click', () => {
    if (rounds >= MAX) return;
    const previous = rounds;
    rounds += 1;
    apply(previous);
    if (rounds >= MAX) el.raz.focus();
  });
  el.raz.addEventListener('click', () => {
    rounds = 0;
    apply(null);
    el.servir.focus();
  });

  document.addEventListener('visibilitychange', () => { if (!document.hidden) kick(); });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      onScreen = entries[0].isIntersecting;
      if (onScreen) kick();
    }).observe(el.tableau);
  }

  apply(null);
  if (!reduce.matches) {
    // Mise sous tension : les aiguilles balaient l'échelle et les voyants s'allument, puis tout revient au repos.
    testing = true;
    for (const d of dials) { d.s.cur = d.c.min; d.s.target = d.c.max; }
    attitude.s.cur = -18;
    compass.s.cur = BASE_HEADING - 120;
    for (const lamp of lamps) lamp.classList.add('is-lit');
    kick();
    window.setTimeout(() => {
      testing = false;
      if (rounds === 0) for (const d of dials) d.s.target = d.c.rounds[0];
      for (const lamp of lamps) lamp.classList.toggle('is-lit', rounds >= Number(lamp.dataset.from));
      kick();
    }, 750);
  } else {
    render();
  }

  // Éclairage du tableau : trois positions.
  const knob = $('eclairage');
  const knobState = $('eclairage-etat');
  if (knob && knobState) {
    const levels = ['plein', 'réduit', 'nuit'];
    let level = 0;
    knob.addEventListener('click', () => {
      level = (level + 1) % levels.length;
      el.tableau.dataset.dim = String(level);
      knobState.textContent = levels[level];
    });
  }

  // Transmission de la page
  const partager = $('partager');
  const partageEtat = $('partage-etat');
  if (partager) {
    partager.addEventListener('click', async () => {
      const url = window.location.href.split('#')[0];
      if (navigator.share) {
        try {
          await navigator.share({ title: 'Garmin AlcoNyme', text: 'La récupération est une discipline collective.', url });
          return;
        } catch (err) {
          if (err && err.name === 'AbortError') return;
        }
      }
      try {
        await navigator.clipboard.writeText(url);
        partageEtat.textContent = 'Adresse copiée.';
      } catch (err) {
        partageEtat.textContent = 'La copie a échoué. Copiez l’adresse depuis la barre du navigateur.';
      }
    });
  }

  // Demande d'admission : aucune donnée ne quitte l'appareil.
  const form = $('formulaire');
  if (form) {
    const prenom = $('f-prenom');
    const vo2 = $('f-vo2');
    const aveu = $('f-aveu');
    const resultat = $('resultat');
    const deposer = $('deposer');
    const deposerLabel = $('deposer-label');
    const checks = [
      [prenom, $('e-prenom'), () => prenom.value.trim().length > 0],
      [vo2, $('e-vo2'), () => vo2.value !== '' && Number(vo2.value) >= 20 && Number(vo2.value) <= 90],
      [aveu, $('e-aveu'), () => aveu.checked],
    ];
    const validate = (input, error, ok) => {
      const valid = ok();
      input.setAttribute('aria-invalid', String(!valid));
      error.hidden = valid;
      return valid;
    };
    for (const [input, error, ok] of checks) {
      input.addEventListener('input', () => { if (input.getAttribute('aria-invalid') === 'true') validate(input, error, ok); });
    }
    form.addEventListener('input', () => {
      if (!deposer.disabled) return;
      deposer.disabled = false;
      deposer.classList.remove('is-done');
      deposerLabel.textContent = 'Déposer la demande';
    });
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const invalid = checks.filter(([input, error, ok]) => !validate(input, error, ok));
      if (invalid.length) {
        resultat.hidden = true;
        invalid[0][0].focus();
        return;
      }
      const affichee = Math.round(Number(vo2.value));
      const declaree = affichee + Math.max(4, Math.round(affichee * 0.17));
      const dossier = 'GA-' + String(Math.floor(1000 + Math.random() * 9000));
      const fort = (texte) => {
        const noeud = document.createElement('strong');
        noeud.textContent = texte;
        return noeud;
      };
      resultat.replaceChildren(
        fort(`Dossier ${dossier} recevable.`),
        ` ${prenom.value.trim()}, secteur ${$('f-secteur').value}. VO2max affichée : ${affichee}. VO2max que vous déclarerez en séance, selon nos estimations : `,
        fort(String(declaree)),
        '. Aucune donnée n’a quitté cet appareil. Pour obtenir un parrain, adressez-vous au membre qui vous a transmis cette page.',
      );
      resultat.hidden = false;
      resultat.focus();
      deposer.disabled = true;
      deposer.classList.add('is-done');
      deposerLabel.textContent = 'Demande déposée';
    });
  }
})();
