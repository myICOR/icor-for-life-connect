import { Notice, Platform, PluginSettingTab } from 'obsidian';
import { BASE_URL, SITE_URL, REFLECTIONS_SUBDIR } from './constants.js';
import { shortDate } from './home-model.js';
import {
  SECRET_FIELDS, SECRET_FIELD_NAMES, DEFAULT_ENV_FILE_PATH, BACKEND_LABELS, normalizeEnvFilePath,
} from './secrets.js';

/* ------------------------------------------------------------------------- *
 * Settings tab (1.4.0): the ICOR kit's settings page, the INKLINER way.
 *
 * The page order is the suite's: the header, "Start here" with the myICOR
 * account block (Connect to myICOR when off, "Connected as …" when on, a
 * quiet Disconnect), "What syncs" (the dashboard, the search, the
 * reflections and where they land, your AI), and the folded Advanced last:
 * where keys are kept (the one suite-wide setting, shown here), the keys
 * file, the old keys file, and the tokens pasted by hand behind their own
 * fold. Every word a member reads is in CONNECT_COPY, so the tests can hold
 * it to the rules: a subline of one line (at most 70 characters), an "i" of
 * at most 240, and no jargon outside Advanced.
 *
 * Drawn through the element (the kit's el.doc and el.win), never document or
 * window. No value reaches a Notice, and a saved token is never shown again.
 * ------------------------------------------------------------------------- */

const CONNECT_COPY = {
  head: { title: 'Connect', lede: 'Your myICOR account inside your vault.' },
  links: [
    { label: 'How it works', href: 'https://myicor.com/obsidian' },
    { label: "What's new", href: 'https://github.com/myICOR/icor-for-life-connect/releases' },
  ],
  start: { name: 'Start here' },
  account: {
    name: 'myICOR',
    off: 'Not connected',
    offPhone: 'Not connected · connect once on your computer',
    checking: 'Waiting for you to sign in in your browser…',
    expired: 'Your sign-in ran out. Connect again to carry on.',
    connect: 'Connect to myICOR',
    again: 'Connect again',
    sync: 'Sync now',
    noAccount: 'No account yet?',
    site: { text: 'myicor.com', href: SITE_URL },
    manage: { label: 'Open app.myicor.com', href: BASE_URL },
    disconnect: 'Disconnect myICOR? Your notes stay; this vault forgets its keys.',
  },
  syncs: { name: 'What syncs', lede: 'What Connect brings into this vault.' },
  dashboard: {
    name: 'Dashboard',
    sub: 'Your ICOR Journey and Growth Assignments, in a tab.',
    info: 'The dashboard reads your progress from app.myicor.com each time you open it. Nothing is copied into your notes.',
  },
  search: { name: 'Search myICOR', sub: 'Lessons, resources and answers, from inside Obsidian.' },
  reflections: {
    name: 'Reflections',
    sub: 'Your Growth Assignment answers, as notes you own.',
    info: 'Each answer becomes a note in your Notes folder, under ICOR Journey Notes. A note you already have is never fetched again or changed, so your edits stay.',
  },
  ai: {
    name: 'Your AI here',
    sub: 'Let the AI in this vault search myICOR lessons and resources too.',
    info: 'Adds myICOR to the AI tools file of this vault (.mcp.json), so Claude Code here can search with your account. It signs in on its own the first time.',
    on: 'The AI in this vault can search myICOR.',
  },
  advanced: { sub: 'Where keys are kept, the keys file and tokens by hand' },
  keys: { name: 'Keys and where they live', adv: true },
  envFile: {
    name: 'Keys file',
    sub: 'The file in the vault that holds keys, when keys follow the vault.',
    info: 'A file of key=value lines; a line starting with # is a comment. Empty means .icor-for-life/.env, a hidden folder Obsidian does not list, the same file ICOR Planner and ICOR Agents read.',
    adv: true,
  },
  oldFile: { name: 'Old keys file', adv: true },
  byHand: {
    title: 'Paste tokens by hand',
    sub: 'For a phone or tablet that cannot sign in itself',
    info: 'Copy the two tokens from a computer that is connected, then paste them here. The first call checks the refresh token and renews both.',
  },
};

/* "Connected as Alex Rivera (alex@…) · Inner Circle · synced 2 min ago": what the account block says when on. The name,
   the email and the membership come from myICOR when it sends them (accountFrom); without them it says "Connected to
   myICOR". Pure. */
function accountStatus(account, lastSyncAt, now) {
  const a = account && typeof account === 'object' ? account : {};
  const who = a.name && a.email ? a.name + ' (' + a.email + ')' : (a.name || a.email || '');
  const parts = [who ? 'Connected as ' + who : 'Connected to myICOR'];
  if (a.membership) parts.push(a.membership);
  const ago = agoText(lastSyncAt, now);
  if (ago) parts.push('synced ' + ago);
  return parts.join(' · ');
}

/* "just now", "2 min ago", "3 h ago", "yesterday", "4 days ago", else the date. '' for no date. Pure. */
function agoText(iso, now) {
  const t = iso ? new Date(iso).getTime() : NaN;
  if (!isFinite(t)) return '';
  const s = Math.max(0, Math.round(((now == null ? Date.now() : now) - t) / 1000));
  if (s < 60) return 'just now';
  const m = Math.round(s / 60);
  if (m < 60) return m + ' min ago';
  const h = Math.round(m / 60);
  if (h < 24) return h + ' h ago';
  const d = Math.round(h / 24);
  if (d === 1) return 'yesterday';
  if (d < 7) return d + ' days ago';
  return shortDate(iso);
}

/* The member's name, email and membership from whatever myICOR sent (the token answer, the journey, a profile), the
   first one found wins. Only these three words are kept, never a token or an id. Pure. */
function accountFrom(...sources) {
  const out = { name: '', email: '', membership: '' };
  const str = (v) => (typeof v === 'string' && v.trim() && v.length <= 120 ? v.trim() : '');
  const look = (o, depth) => {
    if (!o || typeof o !== 'object' || depth > 2) return;
    if (!out.name) {
      const full = str(o.full_name) || str(o.display_name) || str(o.name);
      const parts = [str(o.first_name), str(o.last_name)].filter(Boolean).join(' ');
      out.name = full || parts;
    }
    if (!out.email) { const e = str(o.email); if (/^[^\s@]+@[^\s@]+$/.test(e)) out.email = e; }
    if (!out.membership) {
      const m = o.membership;
      out.membership = str(m) || (m && typeof m === 'object' ? str(m.name) || str(m.title) || str(m.tier) : '')
        || str(o.membership_name) || str(o.membership_tier) || str(o.tier) || str(o.plan);
    }
    for (const k of ['user', 'member', 'profile', 'account', 'me']) look(o[k], depth + 1);
  };
  for (const s of sources) look(s, 0);
  return out.name || out.email || out.membership ? out : null;
}

class MyicorConnectSettingTab extends PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }

  /* Obsidian before 1.13: the page alone. */
  display() {
    this.containerEl.empty();
    return this.drawPage(this.containerEl);
  }

  /* Obsidian 1.13 and newer: the page, and every setting beside it for the settings search (ICOR kit 1.1.4). */
  getSettingDefinitions() {
    return IcorKit.searchableSettings(this, { name: CONNECT_COPY.head.title, draw: (el) => this.drawPage(el), rows: this.searchRows() });
  }

  /* The page again, in place: only the kit's page goes (on Obsidian 1.13+ its own rows for the search stay), never
     display(). */
  redraw() {
    const el = this.containerEl;
    for (const c of Array.from(el.children)) if (c.classList.contains('ik-set')) c.remove();
    return this.drawPage(el);
  }

  /* The page, into the tab (never emptying it). It draws in order; the parts that read the keys fill their place when
     the read is done. */
  drawPage(containerEl) {
    const page = IcorKit.settingsPage(containerEl, this.plugin.manifest.id);
    this.drawn = this.render(page).catch((e) => {
      console.error('ICOR Connect: the settings could not be drawn', e);
    });
    return this.drawn;
  }

  /* Every row the page shows, as Obsidian's settings search lists it: the same name and subline. None has a control
     of Obsidian's own (the account is a block, the keys and tokens act through the page), so each is listed by name.
     A subline the page reads from the keys is the one the page showed last; before that it is left out. */
  searchRows() {
    const plugin = this.plugin;
    const C = CONNECT_COPY;
    const seen = this.seen || {};
    const ks = seen.ks || { where: plugin.secretsBackendChoice(), envFile: plugin.envFilePath() };
    const backend = seen.backend || plugin.secretsBackend();
    const rows = [
      { name: C.dashboard.name, sub: C.dashboard.sub, aliases: ['myICOR', 'ICOR Journey', 'Growth Assignments'] },
      { name: C.search.name, sub: C.search.sub, aliases: ['lessons', 'resources'] },
      { name: C.reflections.name, sub: reflectionsSub(plugin.data.reflectionSync, this.reflectionsPlace()) || C.reflections.sub, aliases: ['Growth Assignments', 'sync'] },
      { name: C.ai.name, sub: seen.wired ? C.ai.on : C.ai.sub, aliases: ['Claude', 'AI'] },
      { name: 'Keys', sub: IcorKit.keyStoreText(ks), aliases: ['Where keys are kept'] },
      { name: C.envFile.name, sub: C.envFile.sub, aliases: ['keys file path'] },
    ];
    if (seen.oldFile) rows.push({ name: C.oldFile.name, sub: seen.oldFile });
    for (const field of SECRET_FIELD_NAMES) {
      const row = { name: SECRET_FIELDS[field].label, aliases: ['token', 'by hand', 'phone'] };
      if (seen.where) row.sub = tokenStatus(seen.where[field], backend);
      rows.push(row);
    }
    return rows;
  }

  async render(page) {
    const plugin = this.plugin;
    const C = CONNECT_COPY;
    IcorKit.header(page, {
      title: C.head.title, lede: C.head.lede, icon: 'gauge', place: 'var(--ik-place-input, var(--color-blue))',
      version: plugin.manifest.version, links: C.links,
    });

    /* Start here: the account. */
    const start = IcorKit.group(page, { name: C.start.name });
    start.el.classList.add('micor-set-start');
    start.body.remove();
    this.account = this.accountBlock(start.el);

    /* What syncs: what the account brings into the vault. */
    const syncs = IcorKit.group(page, { name: C.syncs.name, lede: C.syncs.lede });
    this.syncRows(syncs.body);

    /* Advanced, folded and last. Drawn now, so it stays last; its rows fill in once the keys are read. */
    const adv = IcorKit.advanced(page, { pluginId: plugin.manifest.id, sub: C.advanced.sub });
    await this.advancedRows(adv.body);
  }

  /* ---------------------------------------------------------- the account */

  accountView() {
    const plugin = this.plugin;
    const A = CONNECT_COPY.account;
    if (plugin.authInFlight) return { state: 'checking', status: A.checking, action: { label: A.connect, run: () => {} } };
    if (plugin.isConnected()) {
      const sync = plugin.data.reflectionSync;
      return { state: 'on', status: accountStatus(plugin.data.account, sync && sync.lastSyncAt), action: { label: A.sync, run: () => this.syncNow() } };
    }
    if (plugin.data.signInExpired) return { state: 'error', status: A.expired, action: { label: A.again, run: () => this.connectNow() } };
    return { state: 'off', status: Platform.isDesktopApp === false ? A.offPhone : A.off, action: { label: A.connect, run: () => this.connectNow() } };
  }

  accountBlock(host) {
    const A = CONNECT_COPY.account;
    const view = this.accountView();
    const block = IcorKit.connectBlock(host, {
      service: 'myicor', name: A.name, logo: 'infinity', state: view.state, status: view.status, action: view.action,
      foot: { disconnect: { ask: A.disconnect, run: () => this.disconnectNow() }, manage: A.manage },
    });
    /* "No account yet? myicor.com ↗", only while off. */
    const card = block.el.querySelector('.ik-set-group__body') || block.el;
    const doc = IcorKit.docOf(card);
    const none = doc.createElement('div');
    none.className = 'micor-set-noaccount';
    const ask = doc.createElement('span');
    ask.textContent = A.noAccount + ' ';
    none.appendChild(ask);
    IcorKit.link(none, A.site);
    card.insertBefore(none, block.body);
    const show = (state) => { none.hidden = state !== 'off'; };
    show(view.state);
    const set = (v) => { block.setState(v); show(v.state); };
    /* The name and the membership, read once per session (2.0.2: also when an account is kept, so the plan stays current). */
    if (view.state === 'on' && (!this.plugin.data.account || !this.plugin.accountTried)) {
      void this.plugin.loadAccount().then((a) => { if (a) set(this.accountView()); });
    }
    return { block, set, redraw: () => set(this.accountView()) };
  }

  async connectNow() {
    const A = CONNECT_COPY.account;
    const done = this.plugin.connect();
    this.account.redraw();
    try {
      await done;
      await this.plugin.loadAccount();
      this.redraw();
    } catch (e) {
      this.account.set({ state: 'error', status: plainError(e), action: { label: A.again, run: () => this.connectNow() } });
    }
  }

  async syncNow() {
    const block = this.account.block;
    block.button.disabled = true;
    try {
      const r = await this.plugin.syncReflections();
      new Notice('myICOR: ' + r.lastCreated + ' new reflection' + (r.lastCreated === 1 ? '' : 's') + ' synced.');
      this.redraw();
    } catch (e) {
      block.button.disabled = false;
      this.account.set({ state: 'error', status: 'The sync did not finish: ' + plainError(e), action: { label: 'Try again', run: () => this.syncNow() } });
    }
  }

  async disconnectNow() {
    await this.plugin.disconnect();
    this.redraw();
  }

  /* --------------------------------------------------------- what syncs */

  syncRows(body) {
    const plugin = this.plugin;
    const C = CONNECT_COPY;
    const on = plugin.isConnected();
    const ghost = (s, label, run) => {
      s.addButton((b) => {
        b.setButtonText(label);
        b.buttonEl.classList.add('ik-btn', 'ik-btn--ghost', 'ik-btn--sm');
        b.onClick(() => { void run(); });
      });
    };
    const dash = IcorKit.setRow(body, C.dashboard);
    if (on) ghost(dash, 'Open dashboard', () => plugin.activateDashboard());
    const search = IcorKit.setRow(body, C.search);
    if (on) ghost(search, 'Search', () => plugin.activateDashboard('search'));
    IcorKit.setRow(body, { ...C.reflections, sub: reflectionsSub(plugin.data.reflectionSync, this.reflectionsPlace()) || C.reflections.sub });
    const ai = IcorKit.setRow(body, C.ai);
    void plugin.isClaudeWired().then((wired) => {
      this.seen = Object.assign(this.seen || {}, { wired: !!wired });
      if (wired) { ai.descEl.textContent = C.ai.on; return; }
      ghost(ai, 'Add myICOR', async () => { if (await plugin.wireClaude()) this.redraw(); });
    }, () => {});
  }

  reflectionsPlace() {
    try { return this.plugin.reflectionsDir(); } catch { return ''; }
  }

  /* ----------------------------------------------------------- advanced */

  async advancedRows(advBody) {
    const plugin = this.plugin;
    const C = CONNECT_COPY;
    const backend = plugin.secretsBackend();
    const other = backend === 'secret-storage' ? 'env-file' : 'secret-storage';
    const keysGroup = IcorKit.group(advBody, { name: C.keys.name });

    /* Where keys are kept: the one suite setting every ICOR plugin follows (ICOR kit). Connect moves its own two keys
       when it changes. */
    const ks = await IcorKit.readKeyStore(this.app, { where: plugin.secretsBackendChoice(), envFile: plugin.envFilePath() });
    /* What the page read, for the settings search's sublines. */
    this.seen = Object.assign(this.seen || {}, { ks, backend, oldFile: '' });
    IcorKit.keysRow(keysGroup.body, {
      app: this.app, current: ks,
      onChange: async (next) => { await plugin.adoptKeyStore(next); this.redraw(); },
    });

    /* The keys file. The path is committed on a settled value only (the input's change event: blur or Enter), never
       per keystroke: each keystroke used to add a half-typed path to .gitignore and re-read the tokens from a file
       that does not exist. A path that fails the check is refused with the reason and the setting keeps its last good
       value. */
    const env = IcorKit.setRow(keysGroup.body, C.envFile);
    env.addText((t) => {
      t.setPlaceholder(DEFAULT_ENV_FILE_PATH)
        .setValue(plugin.data.envFilePath === DEFAULT_ENV_FILE_PATH ? '' : (plugin.data.envFilePath || ''));
      t.inputEl.setAttribute('aria-label', 'Keys file path');
      t.inputEl.addEventListener('change', async () => {
        const typed = String(t.inputEl.value == null ? '' : t.inputEl.value).trim();
        const next = typed ? normalizeEnvFilePath(typed) : { ok: true, path: DEFAULT_ENV_FILE_PATH, error: '' };
        if (!next.ok) {
          new Notice('myICOR: ' + next.error, 8000);
          t.setValue(plugin.data.envFilePath === DEFAULT_ENV_FILE_PATH ? '' : plugin.data.envFilePath);
          return;
        }
        if (next.path === plugin.data.envFilePath) return;
        plugin.data.envFilePath = next.path;
        await plugin.saveSettings();
        if (backend === 'env-file') {
          await plugin.ensureGitignore();
          await plugin.loadTokens();
          plugin.refreshExplorerDot();
        }
        /* The suite file names the same file, so every ICOR plugin reads it. */
        try { await IcorKit.writeKeyStore(this.app, { where: plugin.secretsBackend(), envFile: next.path }); } catch (e) { /* a vault that cannot be written: Connect's own setting stands */ }
        this.redraw();
      });
    });

    /* The old keys file (0.17.0): while it is the one in use, a row offers the copy to the default place; once the new
       file is there and the old one still is, a row offers to put the old one in the trash. Both act only on a click,
       and both name paths, never a line of the file. */
    if (backend === 'env-file') {
      const store = plugin.secretsBackendFor('env-file');
      let at = null;
      try { at = await store.locate(); } catch { at = null; }
      if (at && at.legacyExists) {
        const sub = at.onLegacy ? 'Your keys are still in the old place. Copy them to the new one.' : 'A copy of your keys is still in the old place.';
        this.seen.oldFile = sub;
        const row = IcorKit.setRow(keysGroup.body, {
          name: C.oldFile.name,
          sub,
          info: at.onLegacy
            ? 'Your keys are still in ' + store.fallback + ', a folder this vault no longer needs. Copy the file to ' + store.path + '. The old file stays until you remove it.'
            : store.path + ' is in use. The old copy is still at ' + store.fallback + '. Put it in the trash once no other tool reads it.',
        });
        row.addButton((b) => {
          b.setButtonText(at.onLegacy ? 'Copy to the new place' : 'Move old file to trash');
          b.buttonEl.classList.add('ik-btn', 'ik-btn--ghost', 'ik-btn--sm');
          b.onClick(async () => {
            if (at.onLegacy) await plugin.moveEnvFileFromLegacy(); else await plugin.trashLegacyEnvFile();
            this.redraw();
          });
        });
      }
    }

    /* The tokens by hand, behind their own fold: a pasted key is saved to the place in use and never shown again; a
       key found in the other place gets a Move button that copies it over and blanks the source. */
    const hand = IcorKit.advanced(advBody, { pluginId: plugin.manifest.id + ':by-hand', title: C.byHand.title, sub: C.byHand.sub });
    hand.el.classList.add('micor-set-byhand');
    const tokens = IcorKit.group(hand.body, { name: 'Tokens', info: C.byHand.info });
    const where = await plugin.secretLocations();
    this.seen.where = where;
    for (const field of SECRET_FIELD_NAMES) {
      const spec = SECRET_FIELDS[field];
      const row = IcorKit.setRow(tokens.body, {
        name: spec.label,
        sub: tokenStatus(where[field], backend),
        info: 'Kept as ' + spec.env + ' in the keys file, or as ' + spec.id + ' in the keychain.',
        cls: 'micor-set-token',
      });
      row.settingEl.setAttribute('data-field', field);
      IcorKit.secretField(row, {
        saved: !!where[field][backend], label: spec.label, placeholder: 'Paste to set by hand',
        onSave: async (v) => {
          try {
            await plugin.setSecretByHand(field, v);
            new Notice('myICOR: ' + spec.label.toLowerCase() + ' saved to ' + BACKEND_LABELS[backend] + '.');
          } catch (e) {
            new Notice('myICOR: could not save the ' + spec.label.toLowerCase() + ' to ' + BACKEND_LABELS[backend] + '. Check the keys file path, or Obsidian\'s keychain.', 12000);
          }
          this.redraw();
        },
      });
      if (where[field][other]) {
        row.addButton((b) => {
          b.setButtonText('Move to ' + BACKEND_LABELS[backend]);
          b.buttonEl.classList.add('ik-btn', 'ik-btn--ghost', 'ik-btn--sm');
          b.onClick(async () => {
            try {
              await plugin.moveSecret(field, backend);
              new Notice('myICOR: ' + spec.label.toLowerCase() + ' moved to ' + BACKEND_LABELS[backend] + '.');
            } catch (e) {
              new Notice('myICOR: could not move the ' + spec.label.toLowerCase() + ' to ' + BACKEND_LABELS[backend] + '. Nothing was removed.', 12000);
            }
            this.redraw();
          });
        });
      }
    }
  }
}

/* "12 notes in ICOR Journey Notes · synced 2 min ago"; '' before the first sync. Pure. */
function reflectionsSub(sync, place, now) {
  if (!sync || !sync.lastSyncAt) return '';
  const n = Number(sync.totalLocal) || 0;
  const folder = String(place || '').split('/').filter(Boolean).pop() || REFLECTIONS_SUBDIR;
  const ago = agoText(sync.lastSyncAt, now);
  return n + (n === 1 ? ' note' : ' notes') + ' in ' + folder + (ago ? ' · synced ' + ago : '');
}

/* Where one token is, on one line: "Saved in Obsidian's keychain", "In the env file, not in Obsidian's keychain",
   "Not set". The longer secretStatusText stays for the Notices. Pure. */
function tokenStatus(where, backend) {
  const w = where || {};
  if (w[backend]) return 'Saved in ' + BACKEND_LABELS[backend];
  const other = backend === 'secret-storage' ? 'env-file' : 'secret-storage';
  if (w[other]) return 'In ' + BACKEND_LABELS[other] + ', not in ' + BACKEND_LABELS[backend];
  if (w['data-json']) return 'In data.json, moved on the next load';
  return 'Not set';
}

/* An error in plain words for the account block: what happened, never a code first. */
function plainError(e) {
  const m = String((e && e.message) || e || '').trim();
  if (!m) return 'Something went wrong. Try again.';
  const s = m.charAt(0).toUpperCase() + m.slice(1);
  return /[.!?]$/.test(s) ? s : s + '.';
}

export {
  CONNECT_COPY, accountStatus, agoText, accountFrom, MyicorConnectSettingTab, reflectionsSub, tokenStatus,
  plainError,
};
