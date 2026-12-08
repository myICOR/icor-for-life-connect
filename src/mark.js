/* The myICOR mark (1.4.4, 5 Dec: "use our assymetric infinite myICOR logo not this generic infinite symbol. same
 * for the connecter plugin"): the closed figure-eight with the small left loop and the large right loop, drawn from the
 * brand's one source (inkline-design brand/source/myicor-logo-orange-on-ink.svg, which INKLINE's #ik-logo and every
 * myICOR icon are made from), in place of the even ∞ drawn here before. Its centre line sits in a box that is exactly
 * the drawn mark (240 wide), re-smoothed from every third of its 96 anchors to 32 curves: it differs from the full
 * drawing by 0.05 percent of its width at most, no pixel at 16, 20, 24 or 48 px. The same drawing as ICOR Interface's
 * navigation head. The line weight is an optical size, as the brand's icons: 20 (lucide's 2 in 24) where the mark is
 * small, the source's own 5.6 percent of the width where it is large. */
const MARK_VIEWBOX = '0 0 240 155.5';
const MARK_PATH = 'M10 75.4C9.9 82.5 10.7 90.8 12.1 97.3C13.6 103.8 16 110.1 18.8 114.4C21.5 118.8 25.1 121.8 28.6 123.5C32.2 125.1 36.2 125.2 40.2 124.3C44.3 123.5 48.4 121.4 52.8 118.5C57.2 115.6 61.7 111.8 66.8 107.1C71.9 102.3 77.3 96.6 83.5 90.2C89.7 83.7 96.6 76.1 103.9 68.6C111.2 61.2 119.4 52.7 127.4 45.5C135.5 38.3 144.1 30.8 152.1 25.4C160.1 20 168.2 15.4 175.3 12.9C182.5 10.4 189.2 9.5 195.1 10.3C200.9 11.1 206.1 13.8 210.5 17.6C214.9 21.5 218.5 27 221.4 33.2C224.3 39.4 226.5 46.9 227.9 54.6C229.4 62.2 230.1 70.8 230 78.8C229.9 86.9 229.1 95.4 227.6 102.9C226.1 110.4 223.8 117.7 220.8 123.6C217.9 129.5 214.3 134.8 210 138.4C205.7 142 200.7 144.5 195 145.2C189.3 146 182.9 145.2 175.9 142.9C169 140.5 161.2 136.3 153.4 131.1C145.6 125.9 137.1 118.8 129.1 111.7C121.1 104.6 112.8 96.1 105.4 88.5C97.9 80.9 90.7 72.9 84.3 66.3C77.9 59.6 72.1 53.5 66.8 48.6C61.5 43.8 56.9 39.9 52.5 37C48 34.1 44 32.1 40.1 31.2C36.2 30.2 32.5 30.1 29.1 31.4C25.6 32.7 22.3 35.1 19.6 38.9C16.8 42.8 14.3 48.2 12.7 54.3C11.2 60.4 10.1 68.2 10 75.4Z';
const MARK_WEIGHT = { small: 20, medium: 18, large: 13.5 };
/* As markup only for the sign-in page the loopback server sends to the browser (callbackHtml). */
const MARK_SVG =
  '<svg viewBox="' + MARK_VIEWBOX + '" fill="none" xmlns="http://www.w3.org/2000/svg">' +
  '<path d="' + MARK_PATH + '" ' +
  'stroke="currentColor" stroke-width="' + MARK_WEIGHT.large + '" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>';

/* In the vault the mark is built with Obsidian's createSvg, never from an HTML
 * string: the community directory's review refuses an HTML string set on an
 * element unless it is a literal, and a drawing made of elements cannot carry
 * markup it was not meant to. */
function drawMark(parent, weight = MARK_WEIGHT.small) {
  const svg = parent.createSvg('svg', { attr: { viewBox: MARK_VIEWBOX, fill: 'none', 'aria-hidden': 'true', focusable: 'false' } });
  svg.createSvg('path', {
    attr: {
      d: MARK_PATH, stroke: 'currentColor', 'stroke-width': String(weight),
      'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none',
    },
  });
  return svg;
}

export { MARK_VIEWBOX, MARK_PATH, MARK_WEIGHT, MARK_SVG, drawMark };
