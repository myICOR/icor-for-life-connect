/* The vault's folders and their dashboards, grouped by ICOR stage.
 * The view type keeps its old id: workspace.json stores it, and renaming it
 * would close every open folder dashboard on update. */
const ROOM_VIEW_TYPE = 'micor-room-dash';

/* THE ICOR STAGES (0.18.0, ICOR for Life 3.0). The folders are grouped by
 * stage: Input, Control, Output. Refine has no folder: the AI and the
 * plugins (ICOR Agents, Connect, Focus) refine from outside, the way any tool
 * works on the folder through MCP or an API, and the weekly review does the
 * rest. The colours are INKLINE's ICOR stage colours; they live in
 * styles.css (`.micor-stage-<key>`), so they are not repeated here. */
const STAGES = [
  { key: 'input', label: 'Input' },
  { key: 'control', label: 'Control' },
  { key: 'output', label: 'Output' },
  { key: 'refine', label: 'Refine', about: 'No folder in this vault. Since the Workbench layout, 09 AI holds what your AI did, what it learned and your weekly reviews.' },
];

/* A FOLDER IS ITS FULL NAME. NEVER ITS NUMBER.
 *
 * Up to 0.17.0 a folder was bound by its number prefix, so a renamed folder
 * kept its dashboard. ICOR for Life 3.0 renumbered the folders (04 Inner
 * World is now 02 Inner World, and 04 is Assets), and a 2.x vault still has
 * `06 AI Team` where 3.0 has `06 Planner`: a number now names a different
 * folder depending on the vault's age, so binding by number would put the
 * Inner World's dashboard on the Planner. Each folder is matched by its full
 * name instead: the 3.0 name first, then the names an older vault used
 * (`legacy`). `path` is the 3.0 default until `resolveFolders()` binds it to
 * the folder the vault really has.
 *
 * `optional` folders are not announced when missing: a vault made before
 * 3.0 has no Outer World, and a vault from before the Workbench layout
 * (2026-11-28) keeps Journal, Notes and Contacts inside its Inner World and
 * has no Workbench or AI folder. In such a vault the My Life entry binds the
 * Inner World and its dashboard reads the folders inside it. No entry names
 * the 2.x team folder or the 2.x work-in-progress folder, so neither can ever get a dashboard. */
const ROLES = [
  { key: 'daily', older: [], title: 'The Daily Notes.', hand: 'raw thought, stamped later' },
  { key: 'inbox', older: ['01 INBOX'], title: 'The Inbox.', hand: 'it empties, always' },
  { key: 'inner', older: ['02 Inner World', '04 Inner World'], title: 'My Life.', hand: 'what you know and live' },
  { key: 'journal', older: [], title: 'The Journal.', hand: 'what happened, in your words', optional: true },
  { key: 'notes', older: [], title: 'The Notes.', hand: 'what you know', optional: true },
  { key: 'contacts', older: [], title: 'The Contacts.', hand: 'who you know', optional: true },
  { key: 'outer', older: ['03 Outer World', '06 Outer World'], title: 'The Sources.', hand: 'what others made', optional: true },
  { key: 'assets', older: ['04 Assets', '05 Assets'], title: 'The Shelves.', hand: 'files your notes lean on' },
  { key: 'databases', older: ['05 Databases', '07 Databases'], title: 'The Databases.', hand: 'tables, not notes', optional: true },
  { key: 'planner', older: ['06 Planner', '02 Planner'], title: 'The Planner.', hand: 'what gets done', optional: true },
  { key: 'workbench', older: [], title: 'The Workbench.', hand: 'where the work happens', optional: true },
  { key: 'ai', older: [], title: 'The AI.', hand: 'what it did, what it learned', optional: true },
];
/* Each role's folder and stage in the ICOR kit's built-in schema (ICOR for Life 3.0, the folder order of
 * 2026-12-02); its earlier names are the kit's (IcorKit.folderVariants: 01 Daily Notes was 00 Daily Notes…), then
 * the 2.x names above, which only Connect ever bound. */
const BUILTIN_SCHEMA = IcorKit.defaultSchema();
const BUILTIN_NAMES = schemaFolderPaths(BUILTIN_SCHEMA, '');
const FOLDERS = ROLES.map(({ older, ...role }) => {
  const path = BUILTIN_NAMES[role.key];
  return { ...role, path, legacy: [...IcorKit.folderVariants(path).slice(1), ...older], stage: IcorKit.stageIn(BUILTIN_SCHEMA, path) };
});
for (const f of FOLDERS) { f.defaultPath = f.path; f.builtinStage = f.stage; }
/* The built-in rooms, for a vault without a schema: each role's 3.0 name,
 * its older names, and its words. FOLDERS itself is rebuilt from the schema
 * (applySchemaFolders). */
const BUILTIN_FOLDERS = FOLDERS.map((f) => ({ ...f }));

/* EACH FOLDER AND TYPE IN ITS COLOUR, FROM THE SCHEMA (1.2.0, the colour
 * contract of 2026-12-02). _System/schema.json is the single source: its
 * `stages` say which folder is in which stage (03 Journal is Input now), its
 * `palette` gives each key its colour (input blue, control green, output
 * pink, refine orange, teams purple) and each type's `color` names a key:
 * goals and projects purple, habits pink, the journal blue. A folder shows its
 * stage's colour, except a type's own folder, which wears the type's colour.
 * The stages in FOLDERS and the colours in styles.css are only the fallback
 * for a vault without a readable schema. Pure, so the gate can test them. */
/** key -> hex: the schema's palette over its stages' own colours (the kit's). */
function paletteOf(schema) {
  return schema && typeof schema === 'object' ? IcorKit.paletteIn(schema) : {};
}

/** The stage the schema puts a folder in ("02 Journal/2026" -> input), or null (the kit's). */
function schemaStageOf(schema, path) {
  return schema && path ? IcorKit.stageIn(schema, path) : null;
}

/** A type's colour {key, hex, textVar}: the kit's (its own `color`, else a kind of a type its parent's, else the stage
 *  of the folder it lives in); null without a schema or when the schema gives it none. */
function typeColour(schema, type) {
  return schema && schema.types ? IcorKit.typeColorIn(schema, type) : null;
}

/** A folder's colour: a type's own folder wears the type's colour (03 My Life/Goals is purple), any other its stage's. */
function folderColour(schema, path) {
  const types = (schema && schema.types) || {};
  const own = Object.keys(types).find((t) => types[t] && IcorKit.folderIn(schema, t) === path);
  const c = own ? typeColour(schema, own) : null;
  if (c) return c;
  const st = schemaStageOf(schema, path);
  const pal = paletteOf(schema);
  return st && pal[st] ? { key: st, hex: pal[st] } : null;
}

/** The CSS for a colour: the colour itself, and its text shade for light mode (the theme's --ik-place-<key>). */
function colourVars(prefix, c) {
  if (!c) return {};
  return { [prefix]: c.hex, [prefix + '-text']: c.key ? 'var(--ik-place-' + c.key + ', ' + c.hex + ')' : c.hex };
}
function setVars(el, vars) {
  for (const [k, v] of Object.entries(vars)) el.style.setProperty(k, v);
}

/** Each folder's stage from the schema (the journal is Input now); the built-in stage when the schema has none. */
function applySchemaStages(schema) {
  for (const f of FOLDERS) f.stage = schemaStageOf(schema, nameOf(f)) || f.builtinStage;
}

/* THE FOLDERS COME FROM THE VAULT (1.2.0). The folder order of 2026-12-02
 * renamed the first four folders (the Inbox first, then the daily notes,
 * the journal and My Life), so the names in FOLDERS are only the fallback of
 * a vault without a schema. Each entry's name is read from the schema: the
 * folder its type lives in (types[t].folder), the daily notes where
 * Obsidian's Daily notes setting says, the Inbox, Files, Databases, Planner
 * and Workbench by the schema's folders of that name. Pure. */
function schemaFolderPaths(schema, daily) {
  const folderOf = (t) => (schema && schema.types ? IcorKit.folderIn(schema, t) || '' : '');
  const ownTop = (t) => { const f = folderOf(t); return f && !f.includes('/') ? f : ''; };          // a top folder of its own
  const parentTop = (t) => { const f = folderOf(t).split('/'); return f.length === 2 ? f[0] : ''; }; // a folder in a top folder
  const named = (re) => Object.keys((schema && schema.folders) || {}).find((n) => re.test(n)) || '';
  const d = String(daily || '').trim().replace(/\/+$/, '');
  const out = {
    daily: (d && d.split('/')[0]) || ownTop('scratchpad'),
    inbox: named(/\binbox\b/i),
    inner: parentTop('goal') || parentTop('key-element'),
    journal: ownTop('journal'),
    notes: ownTop('note'),
    contacts: parentTop('person'),
    outer: ownTop('source'),
    assets: named(/\b(files|assets)\b/i),
    databases: named(/\bdatabases\b/i),
    planner: named(/\bplanner\b/i),
    workbench: named(/\bworkbench\b/i),
    ai: parentTop('log') || named(/\bAI\b/),
  };
  for (const k of Object.keys(out)) if (!out[k]) delete out[k];
  return out;
}

/** The name a folder entry has in this vault's schema, else its built-in (3.0) name. */
function nameOf(folder) {
  return folder.schemaPath || folder.defaultPath || folder.path;
}

/** A room's title from its folder's name: "12 Archive" -> "The Archive.". */
function plainTitle(folder) {
  return 'The ' + String(folder).replace(/^\d+\s+/, '') + '.';
}

/** THE ROOMS ARE THE SCHEMA'S FOLDERS (1.2.0, the independence audit). One room per top folder the schema's
 *  `stages` list, in its stage and in the schema's order; a folder whose role Connect knows (the daily notes, the
 *  Inbox, My Life…, from schemaFolderPaths) gets that role's page and words, any other folder a plain page. Without
 *  a schema (or one without stages) the built-in rooms stand in, each by its 3.0 name and its older ones. */
function applySchemaFolders(schema, daily) {
  const names = schemaFolderPaths(schema, daily);
  const listed = [];
  for (const [stage, st] of Object.entries((schema && schema.stages) || {})) {
    for (const f of (st && st.folders) || []) if (typeof f === 'string' && f && !f.includes('/') && !listed.some(([x]) => x === f)) listed.push([f, stage]);
  }
  FOLDERS.length = 0;
  if (!listed.length) {
    for (const b of BUILTIN_FOLDERS) FOLDERS.push({ ...b, schemaPath: names[b.key] || null });
    return;
  }
  const roleOf = {};
  for (const [role, f] of Object.entries(names)) if (!roleOf[f]) roleOf[f] = role;
  for (const [f, stage] of listed) {
    const base = BUILTIN_FOLDERS.find((b) => b.key === roleOf[f]);
    FOLDERS.push(base
      ? { ...base, path: f, schemaPath: f, stage, builtinStage: stage }
      : { key: 'folder:' + f, stage, builtinStage: stage, path: f, defaultPath: f, schemaPath: f, legacy: [], title: plainTitle(f), hand: 'a folder of yours', optional: true });
  }
}

/** The stage a folder belongs to. */
function stageOf(folder) {
  return STAGES.find((s) => s.key === (folder && folder.stage)) || null;
}

/** The kicker over a folder dashboard: its stage and the folder's own name. */
function folderKicker(folder) {
  const stage = stageOf(folder);
  return ((stage ? stage.label + ' · ' : '') + folder.path).toUpperCase();
}

/** The vault's top-level folder for this entry, by full name: the schema's name, then the 3.0 name, then the older ones.
 *  Null when it has none. */
function findFolder(vault, folder) {
  const root = vault && vault.getRoot ? vault.getRoot() : null;
  const names = new Set(((root && root.children) || []).filter((c) => c.children !== undefined).map((c) => c.name));
  for (const name of [...(folder.schemaPath ? [folder.schemaPath] : []), folder.defaultPath || folder.path, ...(folder.legacy || [])]) {
    if (names.has(name)) return name;
  }
  return null;
}

/** The folder a stored path names: by its bound path, its 3.0 name or an older name, always the full first segment. */
function folderFor(path) {
  if (!path) return null;
  const head = String(path).split('/')[0];
  return FOLDERS.find((f) => f.path === head)
    || FOLDERS.find((f) => f.schemaPath === head || f.defaultPath === head || (f.legacy || []).includes(head))
    || null;
}

export {
  ROOM_VIEW_TYPE, STAGES, ROLES, FOLDERS, BUILTIN_FOLDERS, paletteOf, schemaStageOf, typeColour, folderColour,
  colourVars, setVars, applySchemaStages, schemaFolderPaths, nameOf, applySchemaFolders, folderKicker, findFolder,
  folderFor,
};
