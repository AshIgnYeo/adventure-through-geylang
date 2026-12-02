import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { project, pointInPolygon, nearestOnSegment, studyArea } from '../src/geo.mjs';
import { walkableLorongs, lorongPicks } from '../src/lorong-picks.mjs';
import { map } from './helpers.mjs';

// The same ground the walker stands on: inside the study area, clear of every footprint, including builder-added ones.
const tiles = JSON.parse(fs.readFileSync(new URL('../public/tiles.json', import.meta.url), 'utf8'));
const polys = [...map.buildings.map(b => b.coordinates.slice(0, -1).map(c => project(c, map.origin))), ...tiles.footprints.map(([, poly]) => poly)];
const inStudy = studyArea(map);
const canStand = p => inStudy(p, 3) && polys.every(o => !pointInPolygon(p, o) && o.every((a, i) => nearestOnSegment(p, a, o[(i + 1) % o.length]).distance > .28));

test('the lorong picker lists every walkable lorong in order, and leaves out lanes that are only mouths', () => {
  const names = walkableLorongs(map);
  assert.equal(new Set(names).size, names.length);
  for (const n of ['Lorong 4 Geylang', 'Lorong 11 Geylang', 'Lorong 21A Geylang', 'Lorong 40 Geylang', 'Lorong Bachok']) assert.ok(names.includes(n), n);
  for (const n of names) assert.ok(map.corridors.some(c => c.name === n || c.name.startsWith(`${n},`)) || map.roads.some(r => r.name === n && r.coordinates.some(([x, y]) => x > map.bounds[0] && x < map.bounds[2] && y > map.bounds[1] && y < map.bounds[3])), n);
  assert.deepEqual(names.slice(0, 4), ['Lorong 4 Geylang', 'Lorong 6 Geylang', 'Lorong 7 Geylang', 'Lorong 8 Geylang']);
  assert.equal(names.indexOf('Lorong 21A Geylang'), names.indexOf('Lorong 21 Geylang') + 1);
  assert.equal(names.at(-1), 'Lorong Bachok');
});

test('every lorong has a clear start at its Geylang Road end, facing up the lane', () => {
  const names = walkableLorongs(map), picks = lorongPicks(map, canStand);
  assert.deepEqual(picks.map(p => p.name), names);
  for (const { label, p, yaw } of picks) {
    assert.ok(canStand(p), label);
    assert.ok(Number.isFinite(yaw), label);
    assert.ok(!/Geylang$/.test(label), label);
  }
  // Lorong 11 starts by Geylang Road, not at its far end.
  const l11 = picks.find(p => p.name === 'Lorong 11 Geylang'), road = map.roads.filter(r => r.name === 'Geylang Road').flatMap(r => r.coordinates.slice(1).map((c, i) => [project(r.coordinates[i], map.origin), project(c, map.origin)]));
  assert.ok(Math.min(...road.map(([a, b]) => nearestOnSegment(l11.p, a, b).distance)) < 35);
});
