import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { project, nearestOnSegment, pointInPolygon, roadWidth } from '../src/geo.mjs';
import { authoredSiteFrame, shanYuanTang } from '../src/authored-sites.mjs';
import { templeAlley, alleyRoutes, alleyReviews, alleyBins, alleyEntranceEnclosure } from '../src/temple-alley-layout.mjs';

const map = JSON.parse(fs.readFileSync(new URL('../public/map.json', import.meta.url), 'utf8'));
const source = fs.readFileSync(new URL('../public/osm-source.osm', import.meta.url), 'utf8');
const attrs = text => Object.fromEntries([...text.matchAll(/([\w:]+)="([^"]*)"/g)].map(m => [m[1], m[2]]));
// The dated extension (open question 81) holds what the retained extract lacks; the retained version wins.
const extensions = ['osm-extension.osm', 'osm-extension-east.osm', 'osm-extension-lorong-25.osm', 'osm-extension-lorong-24.osm', 'osm-extension-geylang-east.osm', 'osm-extension-lorong-26.osm', 'osm-extension-lorong-28.osm', 'osm-extension-geylang-north.osm', 'osm-extension-lorong-27.osm', 'osm-extension-lorong-29.osm', 'osm-extension-geylang-33.osm', 'osm-extension-lorong-35.osm', 'osm-extension-lorong-32.osm', 'osm-extension-lorong-36.osm', 'osm-extension-geylang-40.osm', 'osm-extension-lorong-40.osm', 'osm-extension-geylang-44.osm'].map(f => fs.readFileSync(new URL('../public/' + f, import.meta.url), 'utf8'));
const nodes = new Map([...source.matchAll(/<node\b[^>]*>/g)].map(([text]) => {
  const a = attrs(text); return [a.id, [+a.lon, +a.lat]];
}));
for (const extension of extensions) for (const [text] of extension.matchAll(/<node\b[^>]*>/g)) { const a = attrs(text); if (!nodes.has(a.id)) nodes.set(a.id, [+a.lon, +a.lat]); }
const way = id => { const re = new RegExp(`<way id="${id}"[\\s\\S]*?<\\/way>`); for (const text of [source, ...extensions]) { const m = text.match(re); if (m) return m[0]; } return null; };
const coordinates = id => [...way(id).matchAll(/<nd ref="(\d+)"/g)].map(m => nodes.get(m[1]));
const outlines = [...map.buildings.map(b => b.coordinates.slice(0, -1).map(c => project(c, map.origin))), authoredSiteFrame(shanYuanTang, map.origin).outline, alleyEntranceEnclosure(map).outline];
const clearance = (p, poly) => pointInPolygon(p, poly) ? 0 : Math.min(...poly.map((a, i) => nearestOnSegment(p, a, poly[(i + 1) % poly.length]).distance));

test('alley import keeps source geometry and the overlooked Lorong 11 footway', () => {
  assert.deepEqual(map.paths.map(p => p.id).sort(), [templeAlley.serviceId, templeAlley.footwayId].sort());
  assert.deepEqual(map.contextRoads.map(r => r.id), [templeAlley.accessId]);
  for (const item of [...map.paths, ...map.contextRoads]) assert.deepEqual(item.coordinates, coordinates(item.id));
  assert.equal(map.paths.find(p => p.id === templeAlley.serviceId).highway, 'service');
  assert.equal(map.paths.find(p => p.id === templeAlley.footwayId).highway, 'footway');
  // Protect every previously retained footprint, not just the adjacent buildings.
  for (const b of map.buildings) assert.deepEqual(b.coordinates, coordinates(b.id), b.id);
  // 154 before the open question 26 widening, 206 before Lorong 17 (open question 35), 217 before Lorong 19 (open question 42), 237 before Sims Avenue Nos. 136-144 (open question 43), 242 before Lorong 21 (open question 47), 264 before Lorong 14 (open question 51), 289 before Lorong 16 (open question 61), 321 before Lorong 18 (open question 71).
  assert.equal(map.buildings.length, 1194); // 1179 before Geylang Road Nos. 716-736 // 1154 before Geylang Road from Lorong 42 to No. 714 // 1122 before Lorongs 38 and 40 // 1101 before Geylang Road from Lorong 36 to Lorong 42 // 1067 before Lorong 36 // 1052 before Guillemard Road from Lorong 32 to Lorong 34 // 1020 before Lorong 34 // 997 before Lorong 32 // 975 before Sims Avenue Nos. 472-512 // 946 before Lorongs 33 and 35 // 919 before Geylang Road from Lorong 31 to Lorong 36 // 891 before Lorongs 29 and 31 // 859 before Lorongs 27 and 27A // 841 before Geylang Road's north side from Lorong 25A to Lorong 32 // 821 before Lorong 30 // 793 before Lorong 28 // 761 before Lorong 26 // 683 before Lorong 24A // 645 before Lorong 24 // 634 before Lorong 25A (open question 107) // 608 before Lorong 25 (open question 105) // 591 before the east side of Lorong 22 (open question 104) // 579 before Aljunied Road (open question 102) // 547 before Lorongs 4, 6 and 8 south (open question 101) // 512 before Lorong 22 (open question 98), 497 before Lorong 23 (open question 97), 489 before Lorong 12 south (open question 96), 476 before Lorongs 14 and 16 south (open questions 52 and 62), 465 before Westerhout Road (open question 72), 442 before Lorong 20 (open question 81), 437 before Lorong 7 (open question 94), 425 before Lorong Bachok (open question 93), 403 before No. 105 Sims Avenue (open question 90), 404 before the Lorong 23 corner (open question 91), 405 before Lorongs 6-12 south (open question 92) // 347 before the north side of Sims Avenue (open question 83), 376 before Geylang Road Nos. 352-364 (open question 86), 383 before Lorong 17 north of Sims Avenue (open question 87), 387 before Lorongs 19 and 21 north of it (open question 88), 398 before Lorong 21A north of it (open question 89)
  // 34 road ways, plus the seven Lorong 15 ways added under open question 10.
  // 41 roads before Lorongs 9, 10 and 12 joined the derived set (open question 24); the access way is now one of them.
  // 63 before Lorong 17's seven lane ways and its four Geylang Road and Sims Avenue links (open question 35), and 74
  // before Lorong 19's seven lane ways, its four links and Lorong Bachok's mouth (open question 42), and 86 before
  // Lorong 21's twenty lane ways, its nine Geylang Road and three Sims Avenue links and Lorong Bachok's east mouth (open
  // question 47), and 119 before Lorong 14's thirteen lane ways and Talma Road's east mouth (open question 51), 133
  // before Lorong 16's five lane ways (open question 61) and 138 before Lorong 18's eight lane ways, its two Geylang
  // Road ways and Westerhout Road's two mouths (open question 71), and 150 before the mouths of Lorongs 17, 19, 21 and 21A
  // north of Sims Avenue (open question 83), and 154 before Geylang Road's two ways past Nos. 352-364 (open question 86), and 156 before Lorong 17's four ways north of
  // Sims Avenue (open question 87), and 160 before twelve ways of Lorongs 19 and 21 north of it (open question 88), and 172 before Lorong
  // 21A's three (open question 89), and 175 before Sims Avenue's way past Lorong 21A (open question 91), and 176 before
  // Lorongs 6, 8 and 12 and the service road south of the rectangle (open question 92).
  assert.equal(map.roads.length, 569, 'the derived road set is unchanged apart from the approved additions and the widened bounds');
  assert.ok(map.roads.some(r => r.id === templeAlley.accessId), 'the Lorong 9 access way is now a derived road');
  const [service, footway] = alleyRoutes(map);
  assert.deepEqual(service.b, footway.a);
  assert.ok(Math.abs(service.length - 53.2426) < .001);
  assert.ok(Math.abs(footway.length - 16.2475) < .001);
  assert.ok(map.contextRoads[0].coordinates.some(c => Math.hypot(...project(c, map.origin).map((v, i) => v - service.a[i])) < 1e-8));
  assert.ok(map.roads.filter(r => r.name === 'Lorong 11 Geylang').some(r => r.coordinates.some(c => Math.hypot(...project(c, map.origin).map((v, i) => v - footway.b[i])) < 1e-8)));
});

test('the entire alley, bend and pedestrian continuation clear unchanged building collisions', () => {
  const bins = alleyBins(map).map(b => b.outline);
  for (const route of alleyRoutes(map)) {
    // Samples closer than the 0.28 m collision margin, including both endpoints.
    const steps = Math.ceil(route.length / .1);
    for (let i = 0; i <= steps; i++) for (const lateral of [-.45, 0, .45]) {
      const p = route.point(route.length * i / steps, lateral);
      for (const outline of [...outlines, ...bins]) assert.ok(clearance(p, outline) >= .28, `${route.id}: blocked at ${i}/${steps}, offset ${lateral}`);
    }
    // Rendered paving stays outside all building interiors. Width does not use lane tags.
    assert.ok(route.width <= (route.id === templeAlley.serviceId ? 3.5 : 1.4));
    for (let i = 0; i <= 200; i++) for (const lateral of [-route.widthAt(route.length * i / 200) / 2, route.widthAt(route.length * i / 200) / 2]) {
      const p = route.point(route.length * i / 200, lateral);
      for (const outline of outlines) assert.equal(pointInPolygon(p, outline), false);
    }
  }
});

test('review starts and illustrative bins do not obstruct the mapped walking route', () => {
  for (const review of alleyReviews(map)) {
    for (const outline of [...outlines, ...alleyBins(map).map(b => b.outline)]) assert.ok(clearance(review.p, outline) >= .28, review.id);
    assert.ok(Number.isFinite(review.yaw));
  }
  for (const bin of alleyBins(map)) for (const p of bin.outline) {
    for (const outline of outlines) assert.equal(pointInPolygon(p, outline), false);
    for (const route of alleyRoutes(map)) assert.ok(nearestOnSegment(p, route.a, route.b).distance > route.width / 2 + .28);
  }
});

test('the corrected entrance is enclosed at pedestrian scale without moving source geometry', () => {
  const original = JSON.stringify(map), enclosure = alleyEntranceEnclosure(map), footway = alleyRoutes(map)[1];
  assert.equal(enclosure.geometrySource, 'authored-estimate');
  assert.equal(JSON.stringify(map), original);
  const temple = authoredSiteFrame(shanYuanTang, map.origin).outline;
  // Measure between the actual facing walls, not just the width of the paving.
  for (let s = 3; s <= 11.5; s += .25) {
    const p = enclosure.wall.point(s);
    const gap = nearestOnSegment(p, temple[3], temple[4]).distance;
    assert.ok(gap >= 1.8 && gap <= 2.6, `wall-to-wall gap ${gap}`);
    assert.ok(nearestOnSegment(p, footway.a, footway.b).distance > .85);
  }
  for (const road of map.roads) for (let i = 1; i < road.coordinates.length; i++) {
    const a = project(road.coordinates[i - 1], map.origin), b = project(road.coordinates[i], map.origin);
    for (const p of enclosure.outline) assert.ok(nearestOnSegment(p, a, b).distance > roadWidth(road) / 2 + .5);
  }
  // The extension joins only its source neighbour. It must not invade other premises.
  for (let t = 0; t <= 1; t += .01) for (const outline of outlines.slice(0, -1)) {
    assert.equal(pointInPolygon(enclosure.wall.point(12 * t), outline), false);
  }
});
