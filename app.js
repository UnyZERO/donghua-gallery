(function () {
  'use strict';

  const DATA = window.DONGHUA_DATA || { photos: [], series: [] };
  const PHOTOS = DATA.photos || [];
  const SERIES = DATA.series || [];

  const $  = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

  const state = {
    query: '',
    category: 'all',
    autoScroll: true,
    detailId: null,
    favorites: loadFavorites()
  };

  // ---------- Favorites ----------
  function loadFavorites() {
    try { return new Set(JSON.parse(localStorage.getItem('hd_favorites') || '[]')); }
    catch { return new Set(); }
  }
  function saveFavorites() {
    try { localStorage.setItem('hd_favorites', JSON.stringify([...state.favorites])); }
    catch {}
  }

  // ---------- Utility ----------
  const byId = (id) => PHOTOS.find(p => p.id === id);
  const byCategory = (cat) => cat === 'all' ? PHOTOS : PHOTOS.filter(p => p.category === cat);

  function el(tag, attrs, children) {
    const e = document.createElement(tag);
    if (attrs) for (const k in attrs) {
      if (k === 'class') e.className = attrs[k];
      else if (k === 'html') e.innerHTML = attrs[k];
      else if (k === 'text') e.textContent = attrs[k];
      else if (k.startsWith('on') && typeof attrs[k] === 'function') e.addEventListener(k.slice(2), attrs[k]);
      else e.setAttribute(k, attrs[k]);
    }
    if (children) children.forEach(c => e.appendChild(c));
    return e;
  }

  // ---------- Fuzzy search ----------
  function lev(a, b) {
    const m = a.length, n = b.length;
    if (!m) return n; if (!n) return m;
    const d = Array.from({ length: m + 1 }, (_, i) => [i]);
    for (let j = 1; j <= n; j++) d[0][j] = j;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      }
    }
    return d[m][n];
  }

  const norm = (s) => (s || '').toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();

  function scoreMatch(query, target) {
    const q = norm(query), t = norm(target);
    if (!q) return 0;
    if (t === q) return 100;
    if (t.startsWith(q)) return 90;
    if (t.includes(q)) return 70;

    const qTokens = q.split(' ').filter(Boolean);
    const tTokens = t.split(' ').filter(Boolean);
    let total = 0;
    for (const qt of qTokens) {
      let best = 0;
      for (const tt of tTokens) {
        const d = lev(qt, tt);
        const sim = 1 - d / Math.max(qt.length, tt.length);
        if (sim > 0.55) best = Math.max(best, sim);
      }
      if (best === 0) return 0;
      total += best * 20;
    }
    return total / qTokens.length;
  }

  function searchPhotos(query, list) {
    if (!query.trim()) return list;
    return list
      .map(p => {
        const fields = [p.title, p.series, p.description || '', ...(p.tags || [])];
        const score = Math.max(...fields.map(f => scoreMatch(query, f)));
        return { p, score };
      })
      .filter(r => r.score > 0)
      .sort((a, b) => b.score - a.score)
      .map(r => r.p);
  }

  // ---------- Toast ----------
  let toastTimer;
  function toast(msg) {
    const t = $('#toast');
    if (!t) return;
    t.textContent = msg;
    t.hidden = false;
    requestAnimationFrame(() => t.classList.add('show'));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      t.classList.remove('show');
      setTimeout(() => { t.hidden = true; }, 300);
    }, 2200);
  }

  // ---------- Render: Hero tags ----------
  function renderHeroTags() {
    const wrap = $('#heroTags');
    if (!wrap) return;
    wrap.innerHTML = '';
    const popular = ['Tale of Herding Gods', 'Beyond Time', 'One Slash Through the Heavens', 'Battle Through the Heavens', 'Poster'];
    popular.forEach(label => {
      wrap.appendChild(el('button', {
        class: 'chip',
        text: label,
        onclick: () => {
          const input = $('#searchInput');
          if (input) input.value = label;
          state.query = label;
          const clear = $('#searchClear');
          if (clear) clear.hidden = false;
          renderGallery();
          const gallery = $('#gallery');
          if (gallery) gallery.scrollIntoView({ behavior: 'smooth' });
        }
      }));
    });
  }

  // ---------- Render: Stats ----------
  function renderStats() {
    const pEl = $('#statPhotos');
    const sEl = $('#statSeries');
    if (pEl) pEl.textContent = PHOTOS.length;
    if (sEl) sEl.textContent = SERIES.length;
  }

  // ---------- Render: Featured carousel ----------
  function renderFeatured() {
    const carousel = $('#featuredCarousel');
    if (!carousel) return;
    carousel.innerHTML = '';
    const featured = PHOTOS.filter(p => p.category === 'character' || p.category === 'random').slice(0, 10);
    featured.forEach(p => {
      const card = el('div', {
        class: 'carousel-card',
        'data-photo-id': p.id,
        onclick: () => openDetail(p.id)
      });
      card.appendChild(el('img', { src: p.url, alt: p.title || 'Donghua', loading: 'lazy' }));
      card.appendChild(el('div', {
        class: 'carousel-card__label',
        html: `${escapeHtml(p.title || '')}<small>${escapeHtml(p.series || '')}</small>`
      }));
      carousel.appendChild(card);
    });
  }

  // ---------- Render: Characters ----------
  function renderCharacters() {
    const grid = $('#characterGrid');
    if (!grid) return;
    grid.innerHTML = '';
    const chars = PHOTOS.filter(p => p.category === 'character');
    chars.forEach(p => {
      const card = el('div', {
        class: 'character-card',
        'data-photo-id': p.id,
        onclick: () => openDetail(p.id)
      });
      const frame = el('div', { class: 'character-card__frame' });
      frame.appendChild(el('img', { src: p.url, alt: p.title || 'Character', loading: 'lazy' }));
      card.appendChild(frame);
      card.appendChild(el('div', { class: 'character-card__name', text: p.title || '' }));
      card.appendChild(el('div', { class: 'character-card__series', text: p.series || '' }));
      grid.appendChild(card);
    });
  }

  // ---------- Render: Masonry gallery ----------
  function renderGallery() {
    const masonry = $('#masonry');
    const empty = $('#galleryEmpty');
    if (!masonry) return;
    masonry.innerHTML = '';

    let list = byCategory(state.category);
    list = searchPhotos(state.query, list);

    if (!list.length) {
      if (empty) empty.hidden = false;
      return;
    }
    if (empty) empty.hidden = true;

    list.forEach(p => {
      const item = el('div', {
        class: 'masonry-item',
        'data-photo-id': p.id,
        onclick: () => openDetail(p.id)
      });
      item.style.aspectRatio = String(p.ratio || 1);

      const img = el('img', { src: p.url, alt: p.title || 'Donghua', loading: 'lazy' });
      img.addEventListener('load', () => {
        if (img.naturalWidth && img.naturalHeight) {
          item.style.aspectRatio = `${img.naturalWidth} / ${img.naturalHeight}`;
        }
      });

      item.appendChild(img);
      item.appendChild(el('span', { class: 'masonry-item__cat', text: p.category }));
      item.appendChild(el('div', {
        class: 'masonry-item__overlay',
        html: `<b>${escapeHtml(p.title || '')}</b><small>${escapeHtml(p.series || '')}</small>`
      }));
      masonry.appendChild(item);
    });
  }

  // ---------- Render: Filters ----------
  function renderFilters() {
    const filters = $('#filters');
    if (!filters) return;
    filters.innerHTML = '';
    const cats = ['all', 'random', 'character', 'poster'];
    cats.forEach(cat => {
      const btn = el('button', {
        class: 'filter-chip' + (state.category === cat ? ' active' : ''),
        text: cat === 'all' ? 'All' : cat.charAt(0).toUpperCase() + cat.slice(1),
        onclick: () => {
          state.category = cat;
          $$('.filter-chip', filters).forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          renderGallery();
        }
      });
      filters.appendChild(btn);
    });
  }

  // ---------- Render: Series posters ----------
  function renderPosters() {
    const row = $('#posterRow');
    if (!row) return;
    row.innerHTML = '';
    const posters = PHOTOS.filter(p => p.category === 'poster');
    posters.forEach(p => {
      const card = el('div', {
        class: 'poster',
        'data-photo-id': p.id,
        onclick: () => openDetail(p.id)
      });
      card.appendChild(el('img', { src: p.url, alt: p.title || 'Poster', loading: 'lazy' }));
      card.appendChild(el('div', { class: 'poster__label', text: p.title || '' }));
      row.appendChild(card);
    });
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  // ---------- Detail overlay ----------
  function applyDetailLayout(ratio) {
    const overlay = $('#detailOverlay');
    if (!overlay) return;
    overlay.classList.remove('is-wide', 'is-strip');
    if (ratio <= 0.45) {
      overlay.classList.add('is-strip');
    } else if (ratio >= 1.2) {
      overlay.classList.add('is-wide');
    }
  }

  function populateRelated(p) {
    const id = p.id;
    const overlay = $('#detailOverlay');
    const isWideOrStrip = overlay.classList.contains('is-wide') || overlay.classList.contains('is-strip');

    const sameSeries = PHOTOS.filter(x => x.id !== id && x.series && x.series === p.series);
    const sameCat = PHOTOS.filter(x => x.id !== id && x.category === p.category && (x.series !== p.series));
    const relatedRight = [...sameSeries, ...sameCat].slice(0, 4);
    const relatedBottom = PHOTOS.filter(x => x.id !== id && !relatedRight.includes(x)).slice(0, 12);

    const rr = $('#detailRelatedRight');
    const rb = $('#detailRelatedBottom');

    if (isWideOrStrip) {
      if (rr) rr.innerHTML = '';
      const combined = [...relatedRight, ...relatedBottom].slice(0, 16);
      if (rb) {
        rb.innerHTML = '';
        combined.forEach(r => rb.appendChild(relatedCard(r)));
      }
    } else {
      if (rr) {
        rr.innerHTML = '';
        relatedRight.forEach(r => rr.appendChild(relatedCard(r)));
      }
      if (rb) {
        rb.innerHTML = '';
        relatedBottom.forEach(r => rb.appendChild(relatedCard(r)));
      }
    }
  }

  function openDetail(id, push = true) {
    const p = byId(id);
    if (!p) return;
    state.detailId = id;

    applyDetailLayout(p.ratio || 1);

    const detailImg = $('#detailImage');
    detailImg.src = p.url;
    detailImg.alt = p.title || 'Donghua';
    detailImg.dataset.photoId = id;
    detailImg.onload = () => {
      if (detailImg.naturalWidth && detailImg.naturalHeight) {
        applyDetailLayout(detailImg.naturalWidth / detailImg.naturalHeight);
        populateRelated(p);
      }
    };

    $('#detailTitle').textContent = p.title || '';
    $('#detailSeries').textContent = p.series || '';
    $('#detailDesc').textContent = p.description || '';

    const tagsWrap = $('#detailTags');
    tagsWrap.innerHTML = '';
    (p.tags || []).forEach(t => tagsWrap.appendChild(el('span', { text: '#' + t })));

    populateRelated(p);
    updateFavBtn($('#detailFavBtn'), id);

    const overlay = $('#detailOverlay');
    overlay.hidden = false;
    document.body.style.overflow = 'hidden';

    if (push) {
      history.pushState({ detailId: id }, '', '?photo=' + encodeURIComponent(id));
    }
  }

  function relatedCard(p) {
    const card = el('div', {
      class: 'related-card',
      'data-photo-id': p.id,
      onclick: (e) => {
        e.stopPropagation();
        openDetail(p.id);
      }
    });
    const img = el('img', { src: p.url, alt: p.title || 'Related', loading: 'lazy' });
    img.style.aspectRatio = String(p.ratio || 1);
    img.addEventListener('load', () => {
      if (img.naturalWidth && img.naturalHeight) {
        img.style.aspectRatio = `${img.naturalWidth} / ${img.naturalHeight}`;
      }
    });
    card.appendChild(img);
    return card;
  }

  function closeDetail(push = true) {
    const overlay = $('#detailOverlay');
    if (overlay) overlay.hidden = true;
    document.body.style.overflow = '';
    state.detailId = null;
    if (push && location.search.includes('photo=')) {
      history.pushState({}, '', location.pathname);
    }
  }

  function updateFavBtn(btn, id) {
    if (!btn) return;
    btn.textContent = state.favorites.has(id) ? '♥ Saved' : '♡ Save';
  }

  // ---------- Context menu ----------
  let contextTarget = null;
  const contextMenu = $('#contextMenu');

  document.addEventListener('contextmenu', (e) => {
    const photoEl = e.target.closest('[data-photo-id]');
    if (!photoEl) return;
    e.preventDefault();
    contextTarget = photoEl.dataset.photoId;

    const x = Math.min(e.clientX, window.innerWidth - 230);
    const y = Math.min(e.clientY, window.innerHeight - 280);
    contextMenu.style.left = x + 'px';
    contextMenu.style.top = y + 'px';
    contextMenu.hidden = false;
  });

  document.addEventListener('click', () => { if (contextMenu) contextMenu.hidden = true; });
  document.addEventListener('scroll', () => { if (contextMenu) contextMenu.hidden = true; }, { passive: true });
  window.addEventListener('resize', () => { if (contextMenu) contextMenu.hidden = true; });

  if (contextMenu) {
    contextMenu.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-action]');
      if (!btn || !contextTarget) return;
      const action = btn.dataset.action;
      const p = byId(contextTarget);
      contextMenu.hidden = true;
      if (!p) return;

      switch (action) {
        case 'copy':     copyImage(p); break;
        case 'download': downloadImage(p); break;
        case 'favorite': toggleFavorite(p); break;
        case 'open':     openDetail(p.id); break;
        case 'share':    sharePhoto(p); break;
        case 'info':     toast(`${p.title || 'Photo'} — ${p.series || 'Donghua'}`); break;
      }
    });
  }

  async function copyImage(p) {
    try {
      const res = await fetch(p.url, { mode: 'cors' });
      const blob = await res.blob();
      const type = blob.type || 'image/jpeg';
      await navigator.clipboard.write([new ClipboardItem({ [type]: blob })]);
      toast('Image copied to clipboard ✓');
    } catch {
      try {
        await navigator.clipboard.writeText(p.url);
        toast('Image URL copied ✓');
      } catch {
        toast('Could not copy image');
      }
    }
  }

  function downloadImage(p) {
    const a = document.createElement('a');
    a.href = p.url;
    a.download = (p.id + '_' + (p.title || 'photo').replace(/\s+/g, '_') + '.jpg');
    a.target = '_blank';
    a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    a.remove();
    toast('Download started ⤓');
  }

  function toggleFavorite(p) {
    if (state.favorites.has(p.id)) {
      state.favorites.delete(p.id);
      toast('Removed from favorites');
    } else {
      state.favorites.add(p.id);
      toast('Saved to favorites ♥');
    }
    saveFavorites();
    if (state.detailId === p.id) updateFavBtn($('#detailFavBtn'), p.id);
  }

  async function sharePhoto(p) {
    const url = location.origin + location.pathname + '?photo=' + encodeURIComponent(p.id);
    if (navigator.share) {
      try { await navigator.share({ title: p.title || 'Donghua', url }); return; } catch {}
    }
    try {
      await navigator.clipboard.writeText(url);
      toast('Link copied ✓');
    } catch {
      toast(url);
    }
  }

  // ---------- Search input ----------
  function setupSearch() {
    const input = $('#searchInput');
    const clear = $('#searchClear');
    if (!input) return;

    const update = () => {
      state.query = input.value;
      if (clear) clear.hidden = !input.value;
      renderGallery();
    };
    input.addEventListener('input', update);
    if (clear) {
      clear.addEventListener('click', () => {
        input.value = '';
        state.query = '';
        clear.hidden = true;
        renderGallery();
        input.focus();
      });
    }

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const gallery = document.getElementById('gallery');
        if (gallery) gallery.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  // ---------- Auto-scroll carousel (never pauses on hover/scroll) ----------
  function setupAutoScroll() {
    const carousel = $('#featuredCarousel');
    const toggle = $('#autoScrollToggle');
    if (!carousel || !toggle) return;

    let scrollDir = 1;
    let lastTs = 0;
    let pos = carousel.scrollLeft;
    const speed = 0.075;

    carousel.style.scrollBehavior = 'auto';

    function syncToggle() {
      toggle.setAttribute('aria-pressed', String(state.autoScroll));
      toggle.innerHTML = state.autoScroll
        ? '<span class="dot"></span> ⏸ Pause Auto-Scroll'
        : '<span class="dot"></span> ▶ Resume Auto-Scroll';
    }
    syncToggle();

    function tick(ts) {
      if (!lastTs) lastTs = ts;
      const dt = Math.min(ts - lastTs, 64);
      lastTs = ts;

      const current = carousel.scrollLeft;
      if (Math.abs(current - pos) > 1.5) pos = current;

      if (state.autoScroll && document.visibilityState === 'visible') {
        const maxScroll = carousel.scrollWidth - carousel.clientWidth;
        if (maxScroll > 4) {
          pos += scrollDir * speed * dt;
          if (pos >= maxScroll) { pos = maxScroll; scrollDir = -1; }
          if (pos <= 0) { pos = 0; scrollDir = 1; }
          carousel.scrollLeft = pos;
        }
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);

    toggle.addEventListener('click', () => {
      state.autoScroll = !state.autoScroll;
      syncToggle();
    });
  }

  // ---------- Parallax ----------
  function setupParallax() {
    const items = $$('[data-parallax]');
    if (!items.length) return;
    let ticking = false;

    const update = () => {
      const vh = window.innerHeight;
      items.forEach(el => {
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const offset = (vh / 2 - center) * parseFloat(el.dataset.parallax);
        el.style.transform = `translateY(${offset.toFixed(1)}px)`;
      });
      ticking = false;
    };

    window.addEventListener('scroll', () => {
      if (!ticking) { requestAnimationFrame(update); ticking = true; }
    }, { passive: true });
    update();
  }

  // ---------- Scroll reveal ----------
  function setupReveal() {
    const targets = $$('.section-head, .cutout-row');
    if (!('IntersectionObserver' in window)) {
      targets.forEach(t => t.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

    targets.forEach(t => { t.classList.add('reveal'); io.observe(t); });
  }

  // ---------- Smooth scroll ----------
  function setupSmoothScroll() {
    $$('a[href^="#"]').forEach(a => {
      a.addEventListener('click', (e) => {
        const href = a.getAttribute('href');
        if (href.length < 2) return;
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  // ---------- Detail events ----------
  function setupDetailEvents() {
    const closeBtn = $('#detailClose');
    if (closeBtn) closeBtn.addEventListener('click', () => closeDetail());

    const overlay = $('#detailOverlay');
    if (overlay) {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeDetail();
      });

      overlay.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-action]');
        if (!btn || !state.detailId) return;
        const p = byId(state.detailId);
        if (!p) return;
        switch (btn.dataset.action) {
          case 'copy':     copyImage(p); break;
          case 'download': downloadImage(p); break;
          case 'favorite': toggleFavorite(p); updateFavBtn($('#detailFavBtn'), p.id); break;
        }
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && overlay && !overlay.hidden) closeDetail();
    });

    window.addEventListener('popstate', () => {
      const params = new URLSearchParams(location.search);
      const id = params.get('photo');
      if (id) openDetail(id, false);
      else closeDetail(false);
    });
  }

  // ---------- Init ----------
  function init() {
    const y = $('#year');
    if (y) y.textContent = new Date().getFullYear();

    renderStats();
    renderHeroTags();
    renderFilters();
    renderFeatured();
    renderCharacters();
    renderPosters();
    renderGallery();

    setupSearch();
    setupAutoScroll();
    setupParallax();
    setupReveal();
    setupSmoothScroll();
    setupDetailEvents();

    const params = new URLSearchParams(location.search);
    const id = params.get('photo');
    if (id && byId(id)) openDetail(id, false);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
