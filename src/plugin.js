import { Plugin, Notice, requestUrl, setIcon, Platform, TFile } from 'obsidian';
import {
  SITE_URL, MCP_URL, AUTHORIZE_URL, TOKEN_URL, REGISTER_URL, OAUTH_SCOPE, VIEW_TYPE, AUTH_TIMEOUT_MS,
  REFLECTIONS_FOLDER, REFLECTIONS_SUBDIR,
} from './constants.js';
import { drawMark } from './mark.js';
import { explorerDotState, navItemFor, PAGES, PAGE_ALIASES } from './nav.js';
import { JOURNEY_STAGES, CONNECT_API_VERSION, journeyModel } from './home-model.js';
import {
  ROOM_VIEW_TYPE, FOLDERS, BUILTIN_FOLDERS, applySchemaStages, nameOf, applySchemaFolders, findFolder,
} from './folders.js';
import { openInSystemBrowser, makePkce, callbackHtml } from './sign-in.js';
import {
  SECRET_FIELDS, SECRET_FIELD_NAMES, SECRETS_BACKENDS, DEFAULT_ENV_FILE_PATH, LEGACY_ENV_FILE_PATH, BACKEND_LABELS,
  secretStorageUsable, defaultSecretsBackend, effectiveSecretsBackend, normalizeEnvFilePath, adoptEnvFilePath, splitPlaintextTokens,
  persistableData, KeychainBackend, EnvFileBackend,
} from './secrets.js';
import { accountFrom, MyicorConnectSettingTab } from './settings-tab.js';
import { DashboardView } from './views/dashboard-view.js';
import { RoomDashboardView } from './views/room-view.js';

/* ------------------------------------------------------------------------- *
 * Plugin
 * ------------------------------------------------------------------------- */

/** Breaking changes, oldest first (ICOR kit 1.12.0, the update guard): each says what changes in plain words, names the
 *  files its migration touches (only those are backed up) and migrates only after the person's Continue. Empty: no
 *  release has broken anything yet. */
const BREAKING_CHANGES = [];

class MyicorConnectPlugin extends Plugin {
  async onload() {
    // 1.7.0: the update guard (ICOR kit 1.12.0), first: a breaking update tells what changes, backs up and waits for
    // an OK before it touches a note. While this.guard.waiting, keep the old behaviour.
    this.guard = IcorKit.updateGuard(this, { changes: BREAKING_CHANGES, views: [VIEW_TYPE, ROOM_VIEW_TYPE] });
    await this.guard.check();
    this.instanceId = Math.floor(performance.now());
    this.data = Object.assign(
      { clientId: null, tokens: null, secretsBackend: null, envFilePath: DEFAULT_ENV_FILE_PATH },
      (await this.loadData()) || {}
    );
    this.tokens = null;
    this.authInFlight = null;
    /* The lessons read for "Up next", by course id: the dashboard and api.journey() share them. */
    this.lessonCache = new Map();

    /* Pins the backend, guards .gitignore, moves an older build's plaintext
       tokens out of data.json, and fills this.tokens from the backend. */
    await this.initSecrets();
    this.addSettingTab(new MyicorConnectSettingTab(this.app, this));
    /* Another ICOR plugin changed where keys are kept: Connect follows and moves its own keys (1.4.0). */
    IcorKit.onKeyStoreChange(this.app, this, (ks) => this.adoptKeyStore(ks).catch((e) => console.error('ICOR Connect: the keys could not follow the new place', e)));

    this.registerView(VIEW_TYPE, (leaf) => new DashboardView(leaf, this));
    this.registerView(ROOM_VIEW_TYPE, (leaf) => new RoomDashboardView(leaf, this));

    /* THE API OTHER PLUGINS CALL (1.3.0, version "1"). ICOR Focus reads the journey for its ICOR Journey card and
       opens the dashboard; callers feature-detect each method and hide what is missing. Nothing here goes online. */
    this.api = Object.freeze({
      version: CONNECT_API_VERSION,
      journey: () => this.journey(),
      open: (opts) => this.apiOpen(opts),
      /* 1.5.0 (ICOR-67): the myICOR row in ICOR Interface's App navigation (the nav contract, ICOR kit 1.5.0). */
      navItem: () => this.navItem(),
    });

    /* THE ENTRY POINT IS OBSIDIAN'S OWN RIBBON (2026-11-23): every
     * plugin's launcher lives in the ribbon on the left, where a member can
     * reorder or hide it in Settings, Appearance, Ribbon menu. One icon, the
     * dashboard, with the same words and the same function as the command.
     * The folder-tree footer button and the top row's gear stay; Obsidian
     * removes the ribbon icon on unload. */
    this.addCommand({
      id: 'open-dashboard',
      name: 'Open myICOR dashboard',
      callback: () => this.activateDashboard(),
    });
    this.addRibbonIcon('gauge', 'Open myICOR dashboard', () => this.activateDashboard());

    /* NO VAULT ACTIONS OF ITS OWN (1.2.0, the independence audit of
     * 2026-12-02). Connect made a quick note, a canvas in the Inbox and
     * collapsed the folders; each has an owner now: ICOR Scratchpad captures
     * (`api.capture`), ICOR Canvases makes canvases, ICOR Interface collapses
     * the folders, and Obsidian's own Unique note, Create new canvas and the
     * file explorer's button do them without those plugins. Connect keeps to
     * myICOR and the folder dashboards. */
    this.addCommand({
      id: 'connect',
      name: 'Connect to myICOR',
      callback: () => this.connect().catch((e) => new Notice('myICOR: ' + e.message)),
    });
    this.addCommand({
      id: 'sync-reflections',
      name: 'Sync myICOR reflections into your notes',
      callback: async () => {
        try {
          const r = await this.syncReflections();
          new Notice('myICOR: ' + r.lastCreated + ' new reflection' + (r.lastCreated === 1 ? '' : 's') + ' synced.');
        } catch (e) {
          new Notice('myICOR: sync failed: ' + e.message);
        }
      },
    });

    /* Folder-tree button: attach once the layout exists, re-attach whenever
     * the file explorer leaf is rebuilt. */
    /* The colours and the stages: the vault's schema, read once the vault is
     * there and again whenever it changes. */
    /* The kit reads the schema again the moment it changes (written, made, moved or deleted) while Connect is on. */
    this.schema = null;
    this.kit = IcorKit.kitFor(this.app, this);
    const applySchema = (first) => {
      try {
        this.schema = this.vaultSchema();
        applySchemaFolders(this.schema, this.kit.dailyFolder());
        applySchemaStages(this.schema);
        this.resolveFolders(first === true);
        this.attachRoomButtons();
        for (const leaf of this.app.workspace.getLeavesOfType(ROOM_VIEW_TYPE)) {
          if (leaf.view && typeof leaf.view.renderRoom === 'function') leaf.view.renderRoom();
        }
      } catch (e) {
        console.error('ICOR Connect: the schema\'s colours could not be applied', e);
      }
    };
    this.app.workspace.onLayoutReady(() => {
      this.kit.load(true).then(() => {
        applySchema(true);
        this.register(this.kit.onChange(() => applySchema(false)));
      }).catch((e) => console.error('ICOR Connect: the schema could not be read', e));
    });

    // 1.5.1: the myICOR tab asleep after a reload or an update says "myICOR", not "myicor-dashboard"
    this.app.workspace.onLayoutReady(() => IcorKit.nameSleepingTabs(this.app, { [VIEW_TYPE]: { title: 'myICOR', icon: 'infinity' }, [ROOM_VIEW_TYPE]: { title: 'Folder', icon: 'gauge' } }));
    this.app.workspace.onLayoutReady(() => {
      this.resolveFolders(false);
      this.sweepRetiredRail();
      this.attachExplorerButton();
      this.attachBanner();
      this.attachRoomButtons();
      /* the explorer re-renders folder rows on collapse/expand and vault
       * changes; keep the folder buttons present without leaking observers */
      const explorer = document.querySelector('.workspace-leaf-content[data-type="file-explorer"]');
      if (explorer && !this.roomObserver) {
        this.roomObserver = new MutationObserver(() => {
          /* Re-attaching folder buttons is repair work nobody is watching,
             so it is debounced. */
          window.clearTimeout(this.roomObserverTimer);
          this.roomObserverTimer = window.setTimeout(() => this.attachRoomButtons(), 250);
        });
        this.roomObserver.observe(explorer, { childList: true, subtree: true });
      }
    });
    this.registerEvent(this.app.workspace.on('layout-change', () => {
      this.attachExplorerButton();
      this.attachBanner();
    }));
  }

  onunload() {
    if (this.explorerButtonEl) this.explorerButtonEl.remove();
    if (this.bannerEl) this.bannerEl.remove();
    if (this.roomObserver) this.roomObserver.disconnect();
    /* The folder buttons, the top buttons and the banner are LIVE, and their
       nodes come off on the way out like anything else this plugin owns.
       The rest are RETIRED: the four vault-action buttons this plugin put
       into the explorer's tool-button row up to 0.18.0, and
       `.micor-toolbar-extra`, the shared class of an older canvas and graph
       button. Nothing creates them any more. Their sweep outlives the code
       that made them on purpose, because an in-place upgrade from a build
       that still injected them leaves the nodes behind with nothing left to
       take them out. */
    for (const el of document.querySelectorAll('.micor-room-btn, .micor-top-btn, .micor-unique-note, .micor-daily-note, .micor-new-canvas, .micor-graph-view, .micor-banner, .micor-toolbar-extra')) el.remove();
    this.sweepRetiredRail();
    this.closeAuthServer();
  }

  /* THE RETIRED LEFT-RAIL NODES.
   *
   * The rail grouped Obsidian's ribbon actions into two containers behind a
   * fold. It is gone: the ribbon is hidden again and every entry point it
   * carried is back on a surface the user can see. Nothing in this build
   * creates these nodes, and an in-place upgrade from the rail build is the
   * only way they can exist - which is exactly why the sweep has to outlive
   * the code that made them, and why it runs at LOAD as well as at unload.
   * At unload alone it would only ever clean up after itself.
   *
   * The order is the whole rule. `.micor-rail-behind` holds OBSIDIAN'S OWN
   * ribbon actions, so its children go back into the host's container BEFORE
   * the container is removed. This sweep may never be the reason another
   * plugin's icon is missing. */
  sweepRetiredRail() {
    for (const behind of document.querySelectorAll('.micor-rail-behind')) {
      const host = behind.parentElement;
      if (!host) continue;
      for (const el of Array.from(behind.children)) host.appendChild(el);
    }
    for (const el of document.querySelectorAll('.micor-rail-fold, .micor-rail-behind, .micor-rail-vault, .micor-rail-mark')) el.remove();
    /* The body class, not the dashboard's own `.micor-rail` path element:
       only the rail build ever put this on <body>. */
    document.body.classList.remove('micor-rail');
    /* The file explorer's button row is Obsidian's (0.18.4). Up to 0.18.3 this
       plugin put two classes on it, `micor-tree-slot` and `micor-can-collapse`,
       for a theme rule INKLINE dropped in 1.9.0. Nothing is written into the
       row any more; a row an older build marked is handed back clean. */
    for (const row of document.querySelectorAll('.micor-tree-slot, .micor-can-collapse')) {
      row.classList.remove('micor-tree-slot', 'micor-can-collapse');
    }
  }

  async saveSettings() {
    /* The strip is the guard that keeps a token out of data.json. The one
       state it must not run in: an older build's tokens that the backend
       refused to take on load. Stripping them would lose the connection
       instead of moving it, so they stay, the Notice said so, and the next
       load tries again. */
    await this.saveData(this.secretsUnmoved ? this.data : persistableData(this.data));
  }

  /* --------------------------------------------------- where the keys live */

  /* What the setting says, defaulted; and what is actually in use here. */
  secretsBackendChoice() {
    return SECRETS_BACKENDS.includes(this.data.secretsBackend) ? this.data.secretsBackend : defaultSecretsBackend(this.app);
  }
  secretsBackend() {
    return effectiveSecretsBackend(this.secretsBackendChoice(), this.app);
  }
  /* The path in use: the setting when it passes the check, else the
     default. A stored value that fails the check never reaches the disk,
     and the old default reads as the new one (adoptEnvFilePath). */
  envFilePath() {
    return adoptEnvFilePath(this.data.envFilePath);
  }
  secretsBackendFor(name) {
    if (name === 'secret-storage') return new KeychainBackend(this.app.secretStorage);
    return new EnvFileBackend(this.app.vault.adapter, this.envFilePath());
  }
  secretsStore() {
    return this.secretsBackendFor(this.secretsBackend());
  }

  /* Runs once per load, after loadData and before anything reads a token.
     Order matters: the choice is pinned first so the .gitignore guard knows
     which file to cover, the guard runs before the migration can write a
     token anywhere, and the in-memory tokens are read last, from the
     backend that is in use and nowhere else. */
  async initSecrets() {
    let changed = false;
    if (!SECRETS_BACKENDS.includes(this.data.secretsBackend)) {
      this.data.secretsBackend = defaultSecretsBackend(this.app);
      changed = true;
    }
    const envPath = adoptEnvFilePath(this.data.envFilePath);
    if (this.data.envFilePath !== envPath) {
      this.data.envFilePath = envPath;
      changed = true;
    }
    await this.ensureGitignore();
    /* 0.17.0: a vault whose keys are still in the old file (the 2.x
       `06 AI Team` folder, read for legacy vaults only) is
       asked once whether to copy it to the new place. The flag is saved
       below before the question is shown, so it is never asked twice. */
    let offerMove = false;
    if (this.secretsBackend() === 'env-file' && this.data.envMoveOffered !== true) {
      let at = null;
      try { at = await this.secretsStore().locate(); } catch { at = null; }
      if (at && at.onLegacy) {
        this.data.envMoveOffered = true;
        offerMove = true;
        changed = true;
      }
    }
    const plain = splitPlaintextTokens(this.data.tokens);
    this.secretsUnmoved = false;
    if (plain) {
      try {
        await this.secretsStore().write(plain.secrets);
        this.data.tokens = plain.meta;
        changed = true;
      } catch (e) {
        this.secretsUnmoved = true;
        /* The backend refused, so the tokens stay where they were until it
           accepts them; blanking first would lose the connection. The
           sentence names the backend, never a value. */
        new Notice('myICOR: could not move the keys into ' + BACKEND_LABELS[this.secretsBackend()] + '. They stay in data.json until the next load.', 12000);
      }
    }
    if (changed) await this.saveSettings();
    /* 1.4.0: where keys are kept is one suite setting (the ICOR kit's .icor-for-life/suite.json). When another ICOR
       plugin chose it while Connect was off, Connect follows now and moves its own two keys there. Not while an older
       build's tokens wait in data.json: a save now would strip them before they are moved. */
    if (!this.secretsUnmoved) await this.followKeyStore();
    await this.loadTokens();
    if (offerMove) this.offerEnvFileMove();
  }

  /* ---- the env file's move out of the 2.x `06 AI Team` folder (0.17.0) ----
     Asked once at load, and on offer in the settings tab while the old
     file is the one in use. Every sentence names paths only. */
  offerEnvFileMove() {
    const text = 'myICOR: your keys are still read from the old file at ' + LEGACY_ENV_FILE_PATH + '. Their new place is ' + DEFAULT_ENV_FILE_PATH + '.';
    if (typeof createFragment !== 'function') {
      new Notice(text + ' The ICOR Connect settings have a button to copy them there.', 30000);
      return;
    }
    const frag = createFragment((f) => {
      f.createDiv({ text });
      const b = f.createEl('button', { text: 'Copy them there' });
      b.addEventListener('click', () => { this.moveEnvFileFromLegacy(); });
    });
    new Notice(frag, 30000);
  }

  /* Copy the old file to the default place and read it from there. The old
     file stays; the Notice says where. */
  async moveEnvFileFromLegacy() {
    const store = this.secretsBackendFor('env-file');
    let r = 'failed';
    try { r = await store.adoptLegacy(); } catch { r = 'failed'; }
    if (r === 'moved') {
      await this.ensureGitignore();
      await this.loadTokens();
      this.refreshExplorerDot();
      new Notice('myICOR: copied your keys file to ' + store.path + ' and reads it from there now. The old file is still at ' + store.fallback + '; the ICOR Connect settings can put it in the trash once nothing else reads it.', 15000);
    } else if (r === 'already') new Notice('myICOR: ' + store.path + ' is already there and is the file in use.');
    else if (r === 'none') new Notice('myICOR: there is no old keys file to copy.');
    else new Notice('myICOR: the keys file could not be copied to ' + store.path + '. Nothing was removed; the old file is still in use.', 12000);
    return r;
  }

  async trashLegacyEnvFile() {
    const store = this.secretsBackendFor('env-file');
    let gone = false;
    try { gone = await store.trashLegacy(); } catch { gone = false; }
    new Notice(gone ? 'myICOR: moved the old keys file at ' + store.fallback + ' to the trash.' : 'myICOR: the old keys file at ' + store.fallback + ' was not moved to the trash.');
    return gone;
  }

  /* this.tokens from the selected backend plus data.json's scope and expiry.
     No refresh token, no connection: an access token alone cannot renew. */
  async loadTokens() {
    const meta = this.data.tokens && typeof this.data.tokens === 'object' ? this.data.tokens : {};
    let secrets = null;
    try { secrets = await this.secretsStore().read(); } catch (e) { secrets = null; }
    if (!secrets || !secrets.refresh_token) {
      this.tokens = null;
      return;
    }
    this.tokens = {
      access_token: secrets.access_token || '',
      refresh_token: secrets.refresh_token,
      scope: meta.scope || OAUTH_SCOPE,
      expires_at: Number(meta.expires_at) || 0,
    };
  }

  /* Persist the in-memory tokens: the two secrets to the backend, the rest
     to data.json. The only writer of a token after load. */
  async saveTokens() {
    const t = this.tokens;
    await this.secretsStore().write({
      access_token: t ? t.access_token : '',
      refresh_token: t ? t.refresh_token : '',
    });
    this.data.tokens = t ? { scope: t.scope, expires_at: t.expires_at } : null;
    /* Holding a sign-in again (a new connection, a refresh that went through) ends an expired one. */
    if (t) delete this.data.signInExpired;
    await this.saveSettings();
  }

  /* A key pasted into the settings tab. The expiry is reset so the first
     call refreshes, which is also what proves a pasted refresh token. */
  async setSecretByHand(field, value) {
    const v = String(value == null ? '' : value).trim();
    if (!SECRET_FIELDS[field] || !v) return false;
    await this.secretsStore().write({ [field]: v });
    this.data.tokens = { scope: OAUTH_SCOPE, expires_at: 0 };
    await this.saveSettings();
    await this.loadTokens();
    this.refreshExplorerDot();
    return true;
  }

  /* Copy one key into `to`, then blank it where it came from. The copy
     lands first, so a refusal on either side never loses the key. */
  async moveSecret(field, to) {
    if (!SECRET_FIELDS[field] || !SECRETS_BACKENDS.includes(to)) return false;
    const from = to === 'secret-storage' ? 'env-file' : 'secret-storage';
    const src = this.secretsBackendFor(from);
    const dst = this.secretsBackendFor(to);
    const v = (await src.read())[field];
    if (!v) return false;
    await dst.write({ [field]: v });
    await src.write({ [field]: '' });
    await this.loadTokens();
    this.refreshExplorerDot();
    return true;
  }

  /* For each key: in which places a value exists. Presence only. */
  async secretLocations() {
    const read = async (name) => {
      try { return await this.secretsBackendFor(name).read(); } catch (e) { return null; }
    };
    const inStore = await read('secret-storage');
    const inEnv = await read('env-file');
    const plain = splitPlaintextTokens(this.data.tokens);
    const out = {};
    for (const f of SECRET_FIELD_NAMES) {
      out[f] = {
        'secret-storage': !!(inStore && inStore[f]),
        'env-file': !!(inEnv && inEnv[f]),
        'data-json': !!(plain && plain.secrets[f]),
      };
    }
    return out;
  }

  /* ------------------------------------------- one place for keys (1.4.0) */

  /* The suite's choice (the ICOR kit), adopted when there is one. Connect's own setting is the fallback, so a vault
     without the suite file keeps what it had. */
  async followKeyStore() {
    let ks = null;
    try { ks = await IcorKit.readKeyStore(this.app, { where: this.secretsBackendChoice(), envFile: this.envFilePath() }); } catch (e) { ks = null; }
    if (ks) await this.adoptKeyStore(ks);
  }

  /* Where keys are kept changed (here, in another ICOR plugin, or found on load): Connect keeps the choice in its own
     settings too, and moves its two keys to the new place, the copy first, so a refusal on either side never loses a
     key. A changed keys file alone moves nothing: Connect reads the file now named. True when something changed. */
  async adoptKeyStore(ks) {
    if (!ks || typeof ks !== 'object') return false;
    const toWhere = effectiveSecretsBackend(SECRETS_BACKENDS.includes(ks.where) ? ks.where : this.secretsBackendChoice(), this.app);
    const envNext = typeof ks.envFile === 'string' && ks.envFile.trim() ? normalizeEnvFilePath(ks.envFile) : { ok: false };
    const toEnv = envNext.ok ? envNext.path : this.envFilePath();
    const fromWhere = this.secretsBackend();
    const fromEnv = this.envFilePath();
    if (toWhere === fromWhere && toEnv === fromEnv) return false;
    if ((fromWhere === 'secret-storage' || toWhere === 'secret-storage') && !secretStorageUsable(this.app.secretStorage)) {
      new Notice('Connect cannot reach the chosen keychain here. No keys moved. Check your key settings.');
      return false;
    }
    const src = toWhere !== fromWhere ? this.secretsBackendFor(fromWhere) : null;
    let moving = null;
    if (src) {
      try { moving = await src.read(); } catch (e) { moving = null; }
    }
    const before = { secretsBackend: this.data.secretsBackend, envFilePath: this.data.envFilePath };
    this.data.secretsBackend = toWhere;
    this.data.envFilePath = toEnv;
    await this.saveSettings();
    await this.ensureGitignore();
    const vals = {};
    for (const f of SECRET_FIELD_NAMES) if (moving && moving[f]) vals[f] = moving[f];
    if (Object.keys(vals).length) {
      try {
        await this.secretsStore().write(vals);
      } catch (e) {
        /* The new place refused: Connect stays where its keys are. The sentence names the place, never a value. */
        Object.assign(this.data, before);
        await this.saveSettings();
        new Notice('myICOR: could not move the keys into ' + BACKEND_LABELS[toWhere] + '. They stay in ' + BACKEND_LABELS[fromWhere] + '.', 12000);
        await this.loadTokens();
        return false;
      }
      const blanks = {};
      for (const f of Object.keys(vals)) blanks[f] = '';
      try { await src.write(blanks); } catch (e) { /* the copy is in place; the old one stays until it can be cleared */ }
    }
    await this.loadTokens();
    this.refreshExplorerDot();
    return true;
  }

  /* --------------------------------------------- who is connected (1.4.0) */

  /* The member's name, email and membership for "Connected as …", read once per session while connected and kept
     (the three words only) in the plugin's settings. Each call is optional: a myICOR that does not send them leaves
     "Connected to myICOR". */
  async loadAccount() {
    if (!this.isConnected()) return null;
    /* 2.0.2: read once per session even when an account is kept. The sign-in token gives a name and an email but no
       plan, and a member who upgrades keeps the old plan; get_user_profile (myICOR, 9 Dec 2026) says the plan. */
    if (this.accountTried) return this.data.account || null;
    this.accountTried = true;
    const kept = this.data.account || null;
    const optional = (p) => p.then((v) => v, () => null);
    const [profile, journey] = await Promise.all([
      optional(this.mcpCall('get_user_profile')),
      this.lastHome && this.lastHome.journey ? Promise.resolve(this.lastHome.journey) : optional(this.mcpCall('get_my_journey')),
    ]);
    const fresh = accountFrom(profile, journey);
    if (!fresh) return kept;
    // What myICOR says now wins; what it does not say this time stays as it was.
    const a = kept ? { name: fresh.name || kept.name, email: fresh.email || kept.email, membership: fresh.membership || kept.membership } : fresh;
    this.data.account = a;
    try { await this.saveSettings(); } catch (e) { /* kept for this session only */ }
    return a;
  }

  /* ---------------------------------------------------------------- views */

  async activateDashboard(page) {
    const existing = this.app.workspace.getLeavesOfType(VIEW_TYPE);
    let leaf;
    if (existing.length > 0) {
      leaf = existing[0];
    } else {
      leaf = this.app.workspace.getLeaf(true);
      await leaf.setViewState({ type: VIEW_TYPE, active: true });
    }
    this.app.workspace.revealLeaf(leaf);
    if (page && leaf.view && leaf.view.setPage) leaf.view.setPage(page);
  }

  /* ------------------------------------------------- folder tree button -- */

  /* THE FILE EXPLORER'S BUTTON ROW IS OBSIDIAN'S (0.18.4).
   * Nothing is written into `.nav-buttons-container`: no class, no button.
   * Up to 0.18.3 the row carried `micor-tree-slot` / `micor-can-collapse` so the
   * theme could show Collapse all only with two or more folders open; INKLINE
   * 1.9.0 dropped that rule and ICOR Interface 0.11.0 now decides whether the
   * row shows at all. The row is only read, to find Obsidian's own Collapse all
   * button for the command below.
   * ---------------------------------------------------------------- */

  /* THE BANNER, WHICH THE THEME ALREADY DRAWS.
   *
   * INKLINE paints the ICOR for Life banner over the folder tree as a
   * `::before` on `.nav-header`, and it looks right with no plugin at all.
   * What it cannot be is CLICKABLE: a theme is CSS, and CSS has no way to
   * make a pseudo-element navigate anywhere.
   *
   * So this injects the one thing only the DOM can provide - a real anchor -
   * and the theme takes it from there. The handover is the class name
   * `micor-banner` and nothing else: INKLINE styles `a.micor-banner` with the
   * same artwork at the same geometry, and stands its painted copy down with
   * `:has(a.micor-banner)`. THE ARTWORK IS NOT HERE. It lives once, in the
   * theme, and a copy in this plugin would be the copy that goes stale.
   *
   * Which means the honest failure mode is worth naming: with a theme that
   * does not know this class, the anchor renders as an empty 4:1 box. It is
   * created only when the header carries INKLINE's own painted banner, which
   * is how it tells that the theme on the other side of the handover is the
   * one holding up its end.
   *
   * Rebuild rather than early-return, for the reason attachExplorerButton
   * gives: an anchor left by an earlier instance keeps its old handler. */
  attachBanner() {
    const header = document.querySelector(
      '.workspace-leaf-content[data-type="file-explorer"] .nav-header');
    if (!header) return;

    const stale = header.querySelector('a.micor-banner');
    if (stale) {
      if (stale.dataset.micorVersion === this.manifest.version
        && stale.dataset.micorInstance === String(this.instanceId)) return;
      stale.remove();
    }

    /* Does the active theme paint a banner here? Read the pseudo-element the
       theme would have drawn, with the anchor absent, and look for an image.
       A theme with no opinion about `.nav-header::before` reports `none` and
       gets no anchor - so this never leaves an empty box on a theme that was
       not built for it. */
    const painted = window.getComputedStyle(header, '::before');
    if (!painted || painted.backgroundImage === 'none' || painted.content === 'none') return;

    const link = header.createEl('a', { cls: 'micor-banner' });
    header.prepend(link);
    link.dataset.micorVersion = this.manifest.version;
    link.dataset.micorInstance = String(this.instanceId);
    /* setAttribute rather than createEl's `href` option: that option has not
       been supported uniformly across the Obsidian API versions this plugin
       runs on, and an anchor with no href is not a link at all - no pointer,
       no keyboard focus, nothing in the status bar on hover. */
    link.setAttribute('href', SITE_URL);
    link.setAttribute('aria-label', 'ICOR for Life - myicor.com');
    link.setAttribute('rel', 'noopener noreferrer');

    /* Handled rather than left to the host: an href alone behaves differently
       across Obsidian's desktop and mobile shells, and a banner that opens a
       page INSIDE the vault window is a trap the user has to find their way
       out of. */
    link.addEventListener('click', (evt) => {
      evt.preventDefault();
      window.open(SITE_URL, '_blank');
    });

    this.bannerEl = link;
  }

  attachExplorerButton() {
    const explorer = document.querySelector('.workspace-leaf-content[data-type="file-explorer"]');
    if (!explorer) return;
    /* 1.5.0 (ICOR-67): while ICOR Interface's App navigation is open, the myICOR row lives there (navItem, below), so
       the band under the file tree goes; it comes back the moment the App navigation is closed or Interface is off. */
    if (IcorKit.appNavOpen && IcorKit.appNavOpen(this.app)) {
      const band = explorer.querySelector('.micor-explorer-footer');
      if (band) band.remove();
      if (this.explorerButtonEl === band) this.explorerButtonEl = null;
      return;
    }

    /* Rebuild instead of early-return: a footer left behind by an earlier
     * plugin instance would keep its OLD click handler forever. */
    const stale = explorer.querySelector('.micor-explorer-footer');
    const wasOpen = stale ? stale.classList.contains('is-open') : false;
    if (stale) {
      if (stale.dataset.micorVersion === this.manifest.version && stale.dataset.micorInstance === String(this.instanceId)) return;
      stale.remove();
    }

    const footer = explorer.createDiv({ cls: 'micor-explorer-footer' });
    footer.dataset.micorVersion = this.manifest.version;
    footer.dataset.micorInstance = String(this.instanceId);
    if (wasOpen) footer.classList.add('is-open');

    /* The nav sits ABOVE the button and unfolds upward when connected. */
    const nav = footer.createDiv({ cls: 'micor-nav' });
    const navInner = nav.createDiv({ cls: 'micor-nav-inner' });
    for (const page of PAGES) {
      const item = navInner.createDiv({ cls: 'micor-nav-item' });
      setIcon(item.createDiv({ cls: 'micor-nav-icon' }), page.icon);
      item.createSpan({ text: page.label });
      item.addEventListener('click', () => {
        footer.classList.remove('is-open');
        this.activateDashboard(page.key);
      });
    }

    const btn = footer.createDiv({ cls: 'micor-explorer-button' });
    const mark = btn.createDiv({ cls: 'micor-explorer-mark' });
    drawMark(mark);
    btn.createSpan({ cls: 'micor-explorer-label', text: 'myICOR' });
    const chevron = btn.createDiv({ cls: 'micor-explorer-chevron' });
    setIcon(chevron, 'chevron-up');
    const status = btn.createDiv({ cls: 'micor-explorer-dot' });
    this.paintExplorerDot(status, btn);
    btn.addEventListener('click', () => {
      /* Not connected: straight to the connect screen. Connected: the
       * button is the fold/unfold toggle for the nav. */
      if (!this.isConnected()) {
        this.activateDashboard();
        return;
      }
      const open = footer.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(open));
    });

    this.explorerButtonEl = footer;
  }

  /* The settings gear lives alone in the right sidebar's top row now
   * (the left header stays stock - injecting there raced Obsidian's own
   * sidebar toggle and shuffled the order on collapse/reopen). This row
   * used to also carry a terminal shortcut wired to the retired
   * third-party Terminal plugin; the terminal is ICOR Terminal
   * now, launched from its own icon in the ribbon on the left, so this
   * method does not touch it any more. */
  attachTopButtons() {
    const right = document.querySelector('.workspace-split.mod-right-split .workspace-tab-header-container');
    if (!right || right.querySelector('.micor-top-settings')) return;

    const gear = createDiv({ cls: 'clickable-icon micor-top-btn micor-top-settings', attr: { 'aria-label': 'Settings' } });
    setIcon(gear, 'settings');
    gear.addEventListener('click', () => this.app.setting.open());

    right.appendChild(gear);
  }

  /* Bind every folder to the one the vault ACTUALLY has, by full name (the
   * 3.0 name first, then an older vault's), and say so out loud when one is
   * missing.
   *
   * The failure this closes is not a crash, it is a shrug: a `data-path`
   * selector that matches nothing throws nothing, so a missing folder lost its
   * dashboard button without a single line in the console, and the plugin
   * just quietly did less. Said once, at load, and never again. */
  resolveFolders(report = true) {
    const missing = [];
    for (const folder of FOLDERS) {
      const found = findFolder(this.app.vault, folder);
      folder.path = found || nameOf(folder);
      if (!found && !folder.optional) missing.push(nameOf(folder));
    }
    /* Said once, when the schema has given the vault's own names. */
    if (!report) return;
    /* A vault with none of the folders is not an ICOR for Life vault, and
     * telling somebody their plain vault is broken would be the louder wrong
     * answer. */
    if (missing.length === FOLDERS.filter((f) => !f.optional).length) return;
    if (missing.length === 0) return;
    const message = 'ICOR Connect: this vault has no ' + missing.join(', ') + ' folder'
      + (missing.length === 1 ? '. Its dashboard and folder button are' : 's. Their dashboards and folder buttons are')
      + ' unavailable until the folder' + (missing.length === 1 ? ' is' : 's are') + ' there.';
    console.warn(message);
    new Notice(message, 12000);
  }

  /** Where synced reflections land: 04 Notes/ICOR Journey Notes, or inside the Inner World a vault from before the
   *  Workbench layout still has. */
  reflectionsDir() {
    const notes = FOLDERS.find((f) => f.key === REFLECTIONS_FOLDER) || BUILTIN_FOLDERS.find((f) => f.key === REFLECTIONS_FOLDER);
    const base = findFolder(this.app.vault, notes);
    if (base) return base + '/' + REFLECTIONS_SUBDIR;
    const innerEntry = FOLDERS.find((f) => f.key === 'inner');
    const inner = innerEntry ? findFolder(this.app.vault, innerEntry) : null;
    if (inner && /Inner World$/.test(inner)) return inner + '/' + REFLECTIONS_SUBDIR;
    throw new Error('this vault has no ' + nameOf(notes) + ' folder, so there is nowhere to sync reflections into');
  }

  /** The vault's own schema, through the kit; null in a vault without one (or with one that is not a schema), where
   *  the built-in rooms and the stylesheet's colours stand in. */
  vaultSchema() {
    const kit = this.kit || IcorKit.kitFor(this.app);
    return kit.source() === 'built in' ? null : kit.schema();
  }

  attachRoomButtons() {
    this.attachTopButtons();
    for (const folder of FOLDERS) {
      const title = document.querySelector('.nav-folder-title[data-path="' + folder.path + '"]');
      if (!title || title.querySelector('.micor-room-btn')) continue;
      const btn = title.createDiv({ cls: 'micor-room-btn', attr: { 'aria-label': folder.path + ' dashboard' } });
      setIcon(btn, 'gauge');
      btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        ev.preventDefault();
        this.openRoomDashboard(folder.path);
      });
    }
  }

  async openRoomDashboard(roomPath) {
    const existing = this.app.workspace.getLeavesOfType(ROOM_VIEW_TYPE);
    const leaf = existing.length ? existing[0] : this.app.workspace.getLeaf(true);
    await leaf.setViewState({ type: ROOM_VIEW_TYPE, active: true, state: { room: roomPath } });
    this.app.workspace.revealLeaf(leaf);
  }


  refreshExplorerDot() {
    /* Cosmetic only — must never mask a real error on the auth path. */
    try { IcorKit.navChanged(this.app, 'icor-for-life-connect'); } catch (e) { /* no workspace (tests) */ }
    try {
      const dot = document.querySelector('.micor-explorer-dot');
      if (dot) this.paintExplorerDot(dot, document.querySelector('.micor-explorer-button'));
    } catch (e) { /* no DOM (tests) or dot not mounted: nothing to update */ }
  }

  /* The myICOR row in ICOR Interface's App navigation (1.5.0, ICOR-67): the same state as the band's dot, in words
     ("Synced 2 min ago", "Connect", "Sign in again"), and signed in, the dashboard's four pages under it. */
  navItem() {
    return navItemFor({
      state: explorerDotState(this.isConnected(), !!(this.data && this.data.signInExpired)),
      checking: !!this.authInFlight,
      syncing: !!this.syncInFlight,
      lastSyncAt: this.data && this.data.reflectionSync ? this.data.reflectionSync.lastSyncAt : null,
      open: (page) => this.activateDashboard(page),
    });
  }

  /* One state on the dot (explorerDotState), and the row's name says it in words for a screen reader and a hover. */
  paintExplorerDot(dot, btn) {
    const state = explorerDotState(this.isConnected(), !!(this.data && this.data.signInExpired));
    dot.toggleClass('is-connected', state === 'connected');
    dot.toggleClass('is-expired', state === 'expired');
    if (btn) {
      const label = state === 'expired' ? 'myICOR: sign-in expired, connect again' : 'myICOR';
      btn.setAttribute('aria-label', label);
      btn.setAttribute('title', label);
    }
  }

  /* ------------------------------------------------------------- oauth --- */

  isConnected() {
    return !!(this.tokens && this.tokens.refresh_token);
  }

  /** api.journey(): the member's journey from what Connect already holds: the Home's data of this session, else the
   *  summary kept from the last one. Never a call to myICOR; all null but signedIn when signed out. */
  journey() {
    const signedIn = this.isConnected();
    if (!signedIn) return journeyModel(null, false);
    if (this.lastHome) return journeyModel(this.lastHome, true, (id) => this.lessonCache.get(id) || null);
    const kept = this.data && this.data.journey;
    if (!kept || typeof kept !== 'object') return journeyModel(null, true);
    return {
      signedIn: true,
      stage: JOURNEY_STAGES.includes(kept.stage) ? kept.stage : null,
      currentLesson: kept.currentLesson && kept.currentLesson.title ? { title: String(kept.currentLesson.title), url: kept.currentLesson.url ? String(kept.currentLesson.url) : null } : null,
      growthAssignment: kept.growthAssignment && kept.growthAssignment.title ? { title: String(kept.growthAssignment.title), done: !!kept.growthAssignment.done } : null,
    };
  }

  /** Keeps the journey summary in the plugin's settings when it changed, so api.journey() has it after a restart
   *  before the dashboard is opened. Only the words and links shown; no token, nothing else from the account. */
  async rememberJourney() {
    if (!this.isConnected() || !this.lastHome) return;
    const m = journeyModel(this.lastHome, true, (id) => this.lessonCache.get(id) || null);
    const keep = { stage: m.stage, currentLesson: m.currentLesson, growthAssignment: m.growthAssignment };
    if (JSON.stringify(keep) === JSON.stringify(this.data.journey || null)) return;
    this.data.journey = keep;
    try { await this.saveSettings(); } catch (e) { console.error('ICOR Connect: the journey could not be kept', e); }
  }

  /** api.open(opts?): opens the myICOR dashboard, on a page when one is named ('home', 'search', 'latest',
   *  'announcements'; a string or { page }). */
  async apiOpen(opts) {
    const page = typeof opts === 'string' ? opts : (opts && typeof opts === 'object' ? opts.page : null);
    await this.activateDashboard(page && PAGES.some((p) => p.key === (PAGE_ALIASES[page] || page)) ? page : undefined);
  }

  closeAuthServer() {
    if (this.authServer) {
      try { this.authServer.close(); } catch (e) { /* already closed */ }
      this.authServer = null;
    }
    if (this.authTimer) {
      window.clearTimeout(this.authTimer);
      this.authTimer = null;
    }
  }

  /* Full connect flow: loopback server -> dynamic registration -> browser
   * consent -> code exchange -> persist tokens -> wire Claude. */
  async connect() {
    if (this.authInFlight) return this.authInFlight;
    this.authInFlight = this.doConnect().finally(() => {
      this.authInFlight = null;
      this.lastAuthUrl = null;
      this.closeAuthServer();
    });
    return this.authInFlight;
  }

  /* Connecting off the desktop app: one Notice that names the way out, then the error doConnect rejects with. */
  refuseConnectOffDesktop() {
    new Notice(
      this.secretsBackend() === 'env-file'
        ? 'Connecting needs the desktop app once. With the env file as the backend the connection follows the vault when your sync carries hidden files (iCloud Drive and Dropbox do; Obsidian Sync skips files whose name starts with a dot). With Obsidian Sync, paste the refresh token into the settings tab on this device.'
        : "Connecting needs the desktop app, and with Obsidian's keychain as the backend the connection stays on the device where you connect. Switch to the env file in the settings to share one connection through the vault.",
      12000
    );
    throw new Error('connecting requires the desktop app');
  }

  async doConnect() {
    /* The loopback callback server and PKCE need node http/crypto, which the
     * mobile webview does not have. Whether one desktop connect covers every
     * device depends on where the keys live: the env file rides with the
     * vault, Obsidian's keychain stays on the device it was written on, so
     * the sentence names the way out rather than promising a sync.
     *
     * The check is the first statement, before any require: that is the
     * guard shape the community directory's scanner recognises for a plugin
     * that keeps isDesktopOnly false (same shape as Planner's imapConnect).
     * A try/catch around the require does not read as a guard to it, and
     * neither does isDesktopApp or a Notice before the exit: the scanner knows
     * `if (!Platform.isDesktop) return …` (1.7.4). isDesktopApp, what makes
     * Node real, is checked right after. Both are false on a phone. */
    if (!Platform.isDesktop) return this.refuseConnectOffDesktop();
    if (!Platform.isDesktopApp) return this.refuseConnectOffDesktop();
    const http = require('http');
    const pkce = await makePkce();

    const codePromise = new Promise((resolve, reject) => {
      this.authServer = http.createServer((req, res) => {
        const url = new URL(req.url, 'http://127.0.0.1');
        if (url.pathname !== '/callback') {
          res.writeHead(404).end();
          return;
        }
        const err = url.searchParams.get('error');
        const code = url.searchParams.get('code');
        const state = url.searchParams.get('state');
        const ok = !err && code && state === pkce.state;
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(callbackHtml(!!ok, err || (state !== pkce.state ? 'state mismatch' : '')));
        if (ok) resolve(code);
        else reject(new Error(err === 'access_denied' ? 'access was denied in the browser' : (err || 'state mismatch')));
      });
      this.authServer.on('error', reject);
      /* window's timer, cleared by closeAuthServer (after every connect, and in onunload) */
      this.authTimer = window.setTimeout(
        () => reject(new Error('timed out waiting for the browser login (5 minutes)')),
        AUTH_TIMEOUT_MS
      );
    });

    await new Promise((resolve, reject) => {
      this.authServer.listen(0, '127.0.0.1', resolve);
      this.authServer.on('error', reject);
    });
    const port = this.authServer.address().port;
    const redirectUri = 'http://127.0.0.1:' + port + '/callback';

    /* Dynamic client registration (RFC 7591; stateless on the server, PKCE
     * carries the security). Registered fresh per connect so the redirect
     * port always matches. */
    const reg = await requestUrl({
      url: REGISTER_URL,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        client_name: 'ICOR for Life Scaffold (Obsidian)',
        redirect_uris: [redirectUri],
        grant_types: ['authorization_code', 'refresh_token'],
        response_types: ['code'],
        token_endpoint_auth_method: 'none',
      }),
      throw: false,
    });
    if (reg.status !== 201 && reg.status !== 200) {
      throw new Error('myICOR did not answer just now (' + reg.status + '). Try again in a moment.');
    }
    this.data.clientId = reg.json.client_id;

    const authUrl =
      AUTHORIZE_URL +
      '?client_id=' + encodeURIComponent(this.data.clientId) +
      '&redirect_uri=' + encodeURIComponent(redirectUri) +
      '&response_type=code' +
      '&code_challenge=' + encodeURIComponent(pkce.challenge) +
      '&code_challenge_method=S256' +
      '&scope=' + encodeURIComponent(OAUTH_SCOPE) +
      '&state=' + encodeURIComponent(pkce.state);

    this.lastAuthUrl = authUrl;
    const opened = openInSystemBrowser(authUrl);
    new Notice(
      opened
        ? 'myICOR: sign in in your browser…'
        : 'myICOR: your browser did not open. Use the link under the Connect button.',
      8000
    );

    const code = await codePromise;

    const tok = await requestUrl({
      url: TOKEN_URL,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        grant_type: 'authorization_code',
        code: code,
        code_verifier: pkce.verifier,
        redirect_uri: redirectUri,
        client_id: this.data.clientId,
      }),
      throw: false,
    });
    if (tok.status !== 200 || !tok.json.access_token) {
      throw new Error('myICOR did not accept the sign-in (' + tok.status + '). Try again.');
    }
    this.storeTokens(tok.json);
    /* A new sign-in may be someone else: the name shown in the settings is read again. */
    delete this.data.account;
    this.accountTried = false;
    const who = accountFrom(tok.json);
    if (who) this.data.account = who;
    await this.saveTokens();

    /* Give the Claude sessions in this vault the same context. */
    await this.wireClaude();

    this.refreshExplorerDot();
    new Notice('myICOR: connected.');
  }

  /* In memory only; saveTokens persists. */
  storeTokens(body) {
    this.tokens = {
      access_token: body.access_token,
      refresh_token: body.refresh_token,
      scope: body.scope || OAUTH_SCOPE,
      /* refresh one minute early so a call never rides an expiring token */
      expires_at: Date.now() + Math.max(60, (body.expires_in || 900) - 60) * 1000,
    };
  }

  /* One refresh at a time. The dashboard makes several calls at once; with an
   * expired access token each used to refresh with the same refresh token,
   * and the server rotates it, so all but the first were refused and the
   * member was signed out at random. Every caller now waits on the one
   * refresh in flight. */
  async ensureToken() {
    if (!this.tokens) throw new Error('not connected');
    if (this.tokens.access_token && Date.now() < this.tokens.expires_at) return this.tokens.access_token;
    if (!this.refreshing) {
      this.refreshing = this.refreshTokens().finally(() => { this.refreshing = null; });
    }
    return this.refreshing;
  }

  /* The connection is dropped only when the server says the refresh token is
   * no good (OAuth's invalid_grant, or a 400/401 with no reason). A busy
   * server, a rate limit or no network keeps it, and the call says to try
   * again: a passing hiccup must not sign anyone out. */
  async refreshTokens() {
    const sent = this.tokens.refresh_token;
    let resp;
    try {
      resp = await requestUrl({
        url: TOKEN_URL,
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ grant_type: 'refresh_token', refresh_token: sent }),
        throw: false,
      });
    } catch (e) {
      throw new Error('myICOR could not be reached. You are still connected; try again in a moment.');
    }
    let body = null;
    try { body = resp.json; } catch (e) { body = null; }
    if (resp.status === 200 && body && body.access_token) {
      if (!this.tokens || this.tokens.refresh_token !== sent) {
        /* signed out (or reconnected) while the refresh was on its way */
        if (!this.tokens) throw new Error('not connected');
        return this.tokens.access_token;
      }
      this.storeTokens(body); /* rotation: the refresh token is replaced */
      await this.saveTokens();
      return this.tokens.access_token;
    }
    const reason = body && typeof body.error === 'string' ? body.error : '';
    const rejected = reason === 'invalid_grant' || ((resp.status === 400 || resp.status === 401) && !reason);
    if (rejected) {
      /* Refresh token revoked or expired: drop to disconnected cleanly, and remember why, so the row under the
         file list can say so (its one marker dot) until the member connects again or signs out. */
      this.tokens = null;
      if (this.data) this.data.signInExpired = true;
      await this.saveTokens();
      this.refreshExplorerDot();
      throw new Error('session expired: connect to myICOR again');
    }
    throw new Error('myICOR did not answer just now (' + resp.status + '). You are still connected; try again in a moment.');
  }

  async disconnect() {
    this.tokens = null;
    /* Signing out by hand is not a problem to report. */
    if (this.data) delete this.data.signInExpired;
    /* Signed out, the journey is no one's: api.journey() answers nulls, and the kept summary goes too. */
    this.lastHome = null;
    if (this.lessonCache) this.lessonCache.clear();
    if (this.data) delete this.data.journey;
    /* and so do the name and the membership shown in the settings */
    if (this.data) delete this.data.account;
    this.accountTried = false;
    await this.saveTokens();
    this.refreshExplorerDot();
    new Notice('myICOR: disconnected. Your account is untouched; this vault just forgot its keys.');
  }

  /* --------------------------------------------------------- mcp calls --- */

  /* One tool call: the parsed JSON answer. Tools that answer in prose (the Build outline) go through mcpText. */
  async mcpCall(toolName, args) {
    const { text, isError } = await this.mcpRaw(toolName, args);
    const parsed = JSON.parse(text);
    if (isError) throw new Error(parsed.message || parsed.error || 'tool error');
    return parsed;
  }

  /* One tool call whose answer is text, not JSON (get_aynic_course: the ICOR Build outline). */
  async mcpText(toolName, args) {
    const { text, isError } = await this.mcpRaw(toolName, args);
    if (isError) throw new Error(String(text).slice(0, 200) || 'tool error');
    return text;
  }

  async mcpRaw(toolName, args) {
    const token = await this.ensureToken();
    const resp = await requestUrl({
      url: MCP_URL,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json, text/event-stream',
        'Authorization': 'Bearer ' + token,
      },
      body: JSON.stringify({
        jsonrpc: '2.0',
        id: Date.now(),
        method: 'tools/call',
        params: { name: toolName, arguments: args || {} },
      }),
      throw: false,
    });
    if (resp.status === 401) throw new Error('session expired: connect to myICOR again');
    const body = resp.json;
    if (!body || body.error) {
      throw new Error((body && body.error && body.error.message) || 'myICOR did not answer just now (' + resp.status + '). Try again in a moment.');
    }
    const content = body.result && body.result.content && body.result.content[0];
    if (!content || content.type !== 'text') throw new Error('myICOR sent an answer this version cannot read. Update ICOR Connect.');
    return { text: content.text, isError: !!body.result.isError };
  }

  /* The Home's data in one round of parallel calls. The courses are the page (no courses, no Home: the error says so);
     the journey, the library and the Build outline are each optional, so one tool that fails or is not there for this
     member costs its own piece only. */
  async fetchHomeData() {
    const optional = (p) => p.then((v) => v, () => null);
    const [courses, journey, latest, buildOutline] = await Promise.all([
      this.mcpCall('get_courses'),
      optional(this.mcpCall('get_my_journey')),
      optional(this.mcpCall('get_latest_resources', { limit: 30 })),
      optional(this.mcpText('get_aynic_course')),
    ]);
    const data = { courses, journey, latest, buildOutline, fetchedAt: new Date() };
    this.lastHome = data;
    void this.rememberJourney();
    return data;
  }

  /* ------------------------------------------------- reflection sync ---- */

  /* Escape a string for a double-quoted YAML scalar, flattened to one line. */
  yamlString(v) {
    return '"' + String(v).replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\s+/g, ' ').trim() + '"';
  }

  reflectionSlug(question) {
    const base = String(question || 'reflection')
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .trim()
      .replace(/\s+/g, '-')
      .slice(0, 60)
      .replace(/-+$/, '');
    return base || 'reflection';
  }

  reflectionNote(refl, nowIso) {
    const when = refl.answered_at || refl.completed_at || refl.created_at || nowIso;
    const date = String(when).slice(0, 10);
    const lines = [
      '---',
      'type: icor-reflection',
      'created: ' + nowIso.slice(0, 10),
      'myicor_id: ' + refl.id,
      'category: ' + this.yamlString(refl.question_category || 'Uncategorized'),
      'reflected_at: ' + date,
    ];
    if (typeof refl.quality_score === 'number' && refl.quality_score > 0) {
      lines.push('quality_score: ' + refl.quality_score);
    }
    if (refl.is_pinned === true) lines.push('pinned: true');
    lines.push('synced_at: ' + nowIso, '---', '');

    lines.push('# ' + String(refl.question_text || 'Reflection').replace(/\s+/g, ' ').trim(), '');
    lines.push('> Growth assignment reflection, synced from your myICOR account.', '');
    /* The answer is the user's own text: written VERBATIM, never edited. */
    lines.push('## My answer', '', String(refl.answer).trim(), '');
    if (refl.notes && String(refl.notes).trim()) {
      lines.push('## My notes', '', String(refl.notes).trim(), '');
    }
    const subs = this.renderSubAnswers(refl.question_answers, refl.question_notes);
    if (subs.length) {
      lines.push('## Sub-question answers', '', ...subs, '');
    }
    if (refl.ai_summary && String(refl.ai_summary).trim()) {
      lines.push('## AI summary (from myICOR)', '', String(refl.ai_summary).trim(), '');
    }
    return lines.join('\n');
  }

  /* question_answers is loosely-shaped JSON from the app; render what we can
   * recognize and silently skip the rest rather than dumping raw JSON. */
  renderSubAnswers(answers, notes) {
    const out = [];
    const push = (label, text) => {
      const t = String(text || '').trim();
      if (!t) return;
      if (label) out.push('- **' + String(label).replace(/\s+/g, ' ').trim() + '**', '', '  ' + t, '');
      else out.push('- ' + t, '');
    };
    const walk = (val) => {
      if (Array.isArray(val)) {
        for (const item of val) {
          if (typeof item === 'string') push(null, item);
          else if (item && typeof item === 'object') {
            push(item.question || item.q || item.title || null, item.answer || item.a || item.text || item.value);
          }
        }
      } else if (val && typeof val === 'object') {
        for (const [k, v] of Object.entries(val)) {
          if (typeof v === 'string') push(k, v);
        }
      }
    };
    walk(answers);
    walk(notes);
    return out;
  }

  async syncReflections(progressCb) {
    if (this.syncInFlight) throw new Error('a sync is already running');
    this.syncInFlight = true;
    IcorKit.navChanged(this.app, 'icor-for-life-connect');
    try {
      /* Reflections are notes, so they go through the Vault API (Obsidian's
       * cache and its serial writes), never straight to the disk adapter. */
      const vault = this.app.vault;
      const reflectionsDir = this.reflectionsDir();
      if (!vault.getFolderByPath(reflectionsDir)) await vault.createFolder(reflectionsDir);

      /* Which reflections already live in the vault? The myicor_id in
       * frontmatter is the sync key; the note content is never compared,
       * because local notes belong to the user once created. */
      const existing = new Set();
      const folder = vault.getFolderByPath(reflectionsDir);
      for (const f of (folder && folder.children) || []) {
        if (!(f instanceof TFile) || f.extension !== 'md') continue;
        const head = String(await vault.cachedRead(f)).slice(0, 800);
        const m = head.match(/^myicor_id:\s*([0-9a-f-]{36})\s*$/m);
        if (m) existing.add(m[1]);
      }

      /* Page through every answered reflection remotely. */
      const remote = [];
      let offset = 0;
      for (;;) {
        const page = await this.mcpCall('get_my_notes', { answered_only: true, limit: 100, offset });
        remote.push(...(page.reflections || []));
        if (!page.pagination || !page.pagination.hasMore) break;
        offset += 100;
        if (offset > 5000) break; /* runaway guard */
      }

      /* Reflections with no usable answer are remembered so later syncs do
       * not refetch them forever. */
      const skipped = new Set((this.data.reflectionSync && this.data.reflectionSync.skippedIds) || []);
      const fresh = remote.filter((r) => r.id && !existing.has(r.id) && !skipped.has(r.id));
      const nowIso = new Date().toISOString();
      let created = 0;
      for (const r of fresh) {
        const detail = await this.mcpCall('get_note_details', { note_id: r.id });
        const refl = detail.reflection;
        if (!refl || !refl.answer || !String(refl.answer).trim()) { skipped.add(r.id); continue; }
        const when = refl.answered_at || refl.completed_at || refl.created_at || nowIso;
        let path = reflectionsDir + '/' + String(when).slice(0, 10) + '_' + this.reflectionSlug(refl.question_text) + '.md';
        if (vault.getAbstractFileByPath(path)) {
          path = path.replace(/\.md$/, '-' + String(refl.id).slice(0, 8) + '.md');
        }
        if (vault.getAbstractFileByPath(path)) continue; /* same reflection, same day: already there */
        await vault.create(path, this.reflectionNote(refl, nowIso));
        created++;
        if (progressCb) progressCb(created, fresh.length);
      }

      this.data.reflectionSync = {
        lastSyncAt: nowIso,
        lastCreated: created,
        totalLocal: existing.size + created,
        totalRemote: remote.length,
        skippedIds: [...skipped].slice(-500),
      };
      await this.saveSettings();
      return this.data.reflectionSync;
    } finally {
      this.syncInFlight = false;
      IcorKit.navChanged(this.app, 'icor-for-life-connect');
    }
  }

  /* ---------------------------------------------- Claude context wiring -- */

  /* `.mcp.json` is a dotfile, which Obsidian's vault index does not list, so
   * it is read and written through the adapter. A file that is not valid
   * JSON is left exactly as it is: rewriting it would lose the member's
   * other servers. Returns whether myICOR is wired. */
  async wireClaude() {
    const adapter = this.app.vault.adapter;
    let cfg = {};
    if (await adapter.exists('.mcp.json')) {
      try {
        cfg = JSON.parse(await adapter.read('.mcp.json'));
      } catch (e) {
        new Notice('myICOR: your AI could not be connected, because the file .mcp.json in your vault could not be read. It was left as it is. Fix or remove it, then try again.', 12000);
        return false;
      }
      if (!cfg || typeof cfg !== 'object' || Array.isArray(cfg)) {
        new Notice('myICOR: your AI could not be connected, because the file .mcp.json in your vault could not be read. It was left as it is.', 12000);
        return false;
      }
    }
    if (!cfg.mcpServers || typeof cfg.mcpServers !== 'object') cfg.mcpServers = {};
    /* URL only — Claude Code runs its own OAuth against the same server. */
    cfg.mcpServers.myicor = { type: 'http', url: MCP_URL };
    await adapter.write('.mcp.json', JSON.stringify(cfg, null, 2) + '\n');
    return true;
  }

  async isClaudeWired() {
    const adapter = this.app.vault.adapter;
    if (!(await adapter.exists('.mcp.json'))) return false;
    try {
      const cfg = JSON.parse(await adapter.read('.mcp.json'));
      return !!(cfg.mcpServers && cfg.mcpServers.myicor);
    } catch (e) {
      return false;
    }
  }

  async ensureGitignore() {
    const adapter = this.app.vault.adapter;
    /* The ignored paths are read from the host at call time, never written
       down: the plugin's folder FOLLOWS the manifest id, the config dir
       itself can be renamed in Obsidian's settings, and the env file is a
       setting. A literal here survives a rename of any of them and then
       guards the wrong path. The env file is covered only while it is the
       backend in use; data.json always, for the builds before 0.15.0 that
       wrote tokens into it. */
    const lines = [this.app.vault.configDir + '/plugins/' + this.manifest.id + '/data.json'];
    if (this.secretsBackend() === 'env-file') {
      lines.push(this.envFilePath());
      /* While the old file (the 2.x `06 AI Team` folder) is the one in use, it is covered too. */
      let at = null;
      try { at = await this.secretsStore().locate(); } catch { at = null; }
      if (at && at.onLegacy && !lines.includes(at.active)) lines.push(at.active);
    }
    let gi = '';
    if (await adapter.exists('.gitignore')) gi = await adapter.read('.gitignore');
    const have = new Set(gi.split('\n').map((l) => l.trim()));
    const missing = lines.filter((l) => !have.has(l));
    if (!missing.length) return;
    const sep = gi === '' || gi.endsWith('\n') ? '' : '\n';
    await adapter.write(
      '.gitignore',
      gi + sep + '\n# ICOR Connect token store (hard rule 9: secrets never reach git)\n' + missing.join('\n') + '\n'
    );
  }
}

export { MyicorConnectPlugin };
