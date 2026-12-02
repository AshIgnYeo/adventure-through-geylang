import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { project, studyArea, pointInPolygon, nearestOnSegment } from '../src/geo.mjs';
import { geylangNorth25a32, geylangNorth25a32Frame, geylangNorth25a32Layout, geylangNorth25a32Reviews, geylangNorth25a32Sides, geylangNorth25a32Upper } from '../src/geylang-north-25a-32-layout.mjs';
import { landmarkFor } from '../src/landmarks.mjs';
import { sourceMap, assertFittings, assertReviews, assertClearOfCarriageway, outline, building, roadSegments } from './helpers.mjs';

test("Geylang Road's north side from Lorong 25A to Lorong 32 comes in from its own extract", () => {
  assert.equal(sourceMap.extensionGeylangNorth.retrieved, '2026-12-02');
  const ids = new Set(sourceMap.buildings.map(b => b.id));
  const plots = geylangNorth25a32.flatMap(p => p.buildingIds);
  assert.equal(plots.length, 18);
  for (const id of plots) assert.ok(ids.has(id), id);
  const north = fs.readFileSync(new URL('../public/osm-extension-geylang-north.osm', import.meta.url), 'utf8');
  for (const id of plots) assert.ok(north.includes(`<way id="${id}"`), id);
  const inStudy = studyArea(sourceMap);
  for (const name of ['Geylang Road, north side, Lorong 25A to Lorong 32', 'Geylang Road, Lorong 32 to Lorong 30']) {
    const path = sourceMap.corridors.find(c => c.name === name).path.map(p => project(p, sourceMap.origin));
    for (let i = 1; i < path.length; i++) for (let k = 0; k <= 20; k++) assert.ok(inStudy([path[i - 1][0] + (path[i][0] - path[i - 1][0]) * k / 20, path[i - 1][1] + (path[i][1] - path[i - 1][1]) * k / 20], 3), name);
  }
});

test("Geylang Road between Lorong 25A and Lorong 32 fits its outlines, faces its streets and keeps its review starts clear", () => {
  const houses = geylangNorth25a32.flatMap(place => place.buildingIds.map(id => ({ id, place, spec: place.parts ? { ...place, ...place.parts[id] } : place })));
  for (const { id, place, spec } of houses) {
    const poly = outline(id), frame = geylangNorth25a32Frame(poly, spec);
    assertFittings(frame, poly, geylangNorth25a32Layout(spec, frame.width).boxes);
    for (const side of geylangNorth25a32Sides(spec, poly)) assertFittings(side.frame, poly, side.boxes);
    if (!spec.noReview) assertReviews(frame, geylangNorth25a32Reviews(spec, frame));
    // Measured from KartaView's May 2023 drives, and cited by frame and source way.
    assert.match(spec.evidence, /May 2023/); assert.match(spec.name, /massing/);
    assert.ok(spec.sources.some(s => s.includes(`way/${id}`)), id);
    assert.ok(spec.sources.some(s => s.startsWith('https://kartaview.org/details/')), id);
    // Every front looks across its street.
    const centre = frame.point(frame.width / 2, 0), street = roadSegments.filter(s => s.road.name === spec.reviewRoad);
    const nearest = street.map(s => nearestOnSegment(centre, s.a, s.b)).sort((x, y) => x.distance - y.distance)[0].point;
    assert.ok((nearest[0] - centre[0]) * frame.nx + (nearest[1] - centre[1]) * frame.nz > 0, id);
    // Street-level pieces stay clear of the modelled carriageway, or within 0.25 m of a face flagged heldFlat.
    const faces = [{ frame, blocks: spec.blocks ?? [], heldFlat: spec.heldFlat }, ...geylangNorth25a32Sides(spec, poly).map((side, i) => ({ frame: side.frame, blocks: spec.sides[i].blocks ?? [], heldFlat: spec.sides[i].heldFlat ?? spec.heldFlat }))];
    for (const { frame: f, blocks, heldFlat } of faces) {
      const out = blocks.filter(b => b.out > 0 && b.h[0] < 5);
      if (heldFlat) { for (const b of out) assert.ok(b.out + b.depth / 2 <= .25, b.name); continue; }
      assertClearOfCarriageway(out.flatMap(b => [f.point(b.u[0], b.out + b.depth / 2), f.point(b.u[1], b.out + b.depth / 2)]));
    }
    for (const up of geylangNorth25a32Upper(spec, frame)) for (const p of up.points) assert.ok(pointInPolygon(p, poly) || poly.some((a, i) => nearestOnSegment(p, a, poly[(i + 1) % poly.length]).distance < .05), id);
    // Unnamed until listings can be checked: no landmark, and no drawn board or blade.
    assert.equal(place.unnamed, true, id);
    assert.equal(landmarkFor(id), undefined);
    assert.equal(spec.boards, undefined); assert.equal(spec.blades, undefined);
    for (const side of spec.sides ?? []) { assert.equal(side.boards, undefined); assert.equal(side.blades, undefined); }
  }
});

