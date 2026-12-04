(() => {
  'use strict';

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const $ = (id) => document.getElementById(id);
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const MAX = 8;

  const BATTERY = [78, 64, 51, 39, 28, 19, 12, 7, 5];
  const GLANCES = {
    vo2: { min: 30, max: 90, rounds: [48, 51, 55, 60, 66, 72, 79, 85, 90], words: ['Plausible', 'Flatteuse', 'Élite', 'Invérifiable'], fmt: (v) => String(v) },
    fc: { min: 40, max: 120, rounds: [52, 56, 61, 67, 74, 82, 90, 98, 106], words: ['Athlétique', 'Normale', 'Élevée', 'Préoccupante'], fmt: (v) => String(v) },
    recup: { min: 0, max: 96, rounds: [14, 20, 28, 38, 48, 60, 72, 84, 96], words: ['Court', 'Modéré', 'Long', 'Prolongé'], fmt: (v) => String(v) },
    cap: { min: 0, max: 62, rounds: [0, 3, 7, 12, 18, 26, 36, 48, 62], words: ['Rectiligne', 'Approximative', 'Sinueuse', 'Non tenue'], fmt: (v) => '±\u00a0' + v },
  };
  const CUTS = [0.35, 0.6, 0.85];

  const LOG = [
    ['Productif', 'ok', 'Séance non commencée. Tous les indicateurs sont au vert.'],
    ['Productif', 'ok', 'Première tournée servie. La Body Battery amorce sa descente. La VO2max déclarée progresse.'],
    ['Pic de forme', 'ok', 'Le membre décrit sa sortie du matin. Les clés ont été remises au comptoir.'],
    ['Maintien', 'ok', 'Le membre évoque un record personnel. Aucun enregistrement ne le confirme.'],
    ['Maintien', 'caution', 'La synchronisation de l’activité est reportée à demain.'],
    ['Non productif', 'caution', 'La montre propose une séance de fractionné à 6\u00a0h\u00a030. La proposition est déclinée.'],
    ['Non productif', 'caution', 'Le retour à pied est acté. Le membre s’inscrit à un ultra.'],
    ['Surmenage', 'warn', 'La trajectoire de retour n’est plus tenue. Le parrain prend le relais.'],
    ['Surmenage', 'warn', 'Plafond de séance atteint. Le membre est raccompagné. Temps de récupération\u00a0: 96\u00a0heures.'],
  ];

  const el = {
    montre: $('montre'), ring: $('w-ring'), battery: $('w-battery'), wStatut: $('w-statut'), wFc: $('w-fc'), wVo2: $('w-vo2'), wTour: $('w-tour'),
    statut: $('statut'), journal: $('journal'), servir: $('servir'), servirLabel: $('servir-label'), raz: $('raz'),
  };
  if (el.ring && el.servir) {
    const alerts = [...document.querySelectorAll('.alert')];
    const springs = [];
    const spring = (value) => {
      const s = { cur: value, vel: 0, target: value };
      springs.push(s);
      return s;
    };
    const battery = spring(BATTERY[0]);
    const glances = Object.entries(GLANCES).map(([key, c]) => ({
      key, c, s: spring(c.rounds[0]), val: $(`g-${key}-val`), mark: $(`g-${key}-mark`), word: $(`g-${key}-word`),
    }));
    const byKey = Object.fromEntries(glances.map((g) => [g.key, g]));

    let rounds = 0;
    let raf = 0;
    let last = 0;

    const ringColour = (v) => (v >= 60 ? 'var(--z3)' : v >= 40 ? 'var(--z2)' : v >= 20 ? 'var(--z4)' : 'var(--z5)');

    function render() {
      const b = clamp(battery.cur, 0, 100);
      el.ring.setAttribute('stroke-dasharray', `${b.toFixed(2)} 100`);
      el.ring.style.stroke = ringColour(battery.target);
      el.battery.textContent = String(Math.round(b));
      for (const g of glances) {
        const v = clamp(g.s.cur, g.c.min, g.c.max);
        g.val.textContent = g.c.fmt(Math.round(v));
        g.mark.style.left = `clamp(8px, ${(((v - g.c.min) / (g.c.max - g.c.min)) * 100).toFixed(2)}%, calc(100% - 8px))`;
      }
      el.wFc.textContent = String(Math.round(clamp(byKey.fc.s.cur, 40, 120)));
      el.wVo2.textContent = String(Math.round(clamp(byKey.vo2.s.cur, 30, 90)));
    }

    function frame(now) {
      raf = 0;
      const dt = Math.min(0.033, last ? (now - last) / 1000 : 0.016);
      last = now;
      let busy = false;
      for (const s of springs) {
        const accel = 90 * (s.target - s.cur) - 17 * s.vel;
        s.vel += accel * dt;
        s.cur += s.vel * dt;
        if (Math.abs(s.target - s.cur) > 0.04 || Math.abs(s.vel) > 0.04) busy = true;
        else { s.cur = s.target; s.vel = 0; }
      }
      render();
      if (busy && !document.hidden) raf = requestAnimationFrame(frame);
      else last = 0;
    }

    function kick() {
      if (reduce.matches) {
        for (const s of springs) { s.cur = s.target; s.vel = 0; }
        render();
        return;
      }
      if (!raf) raf = requestAnimationFrame(frame);
    }

    function apply() {
      battery.target = BATTERY[rounds];
      for (const g of glances) {
        const v = g.c.rounds[rounds];
        g.s.target = v;
        const p = (v - g.c.min) / (g.c.max - g.c.min);
        g.word.textContent = g.c.words[CUTS.filter((cut) => p >= cut).length];
      }
      for (const a of alerts) a.classList.toggle('is-lit', rounds >= Number(a.dataset.from));
      const [label, level, text] = LOG[rounds];
      el.statut.textContent = `${label}.`;
      el.wStatut.textContent = label.toUpperCase();
      for (const node of [el.statut, el.wStatut]) {
        if (level === 'ok') node.removeAttribute('data-level');
        else node.dataset.level = level;
      }
      el.journal.textContent = text;
      el.wTour.textContent = String(rounds);
      el.montre.setAttribute('aria-label', `Montre de séance. Tournée ${rounds} sur 8. Body Battery ${BATTERY[rounds]} pour cent. Statut ${label}. Fréquence cardiaque de repos ${GLANCES.fc.rounds[rounds]}. VO2max déclarée ${GLANCES.vo2.rounds[rounds]}.`);
      el.servir.disabled = rounds >= MAX;
      el.servirLabel.textContent = rounds >= MAX ? 'Séance terminée' : 'Servir une tournée';
      el.raz.disabled = rounds === 0;
      kick();
    }

    el.servir.addEventListener('click', () => {
      if (rounds >= MAX) return;
      rounds += 1;
      apply();
      if (rounds >= MAX) el.raz.focus();
    });
    el.raz.addEventListener('click', () => {
      rounds = 0;
      apply();
      el.servir.focus();
    });
    document.addEventListener('visibilitychange', () => { if (!document.hidden) kick(); });

    // Mise en route : l’anneau et les repères partent de zéro, une seule fois.
    if (!reduce.matches) {
      battery.cur = 0;
      for (const g of glances) g.s.cur = g.c.min;
    }
    apply();
  }

  // Transmission de la page
  const partager = $('partager');
  const partageEtat = $('partage-etat');
  if (partager && partageEtat) {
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

  // Demande d’admission : aucune donnée ne quitte l’appareil.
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
        ` ${prenom.value.trim()}, secteur ${$('f-secteur').value}. VO2max affichée\u00a0: ${affichee}. VO2max que vous déclarerez en séance, selon nos estimations\u00a0: `,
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
