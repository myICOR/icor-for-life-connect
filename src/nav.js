import { agoText } from './settings-tab.js';

/* The status dot on the myICOR row under the file list (INKLINER, 2 Dec 2026). The row sits in every view, so it
 * stays neutral: a hollow grey ring signed out, a filled grey dot signed in. Only a real problem earns the marker:
 * a sign-in myICOR refused (the refresh token expired or was revoked), which the member has to act on. Signing out
 * by hand is not a problem and shows the plain signed-out ring. */
function explorerDotState(connected, signInExpired) {
  if (connected) return 'connected';
  return signInExpired ? 'expired' : 'off';
}

/* The myICOR row in ICOR Interface's App navigation (1.5.0, ICOR-67, the nav contract of ICOR kit 1.5.0). Signed in:
 * "Synced 2 min ago" (or "Signed in" before a first sync) with a filled grey dot, and the dashboard's pages to unfold;
 * signed out: "Connect" with a hollow ring; a sign-in myICOR refused: "Sign in again" with the marker dot (the one real
 * problem, as explorerDotState rules); signing in or syncing: "Syncing…". Pure: `open(page)` opens the dashboard. */
function navItemFor(o) {
  const open = (page) => () => o.open(page);
  if (o.checking || o.syncing) return { meta: 'Syncing…', dot: o.state === 'connected' ? 'filled' : 'ring', open: open() };
  if (o.state === 'connected') {
    const ago = agoText(o.lastSyncAt);
    return {
      meta: ago ? 'Synced ' + ago : 'Signed in', metaLabel: ago ? 'myICOR, synced ' + ago : 'myICOR, signed in', dot: 'filled',
      children: PAGES.map((p) => ({ id: p.key, label: p.key === 'home' ? 'myICOR Home' : p.key === 'search' ? 'Search lessons' : p.label, icon: p.icon, open: open(p.key) })),
      open: open(),
    };
  }
  if (o.state === 'expired') return { meta: 'Sign in again', metaLabel: 'myICOR: the sign-in expired, sign in again', dot: 'marker', open: open() };
  return { meta: 'Connect', metaLabel: 'myICOR: not connected', dot: 'ring', open: open() };
}

/* The dashboard's pages (0.17.0, the new Home). Home is app.myicor.com's Home as far as the myICOR MCP can serve it;
 * the other three are the plugin's own lists. `overview`, the old Your Loop page, opens Home. */
const PAGES = [
  { key: 'home', icon: 'home', label: 'Home' },
  { key: 'search', icon: 'search', label: 'Search', eyebrow: 'Search', title: 'Lessons, resources and answers' },
  { key: 'latest', icon: 'library', label: 'Library', eyebrow: 'Library', title: 'New in the library' },
  { key: 'announcements', icon: 'megaphone', label: 'Announcements', eyebrow: 'Announcements', title: 'From the team' },
];
const PAGE_ALIASES = { overview: 'home' };
const pageFor = (key) => PAGES.find((p) => p.key === (PAGE_ALIASES[key] || key)) || PAGES[0];

export { explorerDotState, navItemFor, PAGES, PAGE_ALIASES, pageFor };
