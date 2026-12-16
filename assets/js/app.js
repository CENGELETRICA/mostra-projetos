/* Mostra de Projetos | Engenharia Elétrica
   Lógica da página. Os conteúdos ficam em data/projetos.js — não é preciso editar este arquivo. */
{
  'use strict';

  const DATA = window.MOSTRA;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const list = v => (Array.isArray(v) ? v : v ? [v] : []).filter(x => x !== '' && x != null);
  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FALLBACK = 'assets/img/exemplos/exemplo-1.svg';

  const I = {
    users: '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="6" cy="5" r="2.6" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M1.5 13.5c.6-2.5 2.3-3.8 4.5-3.8s3.9 1.3 4.5 3.8M10.8 2.7a2.5 2.5 0 0 1 0 4.7M12.3 9.9c1.2.5 2 1.7 2.3 3.6" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
    arrow: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    photos: '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="1.5" y="3.5" width="13" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="8" cy="8.5" r="2.4" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M5.5 3.5 6.5 2h3l1 1.5" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>',
    close: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
    link: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6.8 9.2a3 3 0 0 0 4.2 0l2.1-2.1a3 3 0 0 0-4.2-4.2l-.8.8M9.2 6.8a3 3 0 0 0-4.2 0L2.9 8.9a3 3 0 0 0 4.2 4.2l.8-.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
    left: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    right: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3 5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    ext: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M9 2.5h4.5V7M13.5 2.5 7 9M11.5 9.5v3a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1h3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };

  if (!DATA || !Array.isArray(DATA.disciplinas) || !DATA.disciplinas.length) {
    $('#erro').hidden = false;
    $('#trace').style.display = 'none';
  } else {
    init();
  }

  function init() {
    const discs = DATA.disciplinas;
    const byDisc = new Map();
    const byProj = new Map();
    const idOk = /^[a-z0-9-]+$/;

    /* ---- Leitura e validação dos dados ---- */
    discs.forEach(d => {
      d.projetos = Array.isArray(d.projetos) ? d.projetos : [];
      byDisc.set(d.id, d);
      d.projetos.forEach((p, i) => {
        if (!p.id) { p.id = `${d.id}-${i + 1}`; console.warn(`[Mostra] Projeto sem "id" em ${d.nome}; usando "${p.id}".`); }
        if (!idOk.test(p.id)) console.warn(`[Mostra] O id "${p.id}" deve conter só letras minúsculas, números e hífens.`);
        if (byProj.has(p.id) || byDisc.has(p.id)) console.warn(`[Mostra] id repetido: "${p.id}". Cada projeto precisa de um id único.`);
        if (!p.titulo) console.warn(`[Mostra] Projeto "${p.id}" está sem "titulo".`);
        p.fotos = list(p.fotos).map(f => typeof f === 'string' ? { src: f } : f).filter(f => f && f.src);
        p._d = d;
        byProj.set(p.id, p);
      });
    });

    /* ---- Textos do site ---- */
    const site = DATA.site || {};
    $$('[data-site]').forEach(el => { const v = site[el.dataset.site]; if (v) el.textContent = v; });
    if (site.titulo) document.title = `${site.titulo}${site.subtitulo ? ' | ' + site.subtitulo : ''}`;

    const total = discs.reduce((n, d) => n + d.projetos.length, 0);
    const fotos = discs.reduce((n, d) => n + d.projetos.reduce((m, p) => m + p.fotos.length, 0), 0);
    const alunos = new Set();
    discs.forEach(d => d.projetos.forEach(p => { if (!p.exemplo) list(p.alunos).forEach(a => alunos.add(String(a).trim().toLowerCase())); }));
    const stats = [[discs.length, discs.length === 1 ? 'disciplina' : 'disciplinas'], [total, total === 1 ? 'projeto' : 'projetos']];
    if (alunos.size) stats.push([alunos.size, alunos.size === 1 ? 'estudante' : 'estudantes']);
    else stats.push([fotos, fotos === 1 ? 'fotografia' : 'fotografias']);
    $('#stats').innerHTML = stats.map(([n, t]) => `<li><strong>${n}</strong>${t}</li>`).join('');
    if (discs.some(d => d.projetos.some(p => p.exemplo))) $('#aviso').hidden = false;

    drawTrace();

    /* ---- Abas ---- */
    const tabs = $('#tabs');
    const ind = $('#ind');
    tabs.insertAdjacentHTML('beforeend', discs.map(d =>
      `<button class="tab" role="tab" id="tab-${esc(d.id)}" data-d="${esc(d.id)}" aria-selected="false" aria-controls="painel" tabindex="-1">${esc(d.nome)}<span class="n" aria-label="${d.projetos.length} projetos">${d.projetos.length}</span></button>`
    ).join(''));

    tabs.addEventListener('click', e => {
      const b = e.target.closest('.tab');
      if (b) go(b.dataset.d);
    });
    tabs.addEventListener('keydown', e => {
      const all = $$('.tab', tabs);
      const i = all.indexOf(document.activeElement);
      if (i < 0) return;
      let j = null;
      if (e.key === 'ArrowRight') j = (i + 1) % all.length;
      if (e.key === 'ArrowLeft') j = (i - 1 + all.length) % all.length;
      if (e.key === 'Home') j = 0;
      if (e.key === 'End') j = all.length - 1;
      if (j === null) return;
      e.preventDefault();
      all[j].focus();
      go(all[j].dataset.d);
    });

    function moveInd() {
      const a = $('.tab[aria-selected="true"]', tabs);
      if (!a) return;
      const pad = parseFloat(getComputedStyle(a).paddingLeft) || 0;
      ind.style.width = `${a.offsetWidth - 2 * pad}px`;
      ind.style.transform = `translateX(${a.offsetLeft + pad}px)`;
    }
    new ResizeObserver(moveInd).observe(tabs);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(moveInd);

    /* ---- Painel da disciplina ---- */
    const panel = $('#painel');
    let cur = null;
    let swapTimer = null;

    function selectDisc(d) {
      if (cur === d) return;
      const first = !cur;
      cur = d;
      $$('.tab', tabs).forEach(t => {
        const on = t.dataset.d === d.id;
        t.setAttribute('aria-selected', on);
        t.tabIndex = on ? 0 : -1;
        if (on) {
          panel.setAttribute('aria-labelledby', t.id);
          tabs.scrollTo({ left: t.offsetLeft - (tabs.clientWidth - t.offsetWidth) / 2, behavior: first || reduced() ? 'auto' : 'smooth' });
        }
      });
      moveInd();

      const bar = $('.tabs-bar');
      const mainTop = $('#conteudo').getBoundingClientRect().top + window.scrollY - bar.offsetHeight;
      if (!first && window.scrollY > mainTop) window.scrollTo({ top: mainTop, behavior: reduced() ? 'auto' : 'smooth' });

      clearTimeout(swapTimer);
      if (first || reduced()) { renderPanel(d); return; }
      panel.classList.add('out');
      swapTimer = setTimeout(() => {
        renderPanel(d);
        requestAnimationFrame(() => panel.classList.remove('out'));
      }, 190);
    }

    function renderPanel(d) {
      const n = d.projetos.length;
      panel.innerHTML = `
        <div class="p-head">
          <div><h2>${esc(d.nome)}</h2>${d.descricao ? `<p>${esc(d.descricao)}</p>` : ''}</div>
          <span class="p-count">${n} ${n === 1 ? 'projeto' : 'projetos'}</span>
        </div>
        ${n ? `<div class="grid">${d.projetos.map(card).join('')}</div>`
            : `<div class="empty">Ainda não há projetos publicados nesta disciplina.</div>`}`;
    }

    function card(p, i) {
      const capa = p.fotos[0];
      const alunos = list(p.alunos);
      const resumo = p.resumo || list(p.descricao)[0] || '';
      return `
      <article class="card" style="--i:${i}">
        <div class="ph">
          <img src="${esc(capa ? capa.src : FALLBACK)}" alt="${esc(capa && capa.alt || `Fotografia do projeto ${p.titulo || ''}`)}" loading="lazy" decoding="async">
          ${p.exemplo ? '<span class="badge">Exemplo</span>' : ''}
          ${p.fotos.length > 1 ? `<span class="nfot">${I.photos}${p.fotos.length}<span class="sr"> fotografias</span></span>` : ''}
        </div>
        <div class="cb">
          <h3><a href="#${esc(p.id)}">${esc(p.titulo || 'Projeto sem título')}</a></h3>
          ${alunos.length ? `<p class="who">${I.users}<span>${alunos.map(esc).join(', ')}</span></p>` : ''}
          ${resumo ? `<p class="desc">${esc(resumo)}</p>` : ''}
          ${list(p.tags).length ? `<ul class="chips" aria-label="Palavras-chave">${list(p.tags).slice(0, 4).map(t => `<li class="chip">${esc(t)}</li>`).join('')}</ul>` : ''}
        </div>
        <div class="more" aria-hidden="true"><span>Ver detalhes</span>${I.arrow}</div>
      </article>`;
    }

    /* ---- Janela de detalhes ---- */
    const modal = $('#modal');
    let openP = null;
    let returnTo = null;
    let gIndex = 0;

    function openProj(p) {
      if (openP === p && modal.open) return;
      if (!modal.open) returnTo = document.activeElement;
      openP = p;
      renderModal(p);
      if (!modal.open) {
        modal.classList.remove('closing');
        modal.showModal();
        document.documentElement.classList.add('lock');
      }
      $('.m-scroll', modal).scrollTop = 0;
      $('.ibtn.x', modal).focus({ preventScroll: true });
      document.title = `${p.titulo} | ${(DATA.site && DATA.site.titulo) || 'Mostra de Projetos'}`;
    }

    function closeModal() {
      if (!modal.open) { openP = null; return; }
      const p = openP;
      openP = null;
      const done = () => {
        modal.classList.remove('closing');
        modal.close();
        document.documentElement.classList.remove('lock');
        const a = p && panel.querySelector(`a[href="#${CSS.escape(p.id)}"]`);
        (a || returnTo || document.body).focus({ preventScroll: !!a });
      };
      const s = DATA.site || {};
      document.title = `${s.titulo || 'Mostra de Projetos'}${s.subtitulo ? ' | ' + s.subtitulo : ' | Engenharia Elétrica'}`;
      if (reduced()) return done();
      modal.classList.add('closing');
      setTimeout(done, 190);
    }

    function renderModal(p) {
      const d = p._d;
      const alunos = list(p.alunos);
      const prof = p.professor || p.orientador || '';
      const desc = list(p.descricao).length ? list(p.descricao) : list(p.resumo);
      const tec = list(p.tecnico).filter(t => t && t.rotulo);
      const tags = list(p.tags);
      const links = list(p.links).filter(l => l && l.url && /^(https?:\/\/|\.{0,2}\/|[\w-]+\/|[\w.-]+\.\w+$)/i.test(l.url));
      const fotos = p.fotos.length ? p.fotos : [{ src: FALLBACK, legenda: 'Sem fotografia cadastrada' }];
      const idx = d.projetos.indexOf(p);
      const prev = d.projetos[idx - 1];
      const next = d.projetos[idx + 1];
      const iniciais = n => String(n).replace(/\(.*?\)/g, '').trim().split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase() || '?';

      modal.innerHTML = `
      <div class="m-scroll">
        <div class="m-bar">
          <span class="crumb"><b>${esc(d.nome)}</b> · Projeto ${idx + 1} de ${d.projetos.length}</span>
          <button class="ibtn copy" type="button" aria-label="Copiar link deste projeto" title="Copiar link">${I.link}</button>
          <button class="ibtn x" type="button" aria-label="Fechar detalhes" title="Fechar (Esc)">${I.close}</button>
        </div>
        <div class="m-title">
          <h2 id="m-titulo">${esc(p.titulo || 'Projeto sem título')}${p.exemplo ? '<span class="tag-ex">Exemplo</span>' : ''}</h2>
          ${alunos.length ? `<p class="who">${I.users}<span>${alunos.map(esc).join(', ')}</span></p>` : ''}
        </div>
        <div class="gal">
          <div class="g-main">
            <div class="g-track" tabindex="0" aria-label="Galeria de fotografias">
              ${fotos.map((f, i) => `<figure class="g-slide" aria-label="Foto ${i + 1} de ${fotos.length}"><img src="${esc(f.src)}" alt="${esc(f.alt || f.legenda || `Fotografia ${i + 1} do projeto ${p.titulo || ''}`)}" ${i ? 'loading="lazy"' : ''} decoding="async"></figure>`).join('')}
            </div>
            ${fotos.length > 1 ? `
              <button class="ibtn g-nav g-prev" type="button" aria-label="Foto anterior">${I.left}</button>
              <button class="ibtn g-nav g-next" type="button" aria-label="Próxima foto">${I.right}</button>
              <span class="g-count" aria-live="polite"></span>` : ''}
          </div>
          <p class="g-cap"></p>
          ${fotos.length > 1 ? `<div class="g-thumbs">${fotos.map((f, i) => `<button class="g-thumb" type="button" data-i="${i}" aria-label="Ver foto ${i + 1}"><img src="${esc(f.src)}" alt="" loading="lazy"></button>`).join('')}</div>` : ''}
        </div>
        <div class="m-body">
          <div>
            <h3>Sobre o projeto</h3>
            <div class="prose">${desc.map(t => `<p>${esc(t)}</p>`).join('') || '<p>Descrição ainda não cadastrada.</p>'}</div>
            ${links.length ? `<div class="links">${links.map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.rotulo || 'Link')}${I.ext}</a>`).join('')}</div>` : ''}
          </div>
          <aside class="spec" aria-label="Ficha do projeto">
            <section>
              <h3>Integrantes</h3>
              ${alunos.length ? `<ul class="people">${alunos.map(a => `<li><span class="avatar" aria-hidden="true">${esc(iniciais(a))}</span>${esc(a)}</li>`).join('')}</ul>` : '<p class="foot-s">Não informado.</p>'}
              <dl class="meta">
                ${prof ? `<dt>Professor Ministrador da Disciplina</dt><dd>${esc(prof)}</dd>` : ''}
                <dt>Disciplina</dt><dd>${esc(d.nome)}</dd>
                ${p.semestre ? `<dt>Semestre</dt><dd>${esc(p.semestre)}</dd>` : ''}
              </dl>
            </section>
            ${tec.length ? `<section>
              <h3>Detalhes técnicos</h3>
              <dl class="tech">${tec.map(t => {
                const v = list(t.valor);
                return `<dt>${esc(t.rotulo)}</dt><dd>${v.length > 1 ? `<ul>${v.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : esc(v[0] || '—')}</dd>`;
              }).join('')}</dl>
            </section>` : ''}
            ${tags.length ? `<section><h3>Palavras-chave</h3><ul class="chips">${tags.map(t => `<li class="chip">${esc(t)}</li>`).join('')}</ul></section>` : ''}
          </aside>
        </div>
        ${prev || next ? `<nav class="m-foot" aria-label="Outros projetos de ${esc(d.nome)}">
          ${prev ? `<a class="pn prev" href="#${esc(prev.id)}"><small>← Projeto anterior</small><span>${esc(prev.titulo)}</span></a>` : ''}
          ${next ? `<a class="pn next" href="#${esc(next.id)}"><small>Próximo projeto →</small><span>${esc(next.titulo)}</span></a>` : ''}
        </nav>` : ''}
      </div>`;

      gIndex = 0;
      const track = $('.g-track', modal);
      const update = () => {
        const i = Math.round(track.scrollLeft / Math.max(1, track.clientWidth));
        gIndex = Math.min(Math.max(i, 0), fotos.length - 1);
        const f = fotos[gIndex];
        $('.g-cap', modal).textContent = f.legenda || '';
        const c = $('.g-count', modal);
        if (c) c.textContent = `${gIndex + 1} / ${fotos.length}`;
        const pv = $('.g-prev', modal), nx = $('.g-next', modal);
        if (pv) pv.disabled = gIndex === 0;
        if (nx) nx.disabled = gIndex === fotos.length - 1;
        $$('.g-thumb', modal).forEach((t, k) => t.setAttribute('aria-current', k === gIndex));
      };
      let raf = 0;
      track.addEventListener('scroll', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); }, { passive: true });
      update();
    }

    function goPhoto(i) {
      const track = $('.g-track', modal);
      if (!track) return;
      const n = track.children.length;
      const j = Math.min(Math.max(i, 0), n - 1);
      track.scrollTo({ left: j * track.clientWidth, behavior: reduced() ? 'auto' : 'smooth' });
    }

    modal.addEventListener('click', e => {
      if (e.target === modal) return leave();
      if (e.target.closest('.ibtn.x')) return leave();
      if (e.target.closest('.g-prev')) return goPhoto(gIndex - 1);
      if (e.target.closest('.g-next')) return goPhoto(gIndex + 1);
      const th = e.target.closest('.g-thumb');
      if (th) return goPhoto(+th.dataset.i);
      if (e.target.closest('.ibtn.copy')) return copyLink();
    });
    modal.addEventListener('cancel', e => { e.preventDefault(); leave(); });
    modal.addEventListener('keydown', e => {
      if (e.target.closest && e.target.closest('input, textarea')) return;
      if (e.key === 'ArrowLeft') { e.preventDefault(); goPhoto(gIndex - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); goPhoto(gIndex + 1); }
    });

    function leave() {
      if (openP) setHash(openP._d.id);
      else closeModal();
    }

    async function copyLink() {
      try {
        await navigator.clipboard.writeText(location.href);
        toast('Link do projeto copiado');
      } catch (err) {
        toast('Copie o endereço exibido na barra do navegador');
      }
    }

    const toastEl = $('#toast');
    let toastT = 0;
    function toast(msg) {
      toastEl.textContent = msg;
      toastEl.classList.add('on');
      clearTimeout(toastT);
      toastT = setTimeout(() => toastEl.classList.remove('on'), 2200);
    }

    /* ---- Navegação pelo endereço (#disciplina ou #projeto) ---- */
    function setHash(id) {
      if (location.hash.slice(1) === id) route();
      else location.hash = id;
    }
    function go(id) { setHash(id); }

    function route() {
      let h = '';
      try { h = decodeURIComponent(location.hash.slice(1)); } catch (e) { h = ''; }
      if (byProj.has(h)) {
        const p = byProj.get(h);
        selectDisc(p._d);
        openProj(p);
        return;
      }
      if (byDisc.has(h)) selectDisc(byDisc.get(h));
      else if (!cur) selectDisc(discs[0]);
      closeModal();
    }

    window.addEventListener('hashchange', route);
    route();

    /* Imagem que não carrega → espaço reservado */
    document.addEventListener('error', e => {
      const im = e.target;
      if (im && im.tagName === 'IMG' && !im.dataset.fb) { im.dataset.fb = '1'; im.src = FALLBACK; }
    }, true);

    /* Voltar ao topo sem alterar a aba */
    $('.to-top').addEventListener('click', e => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: reduced() ? 'auto' : 'smooth' });
    });
    $('.skip').addEventListener('click', e => {
      e.preventDefault();
      const m = $('#conteudo');
      m.focus();
      m.scrollIntoView();
    });
  }

  /* Traço de osciloscópio no cabeçalho: senoide → onda quadrada */
  function drawTrace() {
    const path = $('#trace-path');
    if (!path) return;
    const y0 = 32;
    let d = `M0 ${y0} H210`;
    for (let x = 210; x <= 650; x += 4) d += ` L${x} ${(y0 - 18 * Math.sin(((x - 210) / 440) * Math.PI * 6)).toFixed(2)}`;
    d += ` L670 ${y0}`;
    let hi = true;
    for (let x = 700; x < 1060; x += 45) { d += ` H${x} V${hi ? y0 - 16 : y0 + 16}`; hi = !hi; }
    d += ` H1060 V${y0} H1200`;
    path.setAttribute('d', d);
    if (!reduced()) $('#trace').classList.add('draw');
  }
}
