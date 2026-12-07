// Motor de los simuladores de capacitación. Corre solo en el navegador: no guarda ni envía respuestas.
import { esc, pad, track, reduced, swap, progress, ladder, icon, radar } from './simulator';

type Any = Record<string, any>;
const read = (root: HTMLElement): Any => JSON.parse(root.querySelector('script[type="application/json"]')!.textContent!);
const hoursOf = (h: string) => Number(String(h).replace(/[^\d.]/g, '')) || 0;

/** Cuenta hasta el valor final en los elementos [data-count]. */
function countUp(scope: HTMLElement) {
  scope.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
    const end = Number(el.dataset.count);
    const dec = Number(el.dataset.dec || 0);
    const fmt = (v: number) => v.toFixed(dec).replace('.', el.dataset.sep || '.');
    if (reduced()) { el.textContent = fmt(end); return; }
    const t0 = performance.now(), dur = 700;
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = fmt(end * e);
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}

const ctaBox = (D: Any, title: string, lead: string, extra = '') => `
  <div class="svc band-box">
    <p class="mono">${esc(D.ui.ctaKicker)}</p>
    <h3>${esc(title)}</h3>
    <p>${esc(lead)}</p>
    <div class="ctas">
      <a class="btn btn-primary" href="${esc(D.booking)}" target="_blank" rel="noopener" data-cta>${esc(D.ui.cta)} <span class="arrow" aria-hidden="true">→</span></a>
      ${extra}
    </div>
  </div>`;

const courseLink = (D: Any, id: string) => `${D.coursesHref}#${id}`;

/** Atajos: 1-6 o A-F eligen una opción. */
function keys(root: HTMLElement, stage: HTMLElement) {
  root.addEventListener('keydown', (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const k = e.key.toUpperCase();
    const idx = /^[1-6]$/.test(k) ? Number(k) - 1 : /^[A-F]$/.test(k) ? k.charCodeAt(0) - 65 : -1;
    if (idx < 0) return;
    const inp = stage.querySelectorAll<HTMLInputElement>('.opts input')[idx];
    if (inp) { inp.checked = true; inp.dispatchEvent(new Event('change', { bubbles: true })); }
  });
}

function introHtml(D: Any, chips: { icon: string; t: string }[], side: string) {
  return `
    <div class="intro">
      <h2 tabindex="-1" data-focus>${esc(D.ui.introTitle)}</h2>
      <p class="lead">${esc(D.ui.introLead)}</p>
      <div class="intro-grid">
        <div>
          <ol class="dim-list">${chips.map((c) => `<li>${icon(c.icon)}<span>${esc(c.t)}</span></li>`).join('')}</ol>
          <div class="ctas"><button type="button" class="btn btn-primary" data-start>${esc(D.ui.start)} <span class="arrow" aria-hidden="true">→</span></button></div>
          <p class="talk">${esc(D.ui.talk)} <a class="link" href="${esc(D.booking)}" target="_blank" rel="noopener" data-cta>${esc(D.ui.talkLink)} <span aria-hidden="true">→</span></a></p>
        </div>
        ${side}
      </div>
    </div>`;
}

/* ------------------------------------------------------------------ */
/* 1. ¿Qué curso necesita tu equipo?                                   */
/* ------------------------------------------------------------------ */

export function initFinder(root: HTMLElement) {
  const D = read(root);
  const stage = root.querySelector<HTMLElement>('.sim-stage')!;
  const qs: Any[] = D.data.questions;
  let answers: number[] = [];
  const course = (id: string) => D.courses.find((c: Any) => c.id === id);

  function intro() {
    const sample = ['py', 'ml', 'gov'].map(course);
    swap(stage, introHtml(D, qs.map((q) => ({ icon: q.icon, t: q.q })), `
      <figure class="sample" aria-label="${esc(D.ui.sampleTitle)}">
        <p class="mono">${esc(D.ui.sampleTitle)}</p>
        <ol class="route mini">${sample.map((c: Any, k: number) => `<li class="${k === 0 ? 'main' : ''}"><span class="mono">${pad(k + 1)}</span><strong>${esc(c.title)}</strong><small class="mono">${esc(c.hours)}</small></li>`).join('')}</ol>
        <figcaption>${esc(D.ui.sampleNote)}</figcaption>
      </figure>`), false);
  }

  function ask(i: number) {
    const q = qs[i];
    swap(stage, `
      ${progress(i + 1, qs.length, D.ui.progress)}
      <fieldset class="q">
        <legend><p class="eyebrow q-eyebrow">${icon(q.icon)}${esc(D.ui.step)} ${pad(i + 1)} / ${pad(qs.length)}</p><h2 tabindex="-1" data-focus>${esc(q.q)}</h2></legend>
        ${q.hint ? `<p class="hint">${esc(q.hint)}</p>` : ''}
        <div class="opts${q.options.length > 4 ? ' grid-2' : ''}">
          ${q.options.map((o: Any, k: number) => `
            <label class="opt"><input type="radio" name="f${i}" value="${k}" ${answers[i] === k ? 'checked' : ''}>
              <span class="key mono" aria-hidden="true">${String.fromCharCode(65 + k)}</span><span>${esc(o.t)}</span></label>`).join('')}
        </div>
      </fieldset>
      <div class="sim-nav"><button type="button" class="btn btn-ghost" data-back><span aria-hidden="true">←</span> ${esc(D.ui.back)}</button></div>`);
    stage.dataset.step = String(i);
  }

  function result() {
    const score: Record<string, number> = {};
    qs.forEach((q, i) => Object.entries(q.options[answers[i]].pts || {}).forEach(([c, p]) => (score[c] = (score[c] || 0) + Number(p))));
    // El objetivo pesa más: en empate gana el curso del objetivo elegido.
    const goalQ = qs.findIndex((q) => q.id === 'goal');
    const goalCourse = Object.keys(qs[goalQ].options[answers[goalQ]].pts || {})[0];
    const order = D.courses.map((c: Any) => c.id)
      .sort((a: string, b: string) => (score[b] || 0) - (score[a] || 0) || (b === goalCourse ? 1 : 0) - (a === goalCourse ? 1 : 0));
    const route = order.slice(0, 3).map(course);
    const total = route.reduce((s: number, c: Any) => s + hoursOf(c.hours), 0);
    const size = answers[qs.findIndex((q) => q.id === 'size')];
    const when = answers[qs.findIndex((q) => q.id === 'when')];
    const main = route[0];
    track('sim_result', { sim: 'curso', course: main.id });

    swap(stage, `
      <div class="result">
        <p class="eyebrow">${esc(D.ui.resultEyebrow)}</p>
        <h2 tabindex="-1" data-focus>${esc(D.ui.mainIs)} <span class="hl">${esc(main.title)}</span></h2>
        <p class="lead">${esc(main.outcome)}</p>
        <div class="stats">
          <p><span class="big num" data-count="${route.length}">0</span><small>${esc(D.ui.statCourses)}</small></p>
          <p><span class="big num" data-count="${total}">0</span><small>${esc(D.ui.statHours)}</small></p>
          <p><span class="big num" data-count="${route.reduce((n: number, c: Any) => n + c.modules, 0)}">0</span><small>${esc(D.ui.statModules)}</small></p>
        </div>
        <h3 class="sub">${esc(D.ui.routeTitle)}</h3>
        <ol class="route">
          ${route.map((c: Any, k: number) => `<li class="${k === 0 ? 'main' : ''}">
            <span class="mono">${pad(k + 1)}</span>
            <div><strong>${esc(c.title)}</strong><p>${esc(c.outcome)}</p>
            <p class="mono meta">${esc(c.hours)} · ${esc(c.format)}</p>
            <a class="link" href="${esc(courseLink(D, c.id))}">${esc(D.ui.seeCourse)} <span aria-hidden="true">→</span></a></div></li>`).join('')}
        </ol>
        <div class="format card"><p class="mono">${esc(D.ui.formatTitle)}</p><p>${esc(D.data.formats[size])}</p></div>
        <p class="fine">${esc(D.ui.disclaimer)}</p>
        ${ctaBox(D, D.ui.ctaTitle, D.data.urgency[when], `<button type="button" class="btn btn-ghost" data-print>${esc(D.ui.print)}</button>`)}
        <div class="sim-nav"><button type="button" class="btn btn-ghost" data-restart>${esc(D.ui.restart)}</button></div>
      </div>`);
    stage.dataset.step = 'result';
    setTimeout(() => countUp(stage), reduced() ? 0 : 160);
  }

  root.addEventListener('change', (e) => {
    const inp = e.target as HTMLInputElement;
    const m = inp.name.match(/^f(\d+)$/);
    if (!m) return;
    const i = Number(m[1]);
    answers[i] = Number(inp.value);
    setTimeout(() => (i + 1 < qs.length ? ask(i + 1) : result()), reduced() ? 0 : 180);
  });
  root.addEventListener('click', (e) => {
    const el = (e.target as HTMLElement).closest('button, a');
    if (!el) return;
    if (el.hasAttribute('data-start')) { track('sim_start', { sim: 'curso' }); ask(0); }
    else if (el.hasAttribute('data-back')) { const i = Number(stage.dataset.step); i > 0 ? ask(i - 1) : intro(); }
    else if (el.hasAttribute('data-restart')) { answers = []; intro(); }
    else if (el.hasAttribute('data-print')) { track('sim_print', { sim: 'curso' }); window.print(); }
    else if (el.hasAttribute('data-cta')) track('sim_cta', { sim: 'curso' });
  });
  keys(root, stage);
  intro();
}

/* ------------------------------------------------------------------ */
/* 2. Preparación del equipo para IA                                   */
/* ------------------------------------------------------------------ */

export function initReadiness(root: HTMLElement) {
  const D = read(root);
  const stage = root.querySelector<HTMLElement>('.sim-stage')!;
  const dims: Any[] = D.data.dims;
  const scale: string[] = D.data.scale;
  let answers: number[][] = dims.map(() => [0, 0, 0]);
  const course = (id: string) => D.courses.find((c: Any) => c.id === id);
  const fmt = new Intl.NumberFormat(D.lang === 'es' ? 'es-PE' : 'en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 });

  function intro() {
    swap(stage, introHtml(D, dims.map((d) => ({ icon: d.icon, t: d.t })), `
      <figure class="sample" aria-label="${esc(D.ui.sampleTitle)}">
        <p class="mono">${esc(D.ui.sampleTitle)}</p>
        ${radar(dims, [3.3, 1.7, 2.3], D.ui.radarLabel)}
        <figcaption>${esc(D.ui.sampleNote)}</figcaption>
      </figure>`), false);
  }

  function ask(i: number) {
    const d = dims[i];
    const done = answers[i].every((v) => v > 0);
    swap(stage, `
      ${progress(i + 1, dims.length, D.ui.progress)}
      <div class="q">
        <p class="eyebrow q-eyebrow">${icon(d.icon)}${esc(D.ui.step)} ${pad(i + 1)} / ${pad(dims.length)}</p>
        <h2 tabindex="-1" data-focus>${esc(d.t)}</h2>
        <p class="hint">${esc(D.ui.howTrue)}</p>
        <ol class="scale-legend mono" aria-hidden="true">${scale.map((s, k) => `<li><b>${k + 1}</b> ${esc(s)}</li>`).join('')}</ol>
        ${d.items.map((it: string, j: number) => `
          <fieldset class="stmt">
            <legend>${esc(it)}</legend>
            <div class="seg">
              ${scale.map((s, k) => `<label title="${esc(s)}"><input type="radio" name="r${i}s${j}" value="${k + 1}" ${answers[i][j] === k + 1 ? 'checked' : ''}><span aria-hidden="true">${k + 1}</span><span class="sr">${k + 1}. ${esc(s)}</span></label>`).join('')}
            </div>
            <p class="picked" aria-live="polite">${answers[i][j] ? esc(scale[answers[i][j] - 1]) : '&nbsp;'}</p>
          </fieldset>`).join('')}
      </div>
      <div class="sim-nav">
        <button type="button" class="btn btn-ghost" data-back><span aria-hidden="true">←</span> ${esc(D.ui.back)}</button>
        <button type="button" class="btn btn-primary" data-next ${done ? '' : 'disabled'}>${esc(i + 1 < dims.length ? D.ui.next : D.ui.seeResult)} <span class="arrow" aria-hidden="true">→</span></button>
      </div>`);
    stage.dataset.step = String(i);
  }

  function result() {
    const scores = answers.map((a) => a.reduce((s, v) => s + v, 0) / a.length);
    const global = scores.reduce((s, v) => s + v, 0) / scores.length;
    let level = 0;
    D.data.levels.forEach((l: Any, k: number) => { if (global >= l.min) level = k; });
    const L = D.data.levels[level];
    const weak = scores.indexOf(Math.min(...scores));
    const W = dims[weak];
    const first = course(W.course);
    track('sim_result', { sim: 'equipo_ia', level: L.t });

    swap(stage, `
      <div class="result">
        <p class="eyebrow">${esc(D.ui.resultEyebrow)}</p>
        <div class="score-head">
          <h2 tabindex="-1" data-focus>${esc(D.ui.levelIs)} <span class="hl">${esc(L.t)}</span></h2>
          <p class="big num"><span data-count="${global.toFixed(1)}" data-dec="1" data-sep="${D.lang === 'es' ? ',' : '.'}">0</span><small>/ 5</small></p>
        </div>
        <p class="lead">${esc(L.d)}</p>
        ${ladder(D.data.levels, level, D.ui.ladder)}
        <div class="viz">
          ${radar(dims, scores, D.ui.radarLabel)}
          <ul class="bars">
            ${dims.map((d, i) => `<li class="${i === weak ? 'low' : ''}"><span class="bar-name">${icon(d.icon)}${esc(d.t)}</span><span class="num">${fmt.format(scores[i])}</span><span class="track" aria-hidden="true"><span style="transform:scaleX(${(scores[i] / 5).toFixed(3)})"></span></span></li>`).join('')}
          </ul>
        </div>
        <h3 class="sub">${esc(D.ui.firstTitle)}</h3>
        <div class="card first">
          <span class="opp-ico">${icon(W.icon)}</span>
          <div><strong>${esc(W.t)}</strong><p>${esc(W.fix)}</p>
          <a class="link" href="${esc(courseLink(D, first.id))}">${esc(first.title)} · ${esc(first.hours)} <span aria-hidden="true">→</span></a></div>
        </div>
        <h3 class="sub">${esc(D.ui.planTitle)}</h3>
        <ol class="work-steps">${D.data.stages.map((s: Any, k: number) => {
          const c = course(s.course);
          return `<li><span class="mono">${pad(k + 1)}</span><div><strong>${esc(s.t)}</strong><p>${esc(s.d)}</p><a class="link" href="${esc(courseLink(D, c.id))}">${esc(c.title)}</a></div></li>`;
        }).join('')}</ol>
        <p class="fine">${esc(D.ui.disclaimer)}</p>
        ${ctaBox(D, D.ui.ctaTitle, D.ui.ctaLead, `<button type="button" class="btn btn-ghost" data-print>${esc(D.ui.print)}</button>`)}
        <p class="team-note">${esc(D.ui.consultNote)} <a class="link" href="${esc(D.consultHref)}">${esc(D.ui.consultLink)} <span aria-hidden="true">→</span></a></p>
        <div class="sim-nav"><button type="button" class="btn btn-ghost" data-restart>${esc(D.ui.restart)}</button></div>
      </div>`);
    stage.dataset.step = 'result';
    setTimeout(() => countUp(stage), reduced() ? 0 : 160);
  }

  root.addEventListener('change', (e) => {
    const inp = e.target as HTMLInputElement;
    const m = inp.name.match(/^r(\d+)s(\d+)$/);
    if (!m) return;
    const [i, j] = [Number(m[1]), Number(m[2])];
    answers[i][j] = Number(inp.value);
    inp.closest('fieldset')!.querySelector('.picked')!.textContent = scale[answers[i][j] - 1];
    stage.querySelector<HTMLButtonElement>('[data-next]')!.disabled = !answers[i].every((v) => v > 0);
  });
  root.addEventListener('click', (e) => {
    const el = (e.target as HTMLElement).closest('button, a');
    if (!el) return;
    const i = Number(stage.dataset.step);
    if (el.hasAttribute('data-start')) { track('sim_start', { sim: 'equipo_ia' }); ask(0); }
    else if (el.hasAttribute('data-next')) i + 1 < dims.length ? ask(i + 1) : result();
    else if (el.hasAttribute('data-back')) i > 0 ? ask(i - 1) : intro();
    else if (el.hasAttribute('data-restart')) { answers = dims.map(() => [0, 0, 0]); intro(); }
    else if (el.hasAttribute('data-print')) { track('sim_print', { sim: 'equipo_ia' }); window.print(); }
    else if (el.hasAttribute('data-cta')) track('sim_cta', { sim: 'equipo_ia' });
  });
  intro();
}

/* ------------------------------------------------------------------ */
/* 3. Brecha de habilidades por rol (una sola pantalla, en vivo)       */
/* ------------------------------------------------------------------ */

export function initGap(root: HTMLElement) {
  const D = read(root);
  const skills: Any[] = D.skills;
  const roles: Any[] = D.roles;
  const levels: string[] = D.levels;
  const matrix = root.querySelector<HTMLElement>('.gap-matrix')!;
  const out = root.querySelector<HTMLElement>('.gap-result')!;
  const on = new Set<string>(['analyst', 'manager']);
  const cur: Record<string, number[]> = Object.fromEntries(roles.map((r) => [r.id, skills.map(() => 1)]));
  const course = (id: string) => D.courses.find((c: Any) => c.id === id);
  let tracked = false;

  function renderMatrix() {
    root.querySelectorAll<HTMLInputElement>('.role-chips input').forEach((i) => (i.checked = on.has(i.value)));
    matrix.innerHTML = roles.filter((r) => on.has(r.id)).map((r) => `
      <fieldset class="role-card card">
        <legend><strong>${esc(r.t)}</strong></legend>
        ${skills.map((s, j) => `
          <div class="skill-row">
            <span class="skill-name">${esc(s.t)}</span>
            <div class="seg seg4" role="radiogroup" aria-label="${esc(r.t)}: ${esc(s.t)}">
              ${levels.map((l, k) => `<label title="${esc(l)}"><input type="radio" name="g-${r.id}-${j}" value="${k}" ${cur[r.id][j] === k ? 'checked' : ''}><span>${esc(l)}</span></label>`).join('')}
            </div>
          </div>`).join('')}
      </fieldset>`).join('') || `<p class="fine">${esc(D.ui.pickRole)}</p>`;
  }

  function renderResult() {
    const sel = roles.filter((r) => on.has(r.id));
    if (!sel.length) { out.innerHTML = ''; return; }
    const byCourse: Record<string, { gap: number; roles: Set<string> }> = {};
    let totalGap = 0, cells = 0;
    const rows = sel.map((r) => `<tr><th scope="row">${esc(r.t)}</th>${skills.map((s, j) => {
      const g = Math.max(0, r.need[j] - cur[r.id][j]);
      if (g > 0) {
        totalGap += g; cells++;
        const c = (byCourse[s.course] ||= { gap: 0, roles: new Set() });
        c.gap += g; c.roles.add(r.t);
      }
      return `<td class="g${g}" title="${esc(D.ui.need)}: ${esc(levels[r.need[j]])} · ${esc(D.ui.now)}: ${esc(levels[cur[r.id][j]])}"><span>${g > 0 ? `−${g}` : '✓'}</span></td>`;
    }).join('')}</tr>`).join('');
    const ranked = Object.entries(byCourse).sort((a, b) => b[1].gap - a[1].gap).slice(0, 3);
    const max = ranked.length ? ranked[0][1].gap : 1;
    const pct = Math.round((cells / (sel.length * skills.length)) * 100);

    out.innerHTML = `
      <div class="stats">
        <p><span class="big num">${cells}</span><small>${esc(D.ui.statGaps)}</small></p>
        <p><span class="big num">${pct}%</span><small>${esc(D.ui.statPct)}</small></p>
        <p><span class="big num">${ranked.length}</span><small>${esc(D.ui.statCourses)}</small></p>
      </div>
      <div class="heat-wrap">
        <table class="heat">
          <caption class="sr">${esc(D.ui.heatCaption)}</caption>
          <thead><tr><th></th>${skills.map((s) => `<th scope="col">${esc(s.t)}</th>`).join('')}</tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
      <p class="heat-legend mono"><span class="g0">✓</span> ${esc(D.ui.legendOk)} <span class="g1">−1</span><span class="g2">−2</span><span class="g3">−3</span> ${esc(D.ui.legendGap)}</p>
      ${ranked.length ? `
        <h3 class="sub">${esc(D.ui.coursesTitle)}</h3>
        <ol class="gap-courses">${ranked.map(([id, v], k) => {
          const c = course(id);
          return `<li class="card"><span class="mono">${pad(k + 1)}</span><div>
            <strong>${esc(c.title)}</strong>
            <p>${esc(D.ui.closes.replace('{n}', v.gap).replace('{roles}', [...v.roles].join(', ')))}</p>
            <span class="track" aria-hidden="true"><span style="transform:scaleX(${(v.gap / max).toFixed(3)})"></span></span>
            <a class="link" href="${esc(courseLink(D, id))}">${esc(c.hours)} · ${esc(D.ui.seeCourse)} <span aria-hidden="true">→</span></a></div></li>`;
        }).join('')}</ol>` : `<p class="lead">${esc(D.ui.noGap)}</p>`}
      ${ctaBox(D, totalGap ? D.ui.ctaTitle : D.ui.ctaTitleOk, D.ui.ctaLead, `<button type="button" class="btn btn-ghost" data-print>${esc(D.ui.print)}</button>`)}`;
  }

  root.addEventListener('change', (e) => {
    const inp = e.target as HTMLInputElement;
    if (inp.closest('.role-chips')) {
      inp.checked ? on.add(inp.value) : on.delete(inp.value);
      renderMatrix();
    } else {
      const m = inp.name.match(/^g-(\w+)-(\d+)$/);
      if (!m) return;
      cur[m[1]][Number(m[2])] = Number(inp.value);
    }
    renderResult();
    if (!tracked) { track('sim_start', { sim: 'brechas' }); tracked = true; }
  });
  root.addEventListener('click', (e) => {
    const el = (e.target as HTMLElement).closest('button, a');
    if (!el) return;
    if (el.hasAttribute('data-print')) { track('sim_print', { sim: 'brechas' }); window.print(); }
    else if (el.hasAttribute('data-cta')) track('sim_cta', { sim: 'brechas' });
  });
  renderMatrix();
  renderResult();
}
