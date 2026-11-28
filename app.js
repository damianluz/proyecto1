/* =====================================================================
   CONFIGURADOR DE PC — lógica y reglas de compatibilidad
   El catálogo vive en data.js (window.CATALOG / window.STORE).
   ===================================================================== */
(function () {
  'use strict';

  const C = window.CATALOG;
  const STORE = window.STORE || {};
  const STORAGE_KEY = 'pcconfig.v1';

  const PROFILES = {
    1: 'Oficina',
    2: 'Hogar y estudio',
    3: 'Gaming',
    4: 'Gaming extremo'
  };

  const ICONS = {
    case: '<rect x="6" y="2" width="12" height="20" rx="2"/><circle cx="12" cy="15" r="2.5"/><path d="M9 6h6M9 9h6"/>',
    board: '<rect x="3" y="3" width="18" height="18" rx="2"/><rect x="7" y="7" width="6" height="6"/><path d="M16 7v4M16 14v3M7 17h5"/>',
    cpu: '<rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/>',
    ram: '<rect x="2" y="7" width="20" height="9" rx="1"/><path d="M6 10v3M10 10v3M14 10v3M18 10v3M5 16v3M19 16v3"/>',
    cooler: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2"/><path d="M12 10c0-3 1-5 3-5M14 12c3 0 5 1 5 3M12 14c0 3-1 5-3 5M10 12c-3 0-5-1-5-3"/>',
    gpu: '<rect x="2" y="6" width="20" height="11" rx="2"/><circle cx="8" cy="11.5" r="2.5"/><circle cx="16" cy="11.5" r="2.5"/><path d="M5 17v3"/>',
    storage: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 14h18"/><circle cx="17" cy="17" r="1"/>',
    psu: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M13 8l-3 5h4l-3 4"/>'
  };

  const STEPS = [
    { key: 'case',    title: 'Gabinete (Case)',  label: 'Case',           items: C.cases,
      desc: 'Empieza por el gabinete. Define qué tamaño de placa madre cabe, el largo máximo de la tarjeta de video, la altura del disipador y el tipo de fuente.' },
    { key: 'board',   title: 'Placa madre',      label: 'Mainboard',      items: C.boards,
      desc: 'Solo se habilitan las placas cuyo formato cabe en tu gabinete. La placa define el socket del procesador y el tipo de memoria.' },
    { key: 'cpu',     title: 'Procesador',       label: 'Procesador',     items: C.cpus,
      desc: 'Procesadores con el mismo socket que tu placa madre. Fíjate si trae gráficos integrados y disipador incluido.' },
    { key: 'ram',     title: 'Memoria RAM',      label: 'RAM',            items: C.ram,
      desc: 'Debe coincidir con el tipo de memoria de la placa (DDR4 o DDR5) y caber en sus ranuras. Dos módulos = doble canal, más rendimiento.' },
    { key: 'cooler',  title: 'Disipador',        label: 'Disipador',      items: C.coolers,
      desc: 'Compatible con el socket, capaz de disipar el calor del procesador y que quepa en el gabinete (altura o radiador).' },
    { key: 'gpu',     title: 'Tarjeta de video', label: 'Video',          items: C.gpus,
      desc: 'Debe caber a lo largo del gabinete. Si tu procesador tiene gráficos integrados puedes omitirla (ideal para oficina).' },
    { key: 'storage', title: 'Almacenamiento',   label: 'Almacenamiento', items: C.storage, multi: true,
      desc: 'Puedes elegir varias unidades. Respetamos las ranuras M.2 y puertos SATA disponibles en tu placa.' },
    { key: 'psu',     title: 'Fuente de poder',  label: 'Fuente',         items: C.psus,
      desc: 'Calculamos el consumo de tu equipo y solo habilitamos fuentes con potencia y formato adecuados.' }
  ];
  const STEP_ICON = { case: 'case', board: 'board', cpu: 'cpu', ram: 'ram', cooler: 'cooler', gpu: 'gpu', storage: 'storage', psu: 'psu' };

  const state = {
    profile: null,
    step: 0,
    showIncompatible: true,
    sort: 'rec',
    brand: {},                // filtro de marca por paso
    sel: emptySel()
  };

  function emptySel() {
    return { case: null, board: null, cpu: null, ram: null, cooler: null, gpu: null, storage: [], psu: null };
  }

  /* ---------------- Utilidades ---------------- */
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  let fmt;
  try { fmt = new Intl.NumberFormat(STORE.locale || 'es', { style: 'currency', currency: STORE.currency || 'USD', maximumFractionDigits: 0 }); }
  catch (e) { fmt = { format: (n) => '$' + n }; }
  const money = (n) => fmt.format(n);
  const icon = (k, size) => `<svg viewBox="0 0 24 24" width="${size || 22}" height="${size || 22}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[k]}</svg>`;

  function isDone(key) {
    const v = state.sel[key];
    return Array.isArray(v) ? v.length > 0 : !!v;
  }
  function firstIncomplete() {
    const i = STEPS.findIndex((s) => !isDone(s.key));
    return i === -1 ? STEPS.length : i;
  }
  function isComplete() { return firstIncomplete() === STEPS.length; }

  /* ---------------- Consumo eléctrico ---------------- */
  function estimatePower(s) {
    let w = 45; // placa madre, ventiladores, USB
    if (s.cpu) w += s.cpu.power;
    if (s.gpu && !s.gpu.none) w += s.gpu.power;
    if (s.ram) w += s.ram.modules * 5;
    (s.storage || []).forEach((d) => { w += d.power; });
    if (s.cooler && !s.cooler.stock) w += s.cooler.kind === 'aio' ? 12 : 4;
    return Math.round(w);
  }
  function minPsu(s) {
    const est = estimatePower(s);
    const gpuMin = s.gpu && !s.gpu.none ? s.gpu.minPsu : 0;
    return Math.max(Math.ceil(est * 1.2), gpuMin);
  }
  function recommendedPsu(s) {
    const est = estimatePower(s);
    const gpuMin = s.gpu && !s.gpu.none ? s.gpu.minPsu : 0;
    return Math.max(Math.ceil((est * 1.4) / 50) * 50, gpuMin);
  }

  /* ---------------- REGLAS DE COMPATIBILIDAD ----------------
     Cada producto se valida contra lo elegido en los pasos anteriores.
     errors  -> incompatible (no se puede elegir)
     warns   -> compatible con advertencia                                   */
  function check(key, it, s) {
    const e = [], w = [];
    const cs = s.case, b = s.board, cpu = s.cpu;

    switch (key) {
      case 'board':
        if (cs && !cs.formFactors.includes(it.form))
          e.push(`Formato ${it.form} no cabe en el gabinete (admite ${cs.formFactors.join(', ')}).`);
        break;

      case 'cpu':
        if (b && b.socket !== it.socket) {
          e.push(`Socket ${it.socket}; tu placa usa ${b.socket}.`);
        } else if (b) {
          if (!it.memTypes.includes(b.memType)) e.push(`No es compatible con memoria ${b.memType} de la placa.`);
          if (it.unlocked && !b.oc && it.brand === 'Intel') w.push(`El chipset ${b.chipset} no permite overclock: funcionará a frecuencia de fábrica.`);
          if (it.bios && it.bios.includes(b.chipset)) w.push(`Con chipset ${b.chipset} puede requerir actualizar la BIOS.`);
        }
        break;

      case 'ram':
        if (b) {
          if (it.type !== b.memType) e.push(`Es ${it.type}; la placa usa ${b.memType}.`);
          else {
            if (it.modules > b.memSlots) e.push(`Son ${it.modules} módulos; la placa tiene ${b.memSlots} ranuras.`);
            if (it.capacity > b.maxMem) e.push(`La placa soporta máximo ${b.maxMem} GB.`);
          }
        }
        if (!e.length && it.modules === 1) w.push('Un solo módulo trabaja en canal simple: menor rendimiento en juegos y gráficos integrados.');
        break;

      case 'cooler':
        if (it.stock) {
          if (cpu && !cpu.cooler) e.push('Tu procesador no incluye disipador.');
        } else {
          if (cpu && !it.sockets.includes(cpu.socket)) e.push(`No es compatible con socket ${cpu.socket}.`);
          if (cs && it.kind === 'air' && it.height > cs.maxCooler) e.push(`Mide ${it.height} mm de alto; el gabinete admite ${cs.maxCooler} mm.`);
          if (cs && it.kind === 'aio' && !cs.radiators.includes(it.radiator)) e.push(`El gabinete no admite radiador de ${it.radiator} mm.`);
          if (cpu) {
            if (it.tdp < cpu.tdp) e.push(`Disipa ${it.tdp} W; el procesador necesita al menos ${cpu.tdp} W.`);
            else if (it.tdp < cpu.power * 0.8) w.push(`Puede limitar el rendimiento en carga sostenida (pico del procesador ≈ ${cpu.power} W).`);
          }
        }
        break;

      case 'gpu':
        if (it.none) {
          if (cpu && !cpu.igpu) e.push('Tu procesador no tiene gráficos integrados: necesitas una tarjeta de video.');
          else if (state.profile >= 3) w.push('Para gaming se recomienda una tarjeta de video dedicada.');
        } else {
          if (cs && it.length > cs.maxGpu) e.push(`Mide ${it.length} mm; el gabinete admite hasta ${cs.maxGpu} mm.`);
          if (cpu && it.power >= 300 && cpu.power < 100) w.push('Procesador de gama de entrada: podría limitar el rendimiento de esta tarjeta.');
        }
        break;

      case 'storage':
        if (b) {
          const others = (s.storage || []).filter((d) => d.id !== it.id);
          const m2 = others.filter((d) => d.iface === 'M.2').length;
          const sata = others.filter((d) => d.iface === 'SATA').length;
          if (it.iface === 'M.2' && m2 + 1 > b.m2) e.push(`La placa tiene ${b.m2} ranura(s) M.2 y ya están ocupadas.`);
          if (it.iface === 'SATA' && sata + 1 > b.sata) e.push(`La placa tiene ${b.sata} puerto(s) SATA y ya están ocupados.`);
        }
        if (!e.length && it.type === 'HDD' && !(s.storage || []).some((d) => d.type !== 'HDD'))
          w.push('Úsalo como disco secundario: para el sistema conviene un SSD.');
        break;

      case 'psu': {
        if (cs && !cs.psu.includes(it.form)) e.push(`El gabinete requiere fuente ${cs.psu.join(' o ')}.`);
        const min = minPsu(s), rec = recommendedPsu(s);
        if (it.watts < min) e.push(`Potencia insuficiente: tu equipo necesita al menos ${min} W.`);
        else if (it.watts < rec) w.push(`Margen ajustado: recomendamos ${rec} W o más.`);
        break;
      }
    }
    return { ok: e.length === 0, errors: e, warns: w };
  }

  /* Revalida los pasos posteriores tras un cambio y quita lo incompatible */
  function revalidate(fromIndex) {
    const removed = [];
    for (let i = fromIndex + 1; i < STEPS.length; i++) {
      const k = STEPS[i].key;
      if (STEPS[i].multi) {
        const current = state.sel[k];
        const keep = [];
        state.sel[k] = keep;
        current.forEach((d) => {
          if (check(k, d, state.sel).ok) keep.push(d);
          else removed.push(d.name);
        });
      } else if (state.sel[k] && !check(k, state.sel[k], state.sel).ok) {
        removed.push(state.sel[k].name);
        state.sel[k] = null;
      }
    }
    return removed;
  }

  /* ---------------- Acciones ---------------- */
  function select(stepIndex, item) {
    const step = STEPS[stepIndex];
    if (!check(step.key, item, state.sel).ok) return;

    if (step.multi) {
      const list = state.sel[step.key];
      const idx = list.findIndex((d) => d.id === item.id);
      if (idx >= 0) list.splice(idx, 1); else list.push(item);
    } else {
      if (state.sel[step.key] && state.sel[step.key].id === item.id) { goNext(); return; }
      state.sel[step.key] = item;
    }

    const removed = revalidate(stepIndex);
    if (removed.length) toast(`Se quitó por incompatibilidad: ${removed.join(', ')}`, 4500);
    save();
    render();

    if (!step.multi) setTimeout(goNext, 220);
  }

  function goTo(i) {
    if (i > firstIncomplete()) return;
    state.step = Math.max(0, Math.min(i, STEPS.length - 1));
    save();
    render();
    const panel = document.querySelector('.panel');
    if (panel && panel.getBoundingClientRect().top < 0) panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function goNext() {
    if (state.step < STEPS.length - 1 && isDone(STEPS[state.step].key)) goTo(state.step + 1);
    else render();
  }

  function setProfile(p) {
    state.profile = p;
    save();
    render();
  }

  function reset() {
    state.sel = emptySel();
    state.step = 0;
    save();
    render();
    toast('Configuración reiniciada');
  }

  /* ---------------- Persistencia (opcional) ---------------- */
  function save() {
    try {
      const ids = {};
      STEPS.forEach((s) => {
        const v = state.sel[s.key];
        ids[s.key] = Array.isArray(v) ? v.map((d) => d.id) : (v ? v.id : null);
      });
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ profile: state.profile, step: state.step, ids }));
    } catch (e) { /* sin almacenamiento: no pasa nada */ }
  }
  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const data = JSON.parse(raw);
      state.profile = data.profile || null;
      STEPS.forEach((s) => {
        const v = data.ids && data.ids[s.key];
        if (s.multi) state.sel[s.key] = (v || []).map((id) => s.items.find((x) => x.id === id)).filter(Boolean);
        else state.sel[s.key] = v ? s.items.find((x) => x.id === v) || null : null;
      });
      revalidate(0);
      state.step = Math.min(data.step || 0, firstIncomplete(), STEPS.length - 1);
    } catch (e) { /* ignorar */ }
  }

  /* ---------------- Especificaciones por tipo ---------------- */
  function specs(key, it) {
    switch (key) {
      case 'case': return [`Placas: ${it.formFactors.join(' / ')}`, `Video ≤ ${it.maxGpu} mm`, `Disipador ≤ ${it.maxCooler} mm`, `Radiador hasta ${Math.max(...it.radiators)} mm`, `Fuente ${it.psu.join('/')}`];
      case 'board': return [it.socket, it.chipset, it.form, `${it.memType} × ${it.memSlots}`, `${it.m2}× M.2`, it.wifi ? 'Wi‑Fi' : null, it.oc ? 'Overclock' : null];
      case 'cpu': return [it.socket, `${it.cores}C / ${it.threads}T`, `${it.tdp} W`, it.igpu ? 'Gráficos integrados' : 'Sin gráficos integrados', it.cooler ? 'Incluye disipador' : 'Sin disipador'];
      case 'ram': return [it.type, `${it.capacity} GB`, `${it.modules} módulo${it.modules > 1 ? 's' : ''}`, `${it.speed} MT/s`];
      case 'cooler': return it.stock ? ['Viene con el procesador'] : [it.kind === 'air' ? `Aire · ${it.height} mm` : `Líquida · ${it.radiator} mm`, `${it.tdp} W`];
      case 'gpu': return it.none ? ['Usa los gráficos del procesador'] : [`${it.vram} GB`, `${it.length} mm`, `${it.power} W`, `Fuente ≥ ${it.minPsu} W`];
      case 'storage': return [it.iface, it.type, it.capacity];
      case 'psu': return [`${it.watts} W`, it.cert, it.form, `Modular: ${it.modular}`];
    }
    return [];
  }

  /* Restricciones activas que se muestran sobre las opciones */
  function constraints(key) {
    const s = state.sel, cs = s.case, b = s.board, cpu = s.cpu;
    const out = [];
    const c = (label, val) => out.push(`<span class="constraint">${esc(label)} <b>${esc(val)}</b></span>`);
    switch (key) {
      case 'board': if (cs) c('Formatos', cs.formFactors.join(', ')); break;
      case 'cpu': if (b) { c('Socket', b.socket); c('Memoria', b.memType); c('Chipset', b.chipset); } break;
      case 'ram': if (b) { c('Tipo', b.memType); c('Ranuras', b.memSlots); c('Máximo', `${b.maxMem} GB`); } break;
      case 'cooler':
        if (cpu) { c('Socket', cpu.socket); c('Disipación ≥', `${cpu.tdp} W`); }
        if (cs) { c('Altura ≤', `${cs.maxCooler} mm`); c('Radiadores', cs.radiators.join('/') + ' mm'); }
        break;
      case 'gpu':
        if (cs) c('Largo ≤', `${cs.maxGpu} mm`);
        if (cpu) c('Gráficos integrados', cpu.igpu ? 'Sí (opcional)' : 'No (obligatoria)');
        break;
      case 'storage': if (b) { c('Ranuras M.2', b.m2); c('Puertos SATA', b.sata); } break;
      case 'psu':
        c('Consumo estimado', `${estimatePower(s)} W`);
        c('Recomendado', `≥ ${recommendedPsu(s)} W`);
        if (cs) c('Formato', cs.psu.join(' o '));
        break;
    }
    return out.length ? `<div class="constraints">${out.join('')}</div>` : '';
  }

  /* ---------------- Render ---------------- */
  function render() {
    renderProfiles();
    renderStepper();
    renderStep();
    renderSummary();
    renderMobileBar();
  }

  function renderProfiles() {
    const seg = $('profileSeg');
    const opts = [[null, 'Todos']].concat(Object.keys(PROFILES).map((k) => [Number(k), PROFILES[k]]));
    seg.innerHTML = opts.map(([v, l]) =>
      `<button type="button" data-p="${v === null ? '' : v}" class="${state.profile === v ? 'active' : ''}" aria-pressed="${state.profile === v}">${esc(l)}</button>`
    ).join('');
    document.querySelectorAll('#heroProfiles .profile-card').forEach((el) => {
      el.classList.toggle('active', Number(el.dataset.profile) === state.profile);
    });
  }

  function renderStepper() {
    const reach = firstIncomplete();
    $('stepper').innerHTML = STEPS.map((s, i) => {
      const cls = ['step-btn', isDone(s.key) ? 'done' : '', i === state.step ? 'current' : ''].join(' ');
      const n = isDone(s.key) && i !== state.step ? '✓' : i + 1;
      return `<button type="button" class="${cls}" data-step="${i}" ${i > reach ? 'disabled' : ''} ${i === state.step ? 'aria-current="step"' : ''}><span class="n">${n}</span>${esc(s.label)}</button>`;
    }).join('');
  }

  function renderStep() {
    const step = STEPS[state.step];
    const key = step.key;

    $('stepHead').innerHTML = `
      <div class="step-head">
        <div class="step-icon">${icon(STEP_ICON[key], 24)}</div>
        <div>
          <h3>Paso ${state.step + 1} de ${STEPS.length} · ${esc(step.title)}</h3>
          <p>${esc(step.desc)}</p>
          ${constraints(key)}
        </div>
      </div>`;

    // Datos evaluados
    let rows = step.items.map((it) => ({ it, r: check(key, it, state.sel), rec: !!(state.profile && it.tiers && it.tiers.includes(state.profile)) }));
    const brands = [...new Set(step.items.filter((x) => x.brand !== '—').map((x) => x.brand))];
    const brand = state.brand[key] || 'all';
    if (brand !== 'all') rows = rows.filter((x) => x.it.brand === brand || x.it.brand === '—');
    const totalCompat = rows.filter((x) => x.r.ok).length;
    if (!state.showIncompatible) rows = rows.filter((x) => x.r.ok || isSelected(key, x.it));

    rows.sort((a, b) => {
      if (state.sort === 'asc') return (b.r.ok - a.r.ok) || a.it.price - b.it.price;
      if (state.sort === 'desc') return (b.r.ok - a.r.ok) || b.it.price - a.it.price;
      return (b.r.ok - a.r.ok) || (b.rec - a.rec) || a.it.price - b.it.price;
    });

    $('toolbar').innerHTML = `
      <div class="chips">
        <button type="button" class="chip ${brand === 'all' ? 'active' : ''}" data-brand="all">Todas</button>
        ${brands.map((b) => `<button type="button" class="chip ${brand === b ? 'active' : ''}" data-brand="${esc(b)}">${esc(b)}</button>`).join('')}
      </div>
      <span class="spacer"></span>
      <span class="count">${totalCompat} compatible${totalCompat === 1 ? '' : 's'}</span>
      <label class="toggle"><input type="checkbox" id="showInc" ${state.showIncompatible ? 'checked' : ''}> Ver incompatibles</label>
      <select class="select" id="sortSel" aria-label="Ordenar">
        <option value="rec" ${state.sort === 'rec' ? 'selected' : ''}>Recomendados primero</option>
        <option value="asc" ${state.sort === 'asc' ? 'selected' : ''}>Precio: menor a mayor</option>
        <option value="desc" ${state.sort === 'desc' ? 'selected' : ''}>Precio: mayor a menor</option>
      </select>`;

    const opts = $('options');
    opts.classList.toggle('multi', !!step.multi);
    opts.innerHTML = rows.length ? rows.map(({ it, r, rec }) => {
      const sel = isSelected(key, it);
      const cls = ['card', sel ? 'selected' : '', r.ok ? '' : 'incompatible'].join(' ');
      const sp = specs(key, it).filter(Boolean).map((x) => `<span class="spec">${esc(x)}</span>`).join('');
      const msgs = r.ok
        ? r.warns.map((x) => `<div class="warnmsg">⚠ ${esc(x)}</div>`).join('')
        : r.errors.map((x) => `<div class="reason">✕ ${esc(x)}</div>`).join('');
      return `
        <button type="button" class="${cls}" data-id="${esc(it.id)}" aria-pressed="${sel}" ${r.ok ? '' : 'aria-disabled="true"'}>
          <div class="card-top">
            <span class="brand">${esc(it.brand === '—' ? 'Opción' : it.brand)}</span>
            ${rec && r.ok ? '<span class="badge badge-rec">Recomendado</span>' : ''}
          </div>
          <div class="card-name">${esc(it.name)}</div>
          <div class="specs">${sp}</div>
          ${msgs}
          <div class="card-bottom">
            <span class="price">${it.price ? money(it.price) : 'Incluido'}</span>
            <span class="check">${sel ? '✓' : ''}</span>
          </div>
        </button>`;
    }).join('') : `<div class="empty">No hay productos para este filtro.</div>`;

    // Pie del panel
    const canNext = isDone(key) && state.step < STEPS.length - 1;
    const last = state.step === STEPS.length - 1;
    $('panelFoot').innerHTML = `
      <button type="button" class="btn" id="prevBtn" ${state.step === 0 ? 'disabled' : ''}>← Anterior</button>
      ${step.multi ? `<span class="count">${state.sel[key].length} unidad(es) seleccionada(s)</span>` : ''}
      ${last
        ? `<button type="button" class="btn btn-primary" id="finishBtn" ${isComplete() ? '' : 'disabled'}>Ver resumen final</button>`
        : `<button type="button" class="btn btn-primary" id="nextBtn" ${canNext ? '' : 'disabled'}>Siguiente: ${esc(STEPS[state.step + 1].label)} →</button>`}`;
  }

  function isSelected(key, it) {
    const v = state.sel[key];
    return Array.isArray(v) ? v.some((d) => d.id === it.id) : !!(v && v.id === it.id);
  }

  function totalPrice() {
    let t = 0;
    STEPS.forEach((s) => {
      const v = state.sel[s.key];
      if (Array.isArray(v)) v.forEach((d) => { t += d.price; });
      else if (v) t += v.price;
    });
    return t;
  }

  function compatChecks() {
    const s = state.sel;
    const status = (key, label) => {
      const v = s[key];
      if (Array.isArray(v) ? !v.length : !v) return { label, st: 'pending', note: 'Pendiente' };
      const items = Array.isArray(v) ? v : [v];
      let st = 'ok', note = '';
      items.forEach((it) => {
        const r = check(key, it, s);
        if (!r.ok) { st = 'err'; note = r.errors[0]; }
        else if (r.warns.length && st === 'ok') { st = 'warn'; note = r.warns[0]; }
      });
      return { label, st, note };
    };
    return [
      status('board', 'Placa madre ↔ gabinete'),
      status('cpu', 'Procesador ↔ placa (socket y memoria)'),
      status('ram', 'Memoria ↔ placa'),
      status('cooler', 'Disipador ↔ procesador y gabinete'),
      status('gpu', 'Video ↔ gabinete y procesador'),
      status('storage', 'Almacenamiento ↔ puertos de la placa'),
      status('psu', 'Fuente ↔ consumo y gabinete')
    ];
  }

  function renderSummary() {
    const s = state.sel;
    const est = estimatePower(s);
    const watts = s.psu ? s.psu.watts : recommendedPsu(s);
    const pct = Math.min(100, Math.round((est / watts) * 100));
    const meterCls = pct > 83 ? 'err' : pct > 71 ? 'warn' : '';

    const items = STEPS.map((st, i) => {
      const v = s[st.key];
      let name, price;
      if (Array.isArray(v)) {
        name = v.length ? v.map((d) => esc(d.name)).join('<br>') : '';
        price = v.reduce((a, d) => a + d.price, 0);
      } else if (v) { name = esc(v.brand !== '—' ? `${v.brand} ${v.name}` : v.name); price = v.price; }
      return `
        <li class="sum-item" data-step="${i}" title="Ir al paso ${i + 1}">
          <span class="sum-label">${esc(st.title)}</span>
          <span class="sum-name ${name ? '' : 'empty-sel'}">${name || 'Sin elegir'}</span>
          <span class="sum-price">${name ? (price ? money(price) : 'Incluido') : '—'}</span>
        </li>`;
    }).join('');

    const checks = compatChecks().map((c) => {
      const sym = { ok: '✓', warn: '!', err: '✕', pending: '·' }[c.st];
      return `<li><span class="dot ${c.st}">${sym}</span><span>${esc(c.label)}${c.st === 'warn' || c.st === 'err' ? `<br><small class="muted">${esc(c.note)}</small>` : ''}</span></li>`;
    }).join('');

    const text = encodeURIComponent(summaryText());
    const wa = STORE.whatsapp ? `<a class="btn btn-primary btn-block" target="_blank" rel="noopener" href="https://wa.me/${encodeURIComponent(STORE.whatsapp)}?text=${text}">Cotizar por WhatsApp</a>` : '';
    const mail = STORE.email ? `<a class="btn btn-block ${wa ? '' : 'btn-primary'}" href="mailto:${encodeURIComponent(STORE.email)}?subject=${encodeURIComponent('Cotización de PC')}&body=${text}">Cotizar por correo</a>` : '';

    $('summary').innerHTML = `
      <h3>Tu PC ${state.profile ? `<span class="badge badge-rec">${esc(PROFILES[state.profile])}</span>` : ''}</h3>
      ${isComplete() ? '<div class="complete-banner">✓ ¡Equipo completo y compatible!</div>' : ''}
      <ul class="sum-list">${items}</ul>
      <div class="sum-total"><span>Total</span><strong>${money(totalPrice())}</strong></div>
      <div class="power"><span>Consumo estimado</span><span><b>${est} W</b> / ${watts} W${s.psu ? '' : ' (recom.)'}</span></div>
      <div class="meter"><span class="${meterCls}" style="width:${pct}%"></span></div>
      <div class="sum-sub">Chequeo de compatibilidad</div>
      <ul class="checks">${checks}</ul>
      <div class="sum-actions">
        ${isComplete() ? wa + mail : ''}
        <button type="button" class="btn btn-block ${isComplete() && !wa && !mail ? 'btn-primary' : ''}" id="copyBtn" ${totalPrice() ? '' : 'disabled'}>Copiar resumen</button>
        <button type="button" class="btn btn-block" id="printBtn" ${isComplete() ? '' : 'disabled'}>Imprimir / Guardar PDF</button>
        <button type="button" class="btn btn-block btn-sm" id="resetBtn">Reiniciar configuración</button>
      </div>`;
  }

  function renderMobileBar() {
    const done = STEPS.filter((s) => isDone(s.key)).length;
    $('mobilebar').innerHTML = `
      <div><div class="mb-total">${money(totalPrice())}</div><div class="mb-sub">${done}/${STEPS.length} componentes · ${estimatePower(state.sel)} W</div></div>
      <a href="#summary" class="btn btn-primary btn-sm">Ver resumen</a>`;
  }

  function summaryText() {
    const lines = [`Configuración de PC${state.profile ? ' — ' + PROFILES[state.profile] : ''}`, ''];
    STEPS.forEach((st) => {
      const v = state.sel[st.key];
      if (Array.isArray(v)) v.forEach((d) => lines.push(`${st.title}: ${d.brand} ${d.name} — ${money(d.price)}`));
      else if (v) lines.push(`${st.title}: ${v.brand !== '—' ? v.brand + ' ' : ''}${v.name} — ${v.price ? money(v.price) : 'Incluido'}`);
    });
    lines.push('', `Consumo estimado: ${estimatePower(state.sel)} W`, `TOTAL: ${money(totalPrice())}`);
    return lines.join('\n');
  }

  /* ---------------- Toast ---------------- */
  let toastTimer;
  function toast(msg, ms) {
    const t = $('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), ms || 2600);
  }

  /* ---------------- Eventos ---------------- */
  function bind() {
    document.addEventListener('click', (ev) => {
      const t = ev.target;

      const card = t.closest('.card');
      if (card) {
        const step = STEPS[state.step];
        const it = step.items.find((x) => x.id === card.dataset.id);
        if (it) {
          const r = check(step.key, it, state.sel);
          if (!r.ok) toast(r.errors[0]);
          else select(state.step, it);
        }
        return;
      }
      const stepBtn = t.closest('.step-btn, .sum-item');
      if (stepBtn) {
        const i = Number(stepBtn.dataset.step);
        if (i <= firstIncomplete()) {
          goTo(i);
          if (stepBtn.classList.contains('sum-item')) document.querySelector('.panel').scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else toast('Completa primero los pasos anteriores');
        return;
      }
      const chip = t.closest('.chip');
      if (chip) { state.brand[STEPS[state.step].key] = chip.dataset.brand; renderStep(); return; }

      const segBtn = t.closest('#profileSeg button');
      if (segBtn) { setProfile(segBtn.dataset.p ? Number(segBtn.dataset.p) : null); return; }

      const heroCard = t.closest('#heroProfiles .profile-card');
      if (heroCard) {
        setProfile(Number(heroCard.dataset.profile));
        $('configurador').scrollIntoView({ behavior: 'smooth' });
        return;
      }

      switch (t.closest('button') && t.closest('button').id) {
        case 'prevBtn': goTo(state.step - 1); break;
        case 'nextBtn': goTo(state.step + 1); break;
        case 'finishBtn': $('summary').scrollIntoView({ behavior: 'smooth', block: 'start' }); break;
        case 'resetBtn': if (confirm('¿Reiniciar la configuración?')) reset(); break;
        case 'printBtn': window.print(); break;
        case 'copyBtn': copySummary(); break;
        case 'themeToggle': toggleTheme(); break;
      }
    });

    document.addEventListener('change', (ev) => {
      if (ev.target.id === 'showInc') { state.showIncompatible = ev.target.checked; renderStep(); }
      if (ev.target.id === 'sortSel') { state.sort = ev.target.value; renderStep(); }
    });
  }

  function copySummary() {
    const text = summaryText();
    const done = () => toast('Resumen copiado al portapapeles');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, () => fallbackCopy(text, done));
    } else fallbackCopy(text, done);
  }
  function fallbackCopy(text, cb) {
    const ta = document.createElement('textarea');
    ta.value = text; document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); cb(); } catch (e) { toast('No se pudo copiar'); }
    ta.remove();
  }

  function toggleTheme() {
    const root = document.documentElement;
    const isDark = root.dataset.theme ? root.dataset.theme === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset.theme = isDark ? 'light' : 'dark';
    try { localStorage.setItem('pcconfig.theme', root.dataset.theme); } catch (e) { /* ignorar */ }
  }

  /* ---------------- Inicio ---------------- */
  function init() {
    try {
      const th = localStorage.getItem('pcconfig.theme');
      if (th) document.documentElement.dataset.theme = th;
    } catch (e) { /* ignorar */ }
    if (STORE.name) { $('brandName').textContent = STORE.name; $('brandFoot').textContent = STORE.name; }
    $('year').textContent = new Date().getFullYear();
    load();
    bind();
    render();
  }

  init();
})();
