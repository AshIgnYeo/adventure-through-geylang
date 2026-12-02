// The lorongs the menu can jump to: every lorong that can be walked, with a starting point at its Geylang Road end.
// A lorong can be walked when a corridor is named for it or it runs inside the study rectangle; lanes that are only
// mouths onto a walked road are left out. Each start stands in the lane a few metres in from the end of its mapped ways
// nearest Geylang Road, facing up the lane. `canStand` decides which of a few distances along the lane is clear.
// A lane that never reaches Geylang Road in the map starts at its end nearest it.
import { project, nearestOnSegment } from './geo.mjs';

const same = (a, b) => a[0] === b[0] && a[1] === b[1];
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const label = name => name.replace(/ Geylang$/, '');
// Lorong 4 before Lorong 21 before Lorong 21A; lanes without a number (Lorong Bachok) last.
const order = name => { const m = name.match(/^Lorong (\d+)([A-Z]?)/); return m ? +m[1] * 10 + (m[2] ? m[2].charCodeAt(0) - 64 : 0) : 1e6; };

export function walkableLorongs(data) {
  const [x0, y0, x1, y1] = data.bounds, names = new Set();
  for (const r of data.roads) {
    if (!/^Lorong /.test(r.name ?? '')) continue;
    const named = data.corridors.some(c => c.name === r.name || c.name.startsWith(`${r.name},`));
    const inside = r.coordinates.some(([x, y]) => x > x0 && x < x1 && y > y0 && y < y1);
    if (named || inside) names.add(r.name);
  }
  return [...names].sort((a, b) => order(a) - order(b) || a.localeCompare(b));
}

/** The point `s` metres along the lane from `start`, following its ways from one shared node to the next. */
function along(ways, start, s) {
  let at = start, left = s, used = new Set();
  for (;;) {
    const i = ways.findIndex((w, k) => !used.has(k) && (same(w[0], at) || same(w[w.length - 1], at)));
    if (i < 0) return null;
    used.add(i);
    const w = same(ways[i][0], at) ? ways[i] : [...ways[i]].reverse();
    for (let k = 1; k < w.length; k++) {
      const len = dist(w[k - 1], w[k]);
      if (left <= len) { const t = left / len; return [w[k - 1][0] + (w[k][0] - w[k - 1][0]) * t, w[k - 1][1] + (w[k][1] - w[k - 1][1]) * t]; }
      left -= len;
    }
    at = w[w.length - 1];
  }
}

export function lorongPicks(data, canStand) {
  const proj = c => project(c, data.origin);
  const geylang = data.roads.filter(r => r.name === 'Geylang Road').flatMap(r => r.coordinates.slice(1).map((c, i) => [proj(r.coordinates[i]), proj(c)]));
  const fromGeylang = p => Math.min(...geylang.map(([a, b]) => nearestOnSegment(p, a, b).distance));
  return walkableLorongs(data).map(name => {
    const ways = data.roads.filter(r => r.name === name).map(r => r.coordinates.map(proj));
    // The lane's loose ends: way ends no other way of the lane shares. The one nearest Geylang Road is where it starts.
    const ends = ways.flatMap(w => [w[0], w[w.length - 1]]).filter((p, _, all) => all.filter(q => same(p, q)).length === 1);
    const start = (ends.length ? ends : ways.flat()).sort((a, b) => fromGeylang(a) - fromGeylang(b))[0];
    // Aim for about 10 m from Geylang Road; a lane whose mapped ways stop short of it starts just inside its end, and one
    // that does not reach it at all (Lorong Bachok, Lorong 21A north of Sims Avenue) starts 10 m in from its end.
    const short = fromGeylang(start), first = short < 40 ? Math.max(2, 10 - short) : 10;
    for (const s of [0, 2, 5, 8, 12, 16, 20].map(k => first + k)) {
      const p = along(ways, start, s), ahead = along(ways, start, s + 8);
      if (!p || !ahead || !canStand(p)) continue;
      return { name, label: label(name), p, yaw: Math.atan2(-(ahead[0] - p[0]), -(ahead[1] - p[1])) * 180 / Math.PI };
    }
    return null;
  }).filter(Boolean);
}
