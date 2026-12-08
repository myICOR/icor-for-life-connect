import { ItemView, Notice, setIcon } from 'obsidian';
import { BASE_URL, VIEW_TYPE, REFLECTIONS_FOLDER, REFLECTIONS_SUBDIR } from '../constants.js';
import { MARK_WEIGHT, drawMark } from '../mark.js';
import { PAGES, PAGE_ALIASES, pageFor } from '../nav.js';
import { kickerDate } from '../ui-bits.js';
import { PLACE_MARK_SVG } from '../place-marks.js';
import { DAYS, homeModel, shortDate } from '../home-model.js';
import { FOLDERS, BUILTIN_FOLDERS, nameOf } from '../folders.js';
import { openInSystemBrowser } from '../sign-in.js';

/* ------------------------------------------------------------------------- *
 * Dashboard view
 * ------------------------------------------------------------------------- */

class DashboardView extends ItemView {
  constructor(leaf, plugin) {
    super(leaf);
    this.plugin = plugin;
  }

  /* The lessons read for "Up next" are the plugin's, so api.journey() can name the lesson too. */
  get lessonCache() {
    if (!(this.plugin.lessonCache instanceof Map)) this.plugin.lessonCache = new Map();
    return this.plugin.lessonCache;
  }

  getViewType() { return VIEW_TYPE; }
  getDisplayText() { return 'myICOR'; }
  getIcon() { return 'infinity'; }

  async onOpen() {
    this.root = this.contentEl;
    this.root.addClass('micor-dash');
    /* The INKLINE theme's control skins stand down inside: every control here has exactly one edge, its own. */
    this.root.setAttribute('data-ink-plugin', '');
    await this.render();
  }

  openLink(url) {
    if (url) window.open(url);
  }

  setPage(page) {
    if (!PAGES.some((p) => p.key === (PAGE_ALIASES[page] || page))) return;
    this.page = PAGE_ALIASES[page] || page;
    this.render();
  }

  async render() {
    this.root.empty();
    if (!this.plugin.isConnected()) {
      this.renderConnectHero();
      return;
    }
    this.renderShell();
  }

  /* ------------------------------------------------------------- shell -- */

  /* One bar: the mark and myICOR, the pages, and three quiet icon buttons. No masthead and no drawn stroke: the page
     head says where you are, and the marker is kept for an action. */
  renderShell() {
    const current = pageFor(this.page || 'home');

    const top = this.root.createDiv({ cls: 'micor-top' });
    const brand = top.createDiv({ cls: 'micor-top-brand' });
    const m = brand.createDiv({ cls: 'micor-top-mark' });
    drawMark(m, MARK_WEIGHT.medium);
    brand.createSpan({ cls: 'micor-top-name', text: 'myICOR' });

    const nav = top.createEl('nav', { cls: 'micor-pages', attr: { 'aria-label': 'Pages' } });
    for (const page of PAGES) {
      const item = nav.createEl('button', { cls: 'micor-pages-item' + (page.key === current.key ? ' is-active' : '') });
      if (page.key === current.key) item.setAttribute('aria-current', 'page');
      setIcon(item.createSpan({ cls: 'micor-pages-icon' }), page.icon);
      item.createSpan({ cls: 'micor-pages-label', text: page.label });
      item.addEventListener('click', () => this.setPage(page.key));
    }

    const actions = top.createDiv({ cls: 'micor-top-actions' });
    const iconBtn = (icon, label, fn) => {
      const b = actions.createEl('button', { cls: 'micor-iconbtn', attr: { 'aria-label': label } });
      setIcon(b, icon);
      b.addEventListener('click', fn);
      return b;
    };
    iconBtn('external-link', 'Open app.myicor.com', () => this.openLink(BASE_URL));
    iconBtn('refresh-cw', 'Refresh this page', () => {
      this.plugin.lastHome = null;
      if (this.pageCache) this.pageCache.clear();
      this.render();
    });
    iconBtn('log-out', 'Disconnect this vault', async () => {
      await this.plugin.disconnect();
      this.plugin.lastHome = null;
      this.render();
    });

    const page = this.root.createDiv({ cls: 'micor-page micor-page--' + current.key });
    if (current.key === 'home') { this.renderHome(page); return; }
    this.pageHead(page, current.eyebrow, current.title);
    this.renderPage(page.createDiv({ cls: 'micor-page-body' }), current.key);
  }

  async renderPage(body, page) {
    if (page === 'search') { this.renderSearch(body, true); return; }
    if (page === 'latest') { await this.renderLatestPage(body); return; }
    if (page === 'announcements') { await this.renderBoardPage(body); return; }
  }

  /* A page head (INKLINE .ik-pagehead): the eyebrow, the title; returns the head so a page can add its actions. */
  pageHead(parent, eyebrow, title) {
    const head = parent.createDiv({ cls: 'micor-pagehead' });
    const words = head.createDiv({ cls: 'micor-pagehead-words' });
    if (eyebrow) words.createDiv({ cls: 'micor-eyebrow', text: eyebrow });
    words.createEl('h1', { cls: 'micor-pagehead-title', text: title });
    return head;
  }

  /* A section head (INKLINE .ik-section-head): the title, and a link or a quiet line at the end. */
  sectionHead(parent, title, end) {
    const head = parent.createDiv({ cls: 'micor-section-head' });
    head.createEl('h2', { text: title });
    if (end && end.url) {
      const a = head.createEl('button', { cls: 'micor-link', text: end.label });
      a.addEventListener('click', () => this.openLink(end.url));
    } else if (end && end.label) {
      head.createSpan({ cls: 'micor-small', text: end.label });
    }
    return head;
  }

  /* ------------------------------------------------- shared page bits --- */

  skeletonRows(parent, n) {
    const box = parent.createDiv({ cls: 'micor-skeleton', attr: { role: 'status', 'aria-live': 'polite', 'aria-label': 'Loading' } });
    for (let i = 0; i < n; i++) {
      const row = box.createDiv({ cls: 'micor-skeleton-row' });
      row.createDiv({ cls: 'micor-track micor-track-kicker' });
      row.createDiv({ cls: 'micor-track micor-track-title' });
    }
    return box;
  }

  emptyState(parent, icon, text, hand) {
    const box = parent.createDiv({ cls: 'micor-blank' });
    setIcon(box.createDiv({ cls: 'micor-blank-icon' }), icon);
    box.createDiv({ cls: 'micor-blank-text', text });
    if (hand) box.createDiv({ cls: 'micor-hand-note', text: hand });
    return box;
  }

  renderPageError(body, err) {
    const box = body.createDiv({ cls: 'micor-blank' });
    setIcon(box.createDiv({ cls: 'micor-blank-icon' }), 'unplug');
    box.createDiv({ cls: 'micor-blank-text', text: 'Could not load this page.' });
    box.createDiv({ cls: 'micor-error-note', text: String(err.message || err) });
    const retry = box.createEl('button', { cls: 'micor-connect-btn', text: 'Try again' });
    retry.addEventListener('click', () => this.render());
  }

  /* Fetch a page tool with cache; 'pending' when the server has not
   * shipped the tool yet. */
  async fetchTool(toolName, args) {
    if (!this.pageCache) this.pageCache = new Map();
    if (this.pageCache.has(toolName)) return this.pageCache.get(toolName);
    try {
      const payload = await this.plugin.mcpCall(toolName, args || {});
      this.pageCache.set(toolName, payload);
      return payload;
    } catch (e) {
      if (/unknown tool|not found|unrecognized|-32601/i.test(String(e.message))) return { pending: true };
      throw e;
    }
  }

  /* -------------------------------------------------------------- home -- */

  /* The Home. Stale but drawn beats a blank: the last data renders at once and the fresh data replaces it in place. */
  async renderHome(page) {
    const head = this.pageHead(page, DAYS[new Date().getDay()], 'Find your way back to clear');
    const upSlot = head.createDiv({ cls: 'micor-pagehead-actions' });
    const body = page.createDiv({ cls: 'micor-home' });
    const draw = (data) => { body.empty(); upSlot.empty(); this.renderHomeBody(body, upSlot, data); };
    if (this.plugin.lastHome) {
      draw(this.plugin.lastHome);
      this.plugin.fetchHomeData().then((data) => {
        this.plugin.lastHome = data;
        if (body.isConnected && (this.page || 'home') === 'home') draw(data);
      }).catch(() => { /* the drawn page stays; the next open tries again */ });
      return;
    }
    this.homeSkeleton(body);
    try {
      const data = await this.plugin.fetchHomeData();
      this.plugin.lastHome = data;
      draw(data);
    } catch (e) {
      body.empty();
      this.renderPageError(body, e);
    }
  }

  /* The shape of the Home while it loads: three library cards and six place cards, still. */
  homeSkeleton(body) {
    const box = body.createDiv({ cls: 'micor-home-skeleton', attr: { role: 'status', 'aria-live': 'polite', 'aria-label': 'Loading' } });
    const lib = box.createDiv({ cls: 'micor-grid micor-grid--three' });
    for (let i = 0; i < 3; i++) lib.createDiv({ cls: 'micor-libcard is-skeleton' }).createDiv({ cls: 'micor-libcard-media' });
    const cards = box.createDiv({ cls: 'micor-grid micor-grid--places' });
    for (let i = 0; i < 6; i++) cards.createDiv({ cls: 'micor-placecard is-skeleton' });
  }

  renderHomeBody(body, upSlot, data) {
    const model = homeModel(data);
    this.renderUpNext(upSlot, model.next);

    if (model.newest.length) {
      const sec = body.createEl('section', { cls: 'micor-home-sect' });
      this.sectionHead(sec, 'New from Tom and Paco', { label: 'The library', url: BASE_URL + '/library' });
      const grid = sec.createDiv({ cls: 'micor-grid micor-grid--three' });
      for (const item of model.newest) this.libraryCard(grid, item);
    }

    const road = body.createEl('section', { cls: 'micor-home-sect' });
    this.sectionHead(road, 'Your progress', { label: 'The roadmap and your system' });
    const cards = road.createDiv({ cls: 'micor-grid micor-grid--places' });
    for (const c of model.cards) this.placeCard(cards, c);

    const pair = body.createDiv({ cls: 'micor-grid micor-grid--two' });
    const away = pair.createEl('section', { cls: 'micor-home-sect' });
    this.sectionHead(away, 'On app.myicor.com', { label: 'Open', url: BASE_URL });
    const awayList = away.createDiv({ cls: 'micor-list' });
    for (const e of model.elsewhere) this.row(awayList, { icon: e.icon, title: e.title, sub: e.sub, onClick: () => this.openLink(e.url) });

    const here = pair.createEl('section', { cls: 'micor-home-sect' });
    this.sectionHead(here, 'In this vault');
    this.renderVaultRows(here.createDiv({ cls: 'micor-list' }));

    const foot = body.createDiv({ cls: 'micor-home-foot' });
    foot.setText('Live from app.myicor.com · refreshed ' + data.fetchedAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
  }

  /* Where you left off, as one line (INKLINE .ik-upnext): the course first, its next lesson once get_lessons answers. */
  renderUpNext(slot, course) {
    if (!course) return;
    const line = slot.createEl('button', { cls: 'micor-upnext' });
    line.createSpan({ cls: 'micor-upnext-tag', text: 'Up next' });
    const title = line.createSpan({ cls: 'micor-upnext-title', text: course.name || 'Your next lesson' });
    const sub = line.createSpan({ cls: 'micor-upnext-sub' });
    setIcon(line.createSpan({ cls: 'micor-upnext-icon' }), 'arrow-right');
    let url = course.url;
    line.addEventListener('click', () => this.openLink(url));
    (async () => {
      let payload = this.lessonCache.get(course.id);
      if (!payload) {
        payload = await this.plugin.mcpCall('get_lessons', { course_id: course.id });
        this.lessonCache.set(course.id, payload);
        if (typeof this.plugin.rememberJourney === 'function') void this.plugin.rememberJourney();
      }
      const next = (payload.lessons || []).find((l) => !l.completed);
      if (!next) return;
      title.setText(next.title || course.name);
      sub.setText(course.name || '');
      url = next.url || course.url;
    })().catch(() => { /* the course stays as the line */ });
  }

  /* A library card (INKLINE .ik-mcard as the app's LibraryCard): the picture, the type, the title, who and when. */
  libraryCard(grid, item) {
    const card = grid.createEl('button', { cls: 'micor-libcard' });
    const media = card.createDiv({ cls: 'micor-libcard-media' });
    if (item.image_url) media.createEl('img', { attr: { src: item.image_url, loading: 'lazy', decoding: 'async', alt: '' } });
    const words = card.createDiv({ cls: 'micor-libcard-words' });
    const kind = [String(item.type || 'Resource')];
    if (item.duration_minutes) kind.push(item.duration_minutes + ' min');
    words.createDiv({ cls: 'micor-label', text: kind.join(' · ') });
    words.createDiv({ cls: 'micor-libcard-title', text: item.title || 'Untitled' });
    const meta = [item.author, shortDate(item.published_date)].filter(Boolean).join(' · ');
    if (meta) words.createDiv({ cls: 'micor-libcard-sub', text: meta });
    if (item.url) card.addEventListener('click', () => this.openLink(item.url));
  }

  /* A place card (INKLINE .ik-placecard): a lit cover in the place's light, its mark, one line, the progress, Open. */
  placeCard(grid, c) {
    const card = grid.createEl('button', { cls: 'micor-placecard', attr: { 'data-place': c.place, 'aria-label': c.label + ': ' + c.line } });
    const mark = card.createSpan({ cls: 'micor-placemark' });
    if (c.text || !PLACE_MARK_SVG[c.place]) {
      mark.setText('ICOR ' + (c.text || c.label.replace(/^ICOR /, '')));
    } else {
      mark.setText('ICOR');
      mark.createEl('img', { attr: { src: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(PLACE_MARK_SVG[c.place]), alt: '' } });
    }
    card.createEl('p', { cls: 'micor-placecard-line', text: c.line });
    const meter = card.createSpan({ cls: 'micor-placecard-meter' });
    if (c.frac != null) {
      const bar = meter.createSpan({ cls: 'micor-meter' });
      bar.createSpan({ cls: 'micor-meter-fill' }).style.setProperty('--micor-p', String(Math.max(0, Math.min(1, c.frac))));
      meter.createEl('small', { text: c.count });
    } else {
      meter.createEl('small', { text: c.note });
    }
    const foot = card.createSpan({ cls: 'micor-placecard-foot' });
    const open = foot.createSpan({ cls: 'micor-placecard-open', text: 'Open' });
    setIcon(open.createSpan({ cls: 'micor-placecard-arrow' }), 'arrow-right');
    if (c.tag) foot.createSpan({ cls: 'micor-chip micor-chip--place', text: c.tag });
    card.addEventListener('click', () => this.openLink(c.url));
  }

  /* A list row (INKLINE .ik-row): an icon, a title and a line, and at the end a chevron or the row's own button. */
  row(list, o) {
    const r = list.createDiv({ cls: 'micor-row' + (o.onClick ? ' is-clickable' : '') });
    if (o.onClick) {
      r.setAttribute('role', 'button');
      r.setAttribute('tabindex', '0');
      r.addEventListener('click', o.onClick);
      r.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); o.onClick(); } });
    }
    setIcon(r.createSpan({ cls: 'micor-row-lead' + (o.ok ? ' is-ok' : '') }), o.icon);
    const main = r.createSpan({ cls: 'micor-row-main' });
    main.createSpan({ cls: 'micor-row-title', text: o.title });
    const sub = main.createSpan({ cls: 'micor-row-sub', text: o.sub || '' });
    const end = r.createSpan({ cls: 'micor-row-end' });
    if (o.button) {
      const b = end.createEl('button', { cls: 'micor-btn micor-btn-quiet', text: o.button.label });
      b.addEventListener('click', (ev) => { ev.stopPropagation(); o.button.onClick(b, sub); });
    } else if (o.onClick) {
      setIcon(end.createSpan({ cls: 'micor-row-chevron' }), 'chevron-right');
    }
    return r;
  }

  /* What Connect does in this vault: the reflections sync, Claude's connection, and the knowledge search. */
  async renderVaultRows(list) {
    const st = this.plugin.data.reflectionSync;
    let where = nameOf(FOLDERS.find((f) => f.key === REFLECTIONS_FOLDER) || BUILTIN_FOLDERS.find((f) => f.key === REFLECTIONS_FOLDER)) + '/' + REFLECTIONS_SUBDIR;
    try { where = this.plugin.reflectionsDir(); } catch { /* no Notes folder: the 3.0 name stands */ }
    const syncSub = (s) => (s ? s.totalLocal + ' in ' + where + ' · last sync ' + new Date(s.lastSyncAt).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' }) : 'Your Growth Assignment reflections, as notes you own');
    this.row(list, {
      icon: 'notebook-pen', ok: !!st, title: 'Reflections', sub: syncSub(st),
      button: {
        label: st ? 'Sync again' : 'Sync',
        onClick: async (b, sub) => {
          b.setAttr('disabled', 'true');
          b.setText('Syncing…');
          try {
            const r = await this.plugin.syncReflections((done, total) => b.setText(done + ' of ' + total));
            b.removeAttribute('disabled');
            b.setText('Sync again');
            sub.setText(syncSub(this.plugin.data.reflectionSync));
            new Notice('myICOR: ' + r.lastCreated + ' new reflection' + (r.lastCreated === 1 ? '' : 's') + ' synced.');
          } catch (e) {
            b.removeAttribute('disabled');
            b.setText('Sync');
            new Notice('myICOR: sync failed: ' + e.message);
          }
        },
      },
    });
    this.row(list, { icon: 'search', title: 'Search myICOR', sub: 'Lessons, resources and answers, from here', onClick: () => this.setPage('search') });
    const wired = await this.plugin.isClaudeWired();
    this.row(list, {
      icon: 'bot', ok: wired, title: 'Your AI in this vault',
      sub: wired ? 'Your AI here can search myICOR lessons, resources and recordings' : 'Let your AI here search myICOR too',
      button: wired ? null : { label: 'Connect', onClick: async () => { await this.plugin.wireClaude(); this.render(); } },
    });
  }

  /* ------------------------------------------------------------- search -- */

  renderSearch(parent, focus) {
    const wrap = parent.createDiv({ cls: 'micor-search' });
    const line = wrap.createDiv({ cls: 'micor-search-line' });
    setIcon(line.createDiv({ cls: 'micor-search-icon' }), 'search');
    const input = line.createEl('input', {
      cls: 'micor-search-input',
      attr: { type: 'text', placeholder: 'Search myICOR: lessons, resources, founder answers…', spellcheck: 'false' },
    });
    const clear = line.createEl('button', { cls: 'micor-search-clear', attr: { 'aria-label': 'Clear search' } });
    setIcon(clear, 'x');
    const results = wrap.createDiv({ cls: 'micor-search-results' });
    clear.addEventListener('click', () => { input.value = ''; results.empty(); line.removeClass('has-value'); input.focus(); });

    const run = async () => {
      const query = input.value.trim();
      if (!query) { results.empty(); return; }
      results.empty();
      this.skeletonRows(results, 2);
      try {
        const payload = await this.plugin.mcpCall('search_myicor', { query, k: 10 });
        const hits = payload.results || [];
        results.empty();
        if (!hits.length) {
          this.emptyState(results, 'search', 'Nothing found.', 'try fewer, bigger words');
          return;
        }
        for (const hit of hits) {
          const row = results.createDiv({ cls: 'micor-hit' + (hit.deep_link ? ' is-clickable' : '') });
          const kicker = row.createDiv({ cls: 'micor-hit-kicker' });
          kicker.createSpan({ text: String(hit.source_type || 'result').toUpperCase() });
          if (hit.founder_authority) kicker.createSpan({ text: ' · FOUNDER' });
          if (hit.date) kicker.createSpan({ text: ' · ' + kickerDate(hit.date) });
          row.createDiv({ cls: 'micor-hit-title', text: hit.title || 'Untitled' });
          if (hit.snippet && hit.snippet !== hit.title) row.createDiv({ cls: 'micor-hit-snippet', text: hit.snippet });
          if (hit.deep_link) row.addEventListener('click', () => this.openLink(hit.deep_link));
        }
      } catch (e) {
        results.empty();
        results.createDiv({ cls: 'micor-error-note', text: 'Search failed: ' + e.message });
      }
    };

    input.addEventListener('input', () => line.toggleClass('has-value', input.value.length > 0));
    input.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') run(); });
    if (focus) window.setTimeout(() => input.focus(), 30);
  }

  /* ------------------------------------------------------------- latest -- */

  async renderLatestPage(body) {
    const sk = body.createDiv({ cls: 'micor-grid micor-grid--three micor-grid--shelf', attr: { role: 'status', 'aria-live': 'polite', 'aria-label': 'Loading' } });
    for (let i = 0; i < 6; i++) sk.createDiv({ cls: 'micor-libcard is-skeleton' }).createDiv({ cls: 'micor-libcard-media' });
    let payload;
    try {
      payload = await this.fetchTool('get_latest_resources', { limit: 18 });
    } catch (e) {
      body.empty();
      this.renderPageError(body, e);
      return;
    }
    body.empty();
    if (payload.pending) { this.renderPendingTool(body, 'get_latest_resources', 'newspaper', '/resources/all'); return; }
    const items = payload.resources || [];
    if (!items.length) {
      this.emptyState(body, 'newspaper', 'Nothing here yet.', 'fresh ink lands weekly');
      return;
    }
    /* the same library card as the Home's, three across */
    const grid = body.createDiv({ cls: 'micor-grid micor-grid--three micor-grid--shelf' });
    for (const item of items) this.libraryCard(grid, item);
  }

  /* ------------------------------------------------------ announcements -- */

  async renderBoardPage(body) {
    this.skeletonRows(body, 5);
    let payload;
    try {
      payload = await this.fetchTool('get_announcements', { limit: 12 });
    } catch (e) {
      body.empty();
      this.renderPageError(body, e);
      return;
    }
    body.empty();
    if (payload.pending) { this.renderPendingTool(body, 'get_announcements', 'megaphone', '/announcements'); return; }
    const items = payload.announcements || [];
    if (!items.length) {
      this.emptyState(body, 'megaphone', 'Nothing on the board yet.', 'announcements land here first');
      return;
    }

    /* billboard hero: first featured, else newest. Its button is the page's one marker; nothing else wears it. */
    const heroItem = items.find((a) => a.is_featured) || items[0];
    const rest = items.filter((a) => a !== heroItem);

    const hero = body.createDiv({ cls: 'micor-billboard' });
    const content = hero.createDiv({ cls: 'micor-billboard-content' });
    const kicker = content.createDiv({ cls: 'micor-billboard-kicker' });
    kicker.createSpan({ text: heroItem.is_featured ? 'FEATURED' : 'LATEST' });
    if (heroItem.published_at) kicker.createSpan({ text: ' · ' + kickerDate(heroItem.published_at) });
    content.createEl('h2', { cls: 'micor-billboard-title', text: heroItem.title || 'Announcement' });
    if (heroItem.excerpt) content.createDiv({ cls: 'micor-billboard-excerpt', text: heroItem.excerpt });
    const actions = content.createDiv({ cls: 'micor-billboard-actions' });
    const cta = actions.createEl('button', { cls: 'micor-billboard-cta', text: heroItem.cta_label || 'Read more' });
    cta.addEventListener('click', () => this.openLink(heroItem.cta_url || heroItem.url));
    const hm = [];
    if (heroItem.like_count) hm.push('♥ ' + heroItem.like_count);
    if (heroItem.reply_count) hm.push(heroItem.reply_count + ' COMMENTS');
    if (hm.length) actions.createDiv({ cls: 'micor-billboard-meta', text: hm.join(' · ') });
    const cover = hero.createDiv({ cls: 'micor-billboard-cover' });
    if (heroItem.image_url) cover.createEl('img', { attr: { src: heroItem.image_url, loading: 'lazy', alt: heroItem.title || '' } });
    else cover.createDiv({ cls: 'micor-tile-fallback', text: 'ANNOUNCEMENT' });

    /* the rows below */
    const list = body.createDiv({ cls: 'micor-ann-list' });
    for (const a of rest) {
      const row = list.createDiv({ cls: 'micor-ann-row is-clickable' });
      const rb = row.createDiv({ cls: 'micor-ann-body' });
      const k = rb.createDiv({ cls: 'micor-hit-kicker' });
      if (a.is_featured) k.createSpan({ text: 'FEATURED · ' });
      k.createSpan({ text: 'ANNOUNCEMENT' + (a.published_at ? ' · ' + kickerDate(a.published_at) : '') });
      rb.createDiv({ cls: 'micor-hit-title', text: a.title || 'Untitled' });
      const meta = rb.createDiv({ cls: 'micor-ann-meta' });
      const parts = [];
      if (a.like_count) parts.push('♥ ' + a.like_count);
      if (a.reply_count) parts.push(a.reply_count + ' COMMENTS');
      meta.createSpan({ text: parts.join(' · ') });
      if (a.cta_label && a.cta_url) {
        const cl = meta.createEl('a', { cls: 'micor-ann-cta', text: (parts.length ? ' · ' : '') + String(a.cta_label).toUpperCase() + ' ↗', href: a.cta_url });
        cl.addEventListener('click', (ev) => { ev.preventDefault(); ev.stopPropagation(); this.openLink(a.cta_url); });
      }
      if (a.image_url) {
        const th = row.createDiv({ cls: 'micor-ann-thumb' });
        th.createEl('img', { attr: { src: a.image_url, loading: 'lazy', alt: '' } });
      }
      if (a.url) row.addEventListener('click', () => this.openLink(a.url));
    }
  }

  renderPendingTool(body, toolName, icon, appPath) {
    const box = this.emptyState(body, icon, 'This page fills in here once myICOR shares it with your vault. Until then, open it on app.myicor.com.', 'it lights up on its own');
    const open = box.createEl('button', { cls: 'micor-quiet-btn', text: 'Open in myICOR for now' });
    open.addEventListener('click', () => this.openLink(BASE_URL + appPath));
  }

  /* ------------------------------------------------------ connect hero --- */

  renderConnectHero() {
    const hero = this.root.createDiv({ cls: 'micor-hero' });
    const mark = hero.createDiv({ cls: 'micor-hero-mark' });
    drawMark(mark, MARK_WEIGHT.large);
    hero.createEl('h1', { text: 'myICOR', cls: 'micor-hero-title' });
    hero.createDiv({ cls: 'micor-hero-sub', text: 'Connect this vault to your app.myicor.com account.' });

    const points = hero.createDiv({ cls: 'micor-hero-points' });
    for (const [icon, text] of [
      ['gauge', 'Your ICOR Journey, courses, and Growth Assignment progress, live in the vault'],
      ['search', 'Search lessons, resources and answers from Tom and Paco without leaving Obsidian'],
      ['bot', 'Your AI in this vault can read your myICOR progress too'],
      ['lock', 'You sign in once in your browser. Your key stays on this computer'],
    ]) {
      const row = points.createDiv({ cls: 'micor-hero-point' });
      setIcon(row.createDiv({ cls: 'micor-hero-point-icon' }), icon);
      row.createSpan({ text });
    }

    // a calm button that shows its key (INKLINER): it takes the focus, so ↵ connects. The cap is INKLINE's button
    // key (the kit's .ik-key, ICOR-33): the primary action's one key inside it, not a hint row
    const btn = hero.createEl('button', { cls: 'micor-connect-btn', attr: { 'aria-keyshortcuts': 'Enter' } });
    const label = (text, key) => {
      btn.empty();
      btn.createSpan({ text });
      if (key) btn.createSpan({ cls: 'ik-key', text: '↵', attr: { 'aria-hidden': 'true' } });
    };
    label('Connect to myICOR', true);
    window.setTimeout(() => { if (btn.isConnected && typeof btn.focus === 'function') btn.focus({ preventScroll: true }); }, 0);
    const note = hero.createDiv({ cls: 'micor-hero-note', text: 'Your browser opens so you can sign in.' });
    const fallback = hero.createDiv({ cls: 'micor-auth-fallback' });
    btn.addEventListener('click', async () => {
      btn.setAttr('disabled', 'true');
      label('Waiting for your browser…', false);
      note.setText('Sign in in the browser tab that just opened.');
      const fallbackTimer = window.setTimeout(() => {
        if (!this.plugin.lastAuthUrl || fallback.hasChildNodes()) return;
        fallback.createSpan({ text: 'Browser did not open? ' });
        const link = fallback.createEl('a', { text: 'Open the sign-in page', href: this.plugin.lastAuthUrl });
        link.addEventListener('click', (ev) => {
          ev.preventDefault();
          if (this.plugin.lastAuthUrl) openInSystemBrowser(this.plugin.lastAuthUrl);
        });
        /* two actions side by side, each a sentence of its own (1.7.4) */
        fallback.createSpan({ text: ' · ' });
        const copy = fallback.createEl('a', { text: 'Copy the link', href: '#' });
        copy.addEventListener('click', async (ev) => {
          ev.preventDefault();
          if (this.plugin.lastAuthUrl) {
            await navigator.clipboard.writeText(this.plugin.lastAuthUrl);
            new Notice('myICOR: sign-in link copied. Paste it into any browser.');
          }
        });
      }, 2500);
      /* a view closed while it waits takes its timer with it */
      this.register(() => window.clearTimeout(fallbackTimer));
      try {
        await this.plugin.connect();
        await this.render();
      } catch (e) {
        btn.removeAttribute('disabled');
        label('Connect to myICOR', true);
        fallback.empty();
        note.setText('Could not connect: ' + e.message);
        note.addClass('is-error');
      }
    });
  }
}

export { DashboardView };
