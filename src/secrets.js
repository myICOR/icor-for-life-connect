/* ------------------------------------------------------------------------- *
 * Where the keys live (0.15.0)
 *
 * The two OAuth tokens used to sit in plain text in this plugin's data.json.
 * They now live in ONE of two backends, chosen by the `secretsBackend`
 * setting, and data.json keeps only what is not secret (scope, expiry):
 *
 *   'secret-storage'  Obsidian's keychain (Settings, General, Keychain): the
 *                     `app.secretStorage` API of Obsidian 1.11.4 and newer,
 *                     three synchronous methods (setSecret, getSecret,
 *                     listSecrets), ids lowercase alphanumeric with dashes.
 *                     Per device and outside the vault: a key entered on the
 *                     Mac is not on the iPad, and Obsidian Sync does not
 *                     carry it. The store is shared by every plugin, which
 *                     is why every id carries this plugin's prefix.
 *   'env-file'        KEY=value lines in a file inside the vault, default
 *                     `.icor-for-life/.env` (0.17.0): the vault's own
 *                     system folder, one file shared with ICOR for Life -
 *                     Planner and ICOR Agents. Obsidian does not index a
 *                     folder whose name starts with a dot, so the file is
 *                     read and written through the vault adapter only,
 *                     never the Vault API. Rides with the vault, so a sync
 *                     that carries hidden files takes it along (iCloud
 *                     Drive, git and Dropbox do; Obsidian Sync skips files
 *                     whose name starts with a dot, and the default name
 *                     does). The plugin adds the path to .gitignore the
 *                     way it always did for data.json. The path is
 *                     vault-relative and checked: no absolute path, no
 *                     `..`, so it cannot leave the vault.
 *
 *                     Before 0.17.0 the default was
 *                     `06 AI Team/AI Team Knowledge/.env`, in a 2.x folder
 *                     the vault no longer has (3.0's `06 Planner` shares
 *                     the number only; the path is matched in full). The old default in data.json
 *                     reads as the new one; while the new file is missing
 *                     and the old one is there, the old one is the file
 *                     read and written (EnvFileBackend's fallback), the
 *                     member is offered a one-time copy to the new place,
 *                     and the old file is never deleted without a click.
 *
 * The default is the keychain when the API exists, else the env file, and
 * the choice is written to data.json the first time this build loads, so a
 * later Obsidian update never flips the backend under a live connection.
 * At runtime the plugin reads the SELECTED backend only: a silent fallback
 * to the other one would hide a misconfiguration behind a working login.
 * The plaintext tokens of an older data.json are moved into the selected
 * backend once, on load, and the fields blanked; nothing ever moves back
 * into data.json. Switching the dropdown moves nothing by itself; the
 * settings tab shows where each key is and offers a "Move to ..." button.
 *
 * `parseEnvFile` and `upsertEnvLine` are pure (gated by test/secrets.test.mjs):
 * the writer rewrites exactly one line, or appends one, and leaves every
 * other byte of the file as it was, comments included. A key that appears
 * twice is read from and written to its FIRST line, so reader and writer
 * agree. Values are taken literally: no quotes are stripped, nothing is
 * interpolated. Blanking a key writes `KEY=` rather than deleting the line;
 * blanking a key the file does not have changes nothing. A value with a
 * line break is refused (thrown), because a second line would be parsed as
 * a second key by this plugin and by every shell that sources the file.
 * ------------------------------------------------------------------------- */

const SECRET_ID_PREFIX = 'icor-for-life-connect-';
const SECRET_FIELDS = {
  access_token: { id: SECRET_ID_PREFIX + 'access-token', env: 'MYICOR_ACCESS_TOKEN', label: 'Access token' },
  refresh_token: { id: SECRET_ID_PREFIX + 'refresh-token', env: 'MYICOR_REFRESH_TOKEN', label: 'Refresh token' },
};
const SECRET_FIELD_NAMES = Object.keys(SECRET_FIELDS);
const SECRETS_BACKENDS = ['secret-storage', 'env-file'];
const DEFAULT_ENV_FILE_PATH = '.icor-for-life/.env';
/* A 2.x vault's legacy folder, kept only so such a vault stays connected. A full
   path, never matched by its 06 (3.0's `06 Planner` shares the number). */
const LEGACY_ENV_FILE_PATH = '06 AI Team/AI Team Knowledge/.env';
const BACKEND_LABELS = {
  'secret-storage': "Obsidian's keychain",
  'env-file': 'the env file',
};

/* Feature detection: the two methods this layer calls, and nothing else. */
function secretStorageUsable(storage) {
  return !!(storage && typeof storage.getSecret === 'function' && typeof storage.setSecret === 'function');
}

function defaultSecretsBackend(app) {
  return secretStorageUsable(app && app.secretStorage) ? 'secret-storage' : 'env-file';
}

/* The backend that is in use: the choice when it is valid and usable here.
   'secret-storage' on an Obsidian without the API resolves to 'env-file',
   the only choice there. */
function effectiveSecretsBackend(choice, app) {
  if (choice === 'secret-storage' && secretStorageUsable(app && app.secretStorage)) return 'secret-storage';
  return 'env-file';
}

/* The env file path as the member typed it, checked and tidied: slashes
   one way, no empty or `.` segments, and refused when it is absolute, home
   relative or climbs out of the vault with `..`. Same shape as Planner's
   normalizeEnvFilePath; the error sentences carry no value. */
function normalizeEnvFilePath(v) {
  const raw = String(v == null ? '' : v).trim().replace(/\\/g, '/');
  if (!raw) return { ok: false, path: '', error: 'Enter a path inside the vault, for example ' + DEFAULT_ENV_FILE_PATH + '.' };
  if (/^([a-zA-Z]:)?\//.test(raw) || raw.startsWith('~')) return { ok: false, path: '', error: 'The path is relative to the vault root, not an absolute path.' };
  const parts = raw.split('/').filter((p) => p !== '' && p !== '.');
  if (parts.some((p) => p === '..')) return { ok: false, path: '', error: 'The path must stay inside the vault (no "..").' };
  if (!parts.length) return { ok: false, path: '', error: 'Enter a file name, not a folder.' };
  return { ok: true, path: parts.join('/'), error: '' };
}

/* The path data.json names, adopted: checked, and the old default read as
   the new one, because nobody chose it; every earlier build wrote it. */
function adoptEnvFilePath(v) {
  const p = normalizeEnvFilePath(v).path;
  return !p || p === LEGACY_ENV_FILE_PATH ? DEFAULT_ENV_FILE_PATH : p;
}

/* The older file the default path falls back to; '' for a chosen path. */
function legacyEnvFileFor(path) {
  return path === DEFAULT_ENV_FILE_PATH ? LEGACY_ENV_FILE_PATH : '';
}

function envLineEnding(text) {
  return text.indexOf('\r\n') >= 0 ? '\r\n' : '\n';
}

/* One line of an env file: { key, value } or null for a blank line, a
   comment, a line without `=`, or a key outside the shell alphabet. */
function parseEnvLine(line) {
  const raw = line.endsWith('\r') ? line.slice(0, -1) : line;
  if (!raw.trim() || raw.trimStart().startsWith('#')) return null;
  const eq = raw.indexOf('=');
  if (eq < 0) return null;
  const key = raw.slice(0, eq).trim();
  if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(key)) return null;
  return { key, value: raw.slice(eq + 1).trim() };
}

/** KEY=value lines to a plain object. The first occurrence of a key wins. */
function parseEnvFile(text) {
  const out = Object.create(null);
  for (const line of String(text || '').split('\n')) {
    const kv = parseEnvLine(line);
    if (kv && !(kv.key in out)) out[kv.key] = kv.value;
  }
  return out;
}

/** The text with KEY set to value: the first KEY= line rewritten in place,
 *  or one line appended (after a line ending when the file has none at its
 *  end). Every other byte stays. Applying it twice gives the same text. */
function upsertEnvLine(text, key, value) {
  const src = String(text || '');
  const v = String(value == null ? '' : value);
  if (/[\r\n]/.test(v)) throw new Error('an env value cannot contain a line break');
  const lines = src.split('\n');
  for (let i = 0; i < lines.length; i++) {
    const kv = parseEnvLine(lines[i]);
    if (!kv || kv.key !== key) continue;
    const cr = lines[i].endsWith('\r') ? '\r' : '';
    lines[i] = key + '=' + v + cr;
    return lines.join('\n');
  }
  /* Blanking a key the file never had would only add an empty line. */
  if (!v) return src;
  const eol = envLineEnding(src);
  if (src === '') return key + '=' + v + eol;
  return src + (src.endsWith('\n') ? '' : eol) + key + '=' + v + eol;
}

/* An older data.json's `tokens` split into what stays (scope, expiry) and
   what moves out (the two tokens). null when there is nothing to move. */
function splitPlaintextTokens(tokens) {
  if (!tokens || typeof tokens !== 'object') return null;
  const secrets = {};
  let any = false;
  for (const f of SECRET_FIELD_NAMES) {
    const v = typeof tokens[f] === 'string' ? tokens[f].trim() : '';
    if (!v) continue;
    secrets[f] = v;
    any = true;
  }
  if (!any) return null;
  const meta = {};
  for (const k of Object.keys(tokens)) if (!SECRET_FIELDS[k]) meta[k] = tokens[k];
  return { meta, secrets };
}

/* What data.json may receive: the data with the secret fields stripped out
   of `tokens`. saveSettings writes through here and nothing else, so a
   token cannot reach the file even if a caller left one in `data.tokens`. */
function persistableData(data) {
  const out = Object.assign({}, data || {});
  if (out.tokens && typeof out.tokens === 'object') {
    const meta = {};
    for (const k of Object.keys(out.tokens)) if (!SECRET_FIELDS[k]) meta[k] = out.tokens[k];
    out.tokens = meta;
  }
  return out;
}

/* Both backends read the two token fields as one object ('' for a field
   that is not set) and write any subset of them ('' blanks). Neither logs. */
class KeychainBackend {
  constructor(storage) {
    if (!secretStorageUsable(storage)) throw new Error("Obsidian's keychain needs Obsidian 1.11.4 or newer");
    this.storage = storage;
  }
  get name() { return 'secret-storage'; }
  async read() {
    const out = {};
    for (const f of SECRET_FIELD_NAMES) {
      let v = null;
      try { v = this.storage.getSecret(SECRET_FIELDS[f].id); } catch (e) { v = null; }
      out[f] = typeof v === 'string' ? v.trim() : '';
    }
    return out;
  }
  /* setSecret throws on a bad id and never carries a value in the message.
     A blank clears: through deleteSecret, which is undocumented in
     obsidian.d.ts and feature-detected (it exists in the 1.13.7 bundle, not
     in the API typings), else by writing '' to an entry that exists; an id
     the store does not hold is left unwritten, so a disconnect never
     creates empty entries. */
  async write(values) {
    for (const f of SECRET_FIELD_NAMES) {
      if (!(f in values)) continue;
      const id = SECRET_FIELDS[f].id;
      const v = String(values[f] == null ? '' : values[f]).trim();
      if (v) { this.storage.setSecret(id, v); continue; }
      if (typeof this.storage.deleteSecret === 'function') { this.storage.deleteSecret(id); continue; }
      let cur = null;
      try { cur = this.storage.getSecret(id); } catch (e) { cur = null; }
      if (typeof cur === 'string' && cur !== '') this.storage.setSecret(id, '');
    }
  }
}

/* The env file. `fallback` (0.17.0) is the old default's file: while the
   file at `path` is missing and the fallback is there, the fallback is the
   one read AND written, so a vault set up before the move keeps working and
   no half-empty new file appears beside the full old one. Which file is in
   use is asked again on every read and write, so a copy made meanwhile (by
   this plugin or ICOR Planner) is followed at once. */
class EnvFileBackend {
  constructor(adapter, path, fallback) {
    this.adapter = adapter;
    this.path = path;
    this.fallback = fallback === undefined ? legacyEnvFileFor(path) : (fallback || '');
    if (this.fallback === this.path) this.fallback = '';
  }
  get name() { return 'env-file'; }
  /* { active, onLegacy, legacyExists }: the file in use and whether it is
     the old one. Never reads a byte of either file. */
  async locate() {
    if (!this.path) return { active: '', onLegacy: false, legacyExists: false };
    const legacyExists = !!this.fallback && !!(await this.adapter.exists(this.fallback));
    const onLegacy = legacyExists && !(await this.adapter.exists(this.path));
    return { active: onLegacy ? this.fallback : this.path, onLegacy, legacyExists };
  }
  /* The folder a new file goes in, made when missing (the adapter's mkdir
     makes every level). */
  async ensureParent(p) {
    const dir = p.indexOf('/') >= 0 ? p.slice(0, p.lastIndexOf('/')) : '';
    if (!dir || typeof this.adapter.mkdir !== 'function') return;
    if (await this.adapter.exists(dir)) return;
    await this.adapter.mkdir(dir);
  }
  async readText() {
    if (!this.path) return null;
    const { active } = await this.locate();
    if (!(await this.adapter.exists(active))) return null;
    return await this.adapter.read(active);
  }
  async read() {
    const env = parseEnvFile((await this.readText()) || '');
    const out = {};
    for (const f of SECRET_FIELD_NAMES) out[f] = env[SECRET_FIELDS[f].env] || '';
    return out;
  }
  async write(values) {
    if (!this.path) throw new Error('no env file path is set');
    const { active } = await this.locate();
    const current = await this.readText();
    let text = current || '';
    let any = false;
    for (const f of SECRET_FIELD_NAMES) {
      if (!(f in values)) continue;
      const v = String(values[f] == null ? '' : values[f]).trim();
      if (v) any = true;
      text = upsertEnvLine(text, SECRET_FIELDS[f].env, v);
    }
    /* Blanking keys in a file that does not exist creates nothing. */
    if (current == null && !any) return;
    if (current == null) await this.ensureParent(active);
    if (text !== current) await this.adapter.write(active, text);
  }
  /* The one-time copy to the new place: the old bytes unchanged, read back
     before they are trusted. The old file stays. 'moved', 'already' (the
     new file exists), 'none' (no old file); throws on a failed copy, with a
     message that carries no value. */
  async adoptLegacy() {
    if (!this.path || !this.fallback) return 'none';
    if (await this.adapter.exists(this.path)) return 'already';
    if (!(await this.adapter.exists(this.fallback))) return 'none';
    const text = await this.adapter.read(this.fallback);
    await this.ensureParent(this.path);
    await this.adapter.write(this.path, text);
    if ((await this.adapter.read(this.path)) !== text) throw new Error('the copy did not read back the same');
    return 'moved';
  }
  /* The old copy to the trash (the system trash, else the vault's .trash),
     only once the new file is there to read. True when it went. */
  async trashLegacy() {
    if (!this.path || !this.fallback) return false;
    if (!(await this.adapter.exists(this.path)) || !(await this.adapter.exists(this.fallback))) return false;
    if (typeof this.adapter.trashSystem === 'function' && (await this.adapter.trashSystem(this.fallback))) return true;
    if (typeof this.adapter.trashLocal === 'function') { await this.adapter.trashLocal(this.fallback); return true; }
    return false;
  }
}

/* The settings tab's one line per key: where a value exists, and which of
   those places is the one in use. Never the value. */
function secretStatusText(where, backend) {
  const places = [];
  if (where['secret-storage']) places.push("Obsidian's keychain");
  if (where['env-file']) places.push('the env file');
  if (where['data-json']) places.push('data.json in plain text (it will move on the next load)');
  const inUse = where[backend] ? '' : ' Not set in ' + BACKEND_LABELS[backend] + ', which is the backend in use.';
  if (!places.length) return 'Not set.';
  return 'Stored in ' + places.join(' and ') + '.' + inUse;
}

export {
  SECRET_ID_PREFIX, SECRET_FIELDS, SECRET_FIELD_NAMES, SECRETS_BACKENDS, DEFAULT_ENV_FILE_PATH,
  LEGACY_ENV_FILE_PATH, BACKEND_LABELS, secretStorageUsable, defaultSecretsBackend, effectiveSecretsBackend,
  normalizeEnvFilePath, adoptEnvFilePath, legacyEnvFileFor, parseEnvFile, upsertEnvLine, splitPlaintextTokens,
  persistableData, KeychainBackend, EnvFileBackend, secretStatusText,
};
