import { Platform } from 'obsidian';
import { MARK_SVG } from './mark.js';

/* ------------------------------------------------------------------------- *
 * PKCE helpers (Web Crypto: no Node module, the same on every device)
 * ------------------------------------------------------------------------- */

function b64url(bytes) {
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

/* The OAuth consent MUST open in the system browser, never in Obsidian's
 * in-app Web Viewer: Turnstile and the user's existing login session live in
 * the real browser. shell.openExternal bypasses the Web Viewer intercept. */
function openInSystemBrowser(url) {
  /* macOS first tier: the system `open` command via LaunchServices. Electron's
   * shell.openExternal is flaky here — it can foreground the browser without
   * handing over the URL. `open <url>` always delivers. Platform.isDesktop
   * first: the guard the directory's scanner knows for a Node module (1.7.4). */
  if (Platform.isDesktop && typeof process !== 'undefined' && process.platform === 'darwin') {
    try {
      require('child_process').execFile('/usr/bin/open', [url]);
      return true;
    } catch (e) { /* fall through to Electron shell */ }
  }
  try {
    const electron = require('electron');
    const shell = electron.shell || (electron.remote && electron.remote.shell);
    if (shell && shell.openExternal) {
      const r = shell.openExternal(url);
      if (r && r.catch) r.catch(() => { try { window.open(url); } catch (e) { /* fallback below */ } });
      return true;
    }
  } catch (e) { /* fall through to window.open */ }
  try {
    return !!window.open(url);
  } catch (e) {
    return false;
  }
}

async function makePkce() {
  const verifier = b64url(crypto.getRandomValues(new Uint8Array(48)));
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier));
  const challenge = b64url(new Uint8Array(digest));
  const state = b64url(crypto.getRandomValues(new Uint8Array(16)));
  return { verifier, challenge, state };
}

/* Text for an HTML page, escaped: the error detail comes from the redirect's query string. */
function escapeHtml(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

/* Minimal HTML shown in the browser tab after the OAuth redirect lands. */
function callbackHtml(ok, detail) {
  const title = ok ? 'Connected' : 'Not connected';
  const msg = ok
    ? 'Your vault is now connected to myICOR. You can close this tab and return to Obsidian.'
    : 'The connection was not completed' + (detail ? ' (' + escapeHtml(detail) + ')' : '') + '. You can close this tab and try again from Obsidian.';
  return '<!doctype html><html><head><meta charset="utf-8"><title>myICOR — ' + title + '</title>' +
    '<style>body{margin:0;display:flex;align-items:center;justify-content:center;min-height:100vh;' +
    'background:#0c0e12;color:#f6f3ec;font:16px/1.6 -apple-system,BlinkMacSystemFont,system-ui,sans-serif}' +
    '.card{max-width:26rem;padding:2.5rem;text-align:center}' +
    'svg{width:96px;color:' + (ok ? '#ff5a2d' : '#8e897d') + '}' +
    'h1{font-size:1.4rem;margin:.75rem 0 .5rem}p{color:#c9c4b8;margin:0}</style></head>' +
    '<body><div class="card">' + MARK_SVG + '<h1>' + title + '</h1><p>' + msg + '</p></div></body></html>';
}

export { b64url, openInSystemBrowser, makePkce, escapeHtml, callbackHtml };
