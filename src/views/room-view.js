import { ItemView } from 'obsidian';
import { REFLECTIONS_SUBDIR } from '../constants.js';
import { strokeEl, outerUnread, outerLinked, kickerDate } from '../ui-bits.js';
import {
  ROOM_VIEW_TYPE, STAGES, FOLDERS, paletteOf, typeColour, folderColour, colourVars, setVars, nameOf, folderKicker,
  folderFor,
} from '../folders.js';

/* ------------------------------------------------------------------------- *
 * Folder dashboards: vault-local dashboards, one per folder, each opening
 * with the folders grouped by ICOR stage (Input, Control, Output, and
 * Refine, which has no folder). All metrics
 * are computed from the vault itself (files, frontmatter, mtimes): code
 * does the counting. No myICOR connection required.
 * ------------------------------------------------------------------------- */

class RoomDashboardView extends ItemView {
  constructor(leaf, plugin) {
    super(leaf);
    this.plugin = plugin;
    /* `room` is the name the saved workspace state uses (see getState), so
     * the property keeps it; it holds the bound folder's path. */
    this.room = FOLDERS[0].path;
  }

  getViewType() { return ROOM_VIEW_TYPE; }
  getDisplayText() {
    const folder = folderFor(this.room);
    return folder ? folder.path.replace(/^\d+ /, '') : 'Folder';
  }
  getIcon() { return 'gauge'; }

  getState() { return { room: this.room }; }
  async setState(state, result) {
    /* Workspace state stores a PATH, and the folders were renamed in 3.0
     * (04 Inner World became 02 Inner World). Matching the full name against
     * the older names too reopens the folder the member left open instead of
     * dropping them back to Daily Notes, and never by its number. */
    const folder = state && state.room ? folderFor(state.room) : null;
    if (folder) this.room = folder.path;
    await super.setState(state, result);
    this.renderRoom();
  }

  async onOpen() {
    this.root = this.contentEl;
    this.root.addClass('micor-dash');
    this.renderRoom();
  }

  /* ------------------------------------------------------- vault access -- */

  files(sub) {
    const prefix = this.room + (sub ? '/' + sub : '') + '/';
    return this.plugin.app.vault.getFiles().filter((f) => f.path.startsWith(prefix));
  }

  notes(sub) {
    return this.files(sub).filter((f) => f.extension === 'md' && f.name !== 'README.md' && f.name !== '_template.md');
  }

  fm(file) {
    const c = this.plugin.app.metadataCache.getFileCache(file);
    return (c && c.frontmatter) || {};
  }

  daysAgo(ms) {
    return Math.floor((Date.now() - ms) / 86400000);
  }

  ageText(ms) {
    const d = this.daysAgo(ms);
    if (d <= 0) return 'TODAY';
    if (d === 1) return 'YESTERDAY';
    return d + ' DAYS AGO';
  }

  openFile(file) {
    this.plugin.app.workspace.getLeaf(false).openFile(file);
  }

  /* ---------------------------------------------------------- rendering -- */

  renderRoom() {
    if (!this.root) return;
    this.root.empty();
    const folder = folderFor(this.room) || FOLDERS[0];

    const mast = this.root.createDiv({ cls: 'micor-masthead' });
    mast.createDiv({ cls: 'micor-masthead-kicker', text: folderKicker(folder) });
    const h1 = mast.createEl('h1', { cls: 'micor-masthead-title', text: folder.title });
    const hand = h1.createSpan({ cls: 'micor-masthead-hand', text: folder.hand });
    hand.setAttribute('aria-hidden', 'true');
    strokeEl(mast, 'micor-masthead-stroke');

    const body = this.root.createDiv({ cls: 'micor-page' });
    this.renderStages(body, folder);
    const fn = {
      daily: () => this.renderDaily(body),
      inbox: () => this.renderInbox(body),
      inner: () => this.renderInner(body),
      outer: () => this.renderOuter(body),
      assets: () => this.renderAssets(body),
      journal: () => this.renderPlain(body, { what: 'notes', empty: 'your journal entries land here, by year and month' }),
      notes: () => this.renderPlain(body, { what: 'notes', empty: 'ideas, outlines, drafts and documents live here' }),
      contacts: () => this.renderPlain(body, { what: 'notes', empty: 'one note per person and per company' }),
      workbench: () => this.renderPlain(body, { what: 'files', empty: 'start a folder here for anything you are working on' }),
      ai: () => this.renderPlain(body, { what: 'notes', empty: 'your AI logs what it did here, one file a day' }),
      databases: () => this.renderPlain(body, { what: 'files', empty: 'Objects.base and data too large for notes live here' }),
      planner: () => this.renderPlain(body, { what: 'notes', empty: 'tasks from your task apps land here through ICOR Planner' }),
    }[folder.key];
    if (fn) fn();
    else this.renderPlain(body, { what: 'files', empty: 'nothing here yet' });

    const footer = this.root.createDiv({ cls: 'micor-footer' });
    footer.createSpan({ text: 'COMPUTED LIVE FROM THE VAULT · ' + new Date().toLocaleTimeString() });
  }

  /* The folders by ICOR stage, in folder order: Input (00 Inbox, 01 Daily Notes,
   * 02 Journal), Control (03 My Life to 06 Sources, 10 Files, 11 Databases), Output (07 Planner, 08 Workbench),
   * then Refine (09 AI). The open
   * folder is marked; a folder this vault does not have is shown, dimmed,
   * and does nothing. A click opens that folder's dashboard in this view. */
  renderStages(body, current) {
    const vault = this.plugin.app.vault;
    const exists = (f) => (vault && typeof vault.getAbstractFileByPath === 'function' ? !!vault.getAbstractFileByPath(f.path) : true);
    const map = body.createDiv({ cls: 'micor-stages', attr: { 'aria-label': 'Folders by ICOR stage' } });
    const schema = this.plugin.schema || null;
    const pal = paletteOf(schema);
    for (const stage of STAGES) {
      const row = map.createDiv({ cls: 'micor-stage micor-stage-' + stage.key });
      if (pal[stage.key]) setVars(row, colourVars('--micor-stage', { key: stage.key, hex: pal[stage.key] }));
      row.createDiv({ cls: 'micor-stage-label', text: stage.label });
      const list = row.createDiv({ cls: 'micor-stage-folders' });
      // in the vault's own folder order (2 Dec 2026: the Inbox first, then the daily notes and the journal)
      const folders = FOLDERS.filter((f) => f.stage === stage.key).sort((a, b) => a.path.localeCompare(b.path));
      if (!folders.length) {
        list.createDiv({ cls: 'micor-stage-about', text: stage.about });
        continue;
      }
      for (const f of folders) {
        const here = f === current;
        const present = exists(f);
        const chip = list.createEl('button', {
          cls: 'micor-stage-folder' + (here ? ' is-current' : '') + (present ? '' : ' is-missing'),
          text: f.path,
        });
        if (here) chip.setAttribute('aria-current', 'page');
        // a type's own folder wears the type's colour, any other its stage's
        const fc = folderColour(schema, nameOf(f));
        if (fc && fc.hex !== pal[stage.key]) setVars(chip, colourVars('--micor-stage', fc));
        if (!present) {
          chip.setAttribute('disabled', 'true');
          chip.setAttribute('aria-label', f.path + ', not in this vault');
          continue;
        }
        chip.addEventListener('click', () => {
          if (this.room === f.path) return;
          this.room = f.path;
          this.renderRoom();
          const ws = this.plugin.app.workspace;
          if (ws && typeof ws.requestSaveLayout === 'function') ws.requestSaveLayout();
        });
      }
    }
  }

  sect(body, kicker, bodyText) {
    const sec = body.createDiv({ cls: 'micor-sect in' });
    sec.createSpan({ cls: 'micor-sect-kicker', text: kicker });
    if (bodyText) sec.createDiv({ cls: 'micor-sect-body', text: bodyText });
    return sec;
  }

  slabBand(body) {
    return body.createDiv({ cls: 'micor-slabs micor-room-slabs' });
  }

  slab(band, value, small, label, marker) {
    const el = band.createDiv({ cls: 'micor-slab' + (marker ? ' is-marker' : '') });
    const b = el.createEl('b', { text: String(value) });
    if (small) b.createEl('small', { text: ' ' + small });
    el.createEl('span', { text: label });
  }

  fileRows(sec, files, opts) {
    const o = opts || {};
    if (!files.length) {
      sec.createDiv({ cls: 'micor-hand-note', text: o.empty || 'nothing here yet' });
      return;
    }
    const list = sec.createDiv({ cls: 'micor-gap-list' });
    for (const f of files) {
      const row = list.createDiv({ cls: 'micor-hit is-clickable micor-room-row' });
      const kicker = row.createDiv({ cls: 'micor-hit-kicker' });
      const rel = f.path.slice(this.room.length + 1);
      const folder = rel.includes('/') ? rel.slice(0, rel.lastIndexOf('/')).toUpperCase() : null;
      const parts = [];
      if (o.kicker) parts.push(o.kicker(f));
      else {
        if (folder) parts.push(folder);
        parts.push(this.ageText(f.stat.mtime));
      }
      kicker.setText(parts.join(' · '));
      if (f.extension === 'md') this.typeMark(row, f);
      row.createDiv({ cls: 'micor-hit-title', text: o.title ? o.title(f) : f.basename });
      row.addEventListener('click', () => this.openFile(f));
    }
  }

  /* A row in its note's type colour (a dot before its kicker), from the schema. */
  typeMark(row, file) {
    const type = this.fm(file).type;
    const c = type ? typeColour(this.plugin.schema || null, String(type)) : null;
    if (!c) return;
    row.addClass('has-type');
    row.setAttribute('data-type', String(type));
    setVars(row, colourVars('--micor-type', c));
  }

  recent(files, n) {
    return [...files].sort((a, b) => b.stat.mtime - a.stat.mtime).slice(0, n || 6);
  }

  /* ----------------------------------------------------- 00 daily notes -- */

  renderDaily(body) {
    const notes = this.notes();
    const daily = notes.filter((f) => /^\d{4}-\d{2}-\d{2}$/.test(f.basename));
    /* A quick capture is named by the moment it was made, in one of the three
       shapes the vault's validator accepts: YYYY-MM-DD-HHmmss (the Unique
       note creator the new-note button runs, -N on a same-second collision),
       the older YYYYMMDDHHmm (Obsidian's " 2" on a collision, " - title" when
       the member names it after the fact), and YYYYMMDDHHmmss with -N. */
    const captures = notes.filter((f) => /^(\d{4}-\d{2}-\d{2}-\d{6}(-\d+)?|\d{12}( \d+)?( - .+)?|\d{14}(-\d+)?)$/.test(f.basename));
    const processed = notes.filter((f) => this.fm(f).processed === true);
    const unprocessed = notes.filter((f) => this.fm(f).processed !== true);

    const band = this.slabBand(body);
    this.slab(band, unprocessed.length, null, 'waiting for processing', unprocessed.length > 0);
    this.slab(band, processed.length, null, 'processed and stamped');
    this.slab(band, daily.length, null, 'daily notes');
    this.slab(band, captures.length, null, 'quick captures');

    const todo = this.sect(body, 'NEEDS PROCESSING', unprocessed.length
      ? 'Unprocessed thought is invisible thought. Carry each line on with Make this line an object, or, with ICOR Agents, ask Holista to process your day.'
      : null);
    this.fileRows(todo, this.recent(unprocessed, 6), { empty: 'everything is stamped — clean desk' });

    const latest = this.sect(body, 'LATEST INK');
    this.fileRows(latest, this.recent(notes, 6), { empty: 'no notes yet — open today’s daily note and write' });
  }

  /* ----------------------------------------------------------- 01 inbox -- */

  renderInbox(body) {
    const active = this.notes().filter((f) => !f.path.includes('/archive/'));
    const archived = this.notes().filter((f) => f.path.includes('/archive/'));
    const scanner = this.files('Scanner Inbox');
    const oldest = active.length ? Math.max(...active.map((f) => this.daysAgo(f.stat.ctime))) : 0;

    const band = this.slabBand(body);
    this.slab(band, active.length, null, 'waiting in the inbox', active.length > 0);
    this.slab(band, archived.length, null, 'processed and archived');
    this.slab(band, scanner.length, null, 'in the scanner inbox');
    this.slab(band, active.length ? oldest : '—', active.length ? (oldest === 1 ? 'day' : 'days') : null, 'oldest waiting');

    const waiting = this.sect(body, 'WAITING', active.length
      ? 'The inbox empties. Give each item its place with Make this line an object, or, with ICOR Agents, ask Holista to process your inbox.'
      : null);
    this.fileRows(waiting, this.recent(active, 8), { empty: 'the inbox is empty — as it should be' });

    const arch = this.sect(body, 'RECENTLY ARCHIVED');
    this.fileRows(arch, this.recent(archived, 5), { empty: 'processed captures will land here' });
  }

  /* -------------------------------------------- 02 my life (inner world) -- */

  /** The folders the My Life dashboard reads. In the Workbench layout they are top folders of their own; in a vault
   *  from before it they sit inside the Inner World this view is bound to. */
  innerPaths() {
    if (/Inner World$/.test(this.room)) {
      const r = this.room;
      return { myLife: r + '/My Life', journal: r + '/Journal', contacts: r + '/Contacts', reflections: r + '/' + REFLECTIONS_SUBDIR };
    }
    const at = (key) => (FOLDERS.find((f) => f.key === key) || { path: '' }).path;
    let reflections = at('notes') + '/' + REFLECTIONS_SUBDIR;
    try { reflections = this.plugin.reflectionsDir(); } catch { /* the default stands */ }
    return { myLife: this.room, journal: at('journal'), contacts: at('contacts'), reflections };
  }

  notesUnder(path) {
    const prefix = path + '/';
    return this.plugin.app.vault.getFiles().filter((f) => f.path.startsWith(prefix) && f.extension === 'md' && f.name !== 'README.md' && f.name !== '_template.md');
  }

  renderInner(body) {
    const at = this.innerPaths();
    const journal = this.notesUnder(at.journal);
    const now = new Date();
    const monthPrefix = at.journal + '/' + now.getFullYear() + '/' + String(now.getMonth() + 1).padStart(2, '0') + '/';
    const thisMonth = journal.filter((f) => f.path.startsWith(monthPrefix));
    // each type where the schema puts it; the folder names inside My Life and Contacts only as the fallback
    const typeFolder = (type, fallback) => {
      const s = this.plugin.schema, f = s && s.types ? IcorKit.folderIn(s, type) : null;
      return f && !/Inner World$/.test(this.room) ? f : fallback;
    };
    const goals = this.notesUnder(typeFolder('goal', at.myLife + '/Goals'));
    const achieved = goals.filter((f) => this.fm(f).status === 'achieved');
    const projects = this.notesUnder(typeFolder('project', at.myLife + '/Projects'));
    const activeProjects = projects.filter((f) => this.fm(f).status === 'active');
    const people = this.notesUnder(typeFolder('person', at.contacts + '/People'));
    const companies = this.notesUnder(typeFolder('company', at.contacts + '/Companies'));
    const reflections = this.notesUnder(at.reflections);

    const band = this.slabBand(body);
    this.slab(band, journal.length, null, 'journal entries');
    this.slab(band, thisMonth.length, null, 'entries this month', thisMonth.length > 0);
    this.slab(band, achieved.length, '/ ' + goals.length, 'goals achieved');
    this.slab(band, activeProjects.length, '/ ' + projects.length, 'projects active');
    this.slab(band, people.length + companies.length, null, 'contacts');
    this.slab(band, reflections.length, null, 'myicor reflections');

    const gsec = this.sect(body, 'GOALS');
    if (!goals.length) {
      gsec.createDiv({ cls: 'micor-hand-note', text: 'no goals yet — every project needs one' });
    } else {
      const list = gsec.createDiv({ cls: 'micor-gap-list' });
      for (const g of goals) {
        const done = this.fm(g).status === 'achieved';
        const row = list.createDiv({ cls: 'micor-hit is-clickable micor-room-row' });
        this.typeMark(row, g);
        const k = row.createDiv({ cls: 'micor-hit-kicker' });
        k.createSpan({ cls: done ? 'micor-kicker-ok' : '', text: done ? 'ACHIEVED' : 'NOT ACHIEVED' });
        const linked = projects.filter((f) => {
          const goal = this.fm(f).goal;
          return goal && String(goal).includes(g.basename);
        });
        if (linked.length) k.createSpan({ text: ' · ' + linked.length + ' PROJECT' + (linked.length === 1 ? '' : 'S') });
        row.createDiv({ cls: 'micor-hit-title', text: g.basename });
        row.addEventListener('click', () => this.openFile(g));
      }
    }

    const psec = this.sect(body, 'ACTIVE PROJECTS');
    this.fileRows(psec, activeProjects, {
      empty: 'no active projects',
      kicker: (f) => {
        const m = this.fm(f);
        const parts = ['ACTIVE'];
        if (m.start_date) parts.push('SINCE ' + kickerDate(m.start_date));
        return parts.join(' · ');
      },
    });

    const latest = this.sect(body, 'LATEST INK');
    this.fileRows(latest, this.recent(this.notes(), 6));
  }

  /* ---------------------------------------------------------- 04 assets -- */

  renderAssets(body) {
    const images = this.files('Images');
    const audio = this.files('Audio');
    const docs = this.files('Documents');
    const allFiles = this.files().filter((f) => f.name !== 'README.md');
    const totalBytes = allFiles.reduce((a, f) => a + (f.stat.size || 0), 0);
    const mb = totalBytes / 1048576;
    const sizeText = mb >= 1024 ? (mb / 1024).toFixed(1) : mb >= 10 ? Math.round(mb) : mb.toFixed(1);

    const band = this.slabBand(body);
    this.slab(band, images.length, null, 'images');
    this.slab(band, audio.length, null, 'audio files');
    this.slab(band, docs.length, null, 'documents');
    this.slab(band, sizeText, mb >= 1024 ? 'GB' : 'MB', 'on the shelves');

    const latest = this.sect(body, 'LATEST ARRIVALS');
    this.fileRows(latest, this.recent(allFiles, 8), {
      empty: 'attachments land here automatically',
      kicker: (f) => {
        const rel = f.path.slice(this.room.length + 1);
        const folder = rel.includes('/') ? rel.slice(0, rel.indexOf('/')).toUpperCase() : 'ASSETS';
        const kb = (f.stat.size || 0) / 1024;
        const size = kb >= 1024 ? (kb / 1024).toFixed(1) + ' MB' : Math.max(1, Math.round(kb)) + ' KB';
        return folder + ' · ' + size + ' · ' + this.ageText(f.stat.mtime);
      },
      title: (f) => f.name,
    });

    const largest = this.sect(body, 'HEAVIEST FILES');
    const big = [...allFiles].sort((a, b) => (b.stat.size || 0) - (a.stat.size || 0)).slice(0, 5);
    this.fileRows(largest, big, {
      empty: 'nothing heavy yet',
      kicker: (f) => {
        const kb = (f.stat.size || 0) / 1024;
        return kb >= 1024 ? (kb / 1024).toFixed(1) + ' MB' : Math.max(1, Math.round(kb)) + ' KB';
      },
      title: (f) => f.name,
    });
  }

  /* ------------------------------------------ 05 databases · 06 planner -- */

  /* A plain list for the folders other tools fill: the Databases (bases and
   * row-shaped data, no notes) and the Planner (tasks synced by ICOR for
   * Life - Planner). Counts and the latest changes, nothing to judge. */
  renderPlain(body, opts) {
    const o = opts || {};
    const all = o.what === 'notes' ? this.notes() : this.files().filter((f) => f.name !== 'README.md');
    const week = all.filter((f) => this.daysAgo(f.stat.mtime) < 7);
    const band = this.slabBand(body);
    this.slab(band, all.length, null, o.what === 'notes' ? 'notes' : 'files');
    this.slab(band, week.length, null, 'changed this week');
    const latest = this.sect(body, 'LATEST CHANGES');
    this.fileRows(latest, this.recent(all, 8), { empty: o.empty, title: o.what === 'notes' ? null : (f) => f.name });
  }

  /* ----------------------------------------------------- 03 outer world -- */

  /* One note per thing someone else made (`type: source`), from the Web
   * Clipper, Readwise or by hand. The fields are the vault schema's:
   * source_type, author, consumed, captured, and the links that give a
   * source its place (projects, key_elements, topics). */
  renderOuter(body) {
    const notes = this.notes();
    const sources = notes.filter((f) => this.fm(f).type === 'source');
    const unread = sources.filter((f) => outerUnread(this.fm(f)));
    const unlinked = sources.filter((f) => !outerLinked(this.fm(f)));
    const now = new Date();
    const thisMonth = sources.filter((f) => {
      const c = this.fm(f).captured;
      const d = c ? new Date(String(c)) : new Date(f.stat.ctime || f.stat.mtime);
      return !isNaN(d) && d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth();
    });
    const kicker = (f) => {
      const m = this.fm(f);
      const parts = [String(m.source_type || 'source').toUpperCase()];
      if (m.author) parts.push(String(m.author).replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g, '$1').toUpperCase());
      parts.push(this.ageText(f.stat.mtime));
      return parts.join(' · ');
    };

    const band = this.slabBand(body);
    this.slab(band, sources.length, null, 'sources');
    this.slab(band, unread.length, null, 'in the reading queue', unread.length > 0);
    this.slab(band, thisMonth.length, null, 'captured this month');
    this.slab(band, sources.length - unlinked.length, '/ ' + sources.length, 'linked to what they serve');

    const qsec = this.sect(body, 'THE READING QUEUE');
    this.fileRows(qsec, this.recent(unread, 8), { empty: 'nothing waiting to be read', kicker });

    const usec = this.sect(body, 'NOT CONNECTED YET', unlinked.length
      ? 'A source earns its place by linking to a project, a Key Element or a topic.'
      : null);
    this.fileRows(usec, this.recent(unlinked, 5), { empty: 'every source links to what it serves', kicker });

    const latest = this.sect(body, 'LATEST ARRIVALS');
    this.fileRows(latest, this.recent(sources.length ? sources : notes, 6), {
      empty: 'clips from the Web Clipper and highlights from Readwise land here',
      kicker,
    });
  }
}

export { RoomDashboardView };
