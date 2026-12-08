/* THE drawn marker stroke, the one hand-drawn mark a view is allowed: inline
 * SVG so currentColor keeps it tokenized. Exactly one per view. */
function strokeEl(parent, cls) {
  const el = parent.createDiv({ cls });
  const svg = el.createSvg('svg', { attr: { viewBox: '0 0 170 9', 'aria-hidden': 'true' } });
  svg.createSvg('path', { attr: { d: 'M2 6.5 C 40 2.5, 92 2, 128 4.5 C 146 5.8, 160 5.2, 168 4' } });
  return el;
}

/* "09 AUG 2026" — the Shelf's kicker date voice. */
/* A source still in the reading queue: `consumed` is false (a checkbox, or
   the word when a sync wrote it as text). Missing counts as read, so a note
   without the field never nags. */
function outerUnread(fm) {
  const c = fm && fm.consumed;
  return c === false || String(c).trim().toLowerCase() === 'false';
}

/* A source that links to something it serves. */
function outerLinked(fm) {
  const m = fm || {};
  return ['projects', 'key_elements', 'topics'].some((k) => {
    const v = m[k];
    return Array.isArray(v) ? v.some((x) => String(x || '').trim()) : !!String(v || '').trim();
  });
}

function kickerDate(v) {
  try {
    return new Date(v).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase();
  } catch (e) {
    return '';
  }
}

export { strokeEl, outerUnread, outerLinked, kickerDate };
