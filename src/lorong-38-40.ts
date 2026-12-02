import type { World, Point } from './world';
import { lorong3840 } from './lorong-38-40-layout.mjs';
import { buildLaneHouse, type Draws } from './lane-house';

// Every building on this walk is unnamed for now (open question 84), so no board or blade is drawn.
const draws: Draws = {};

/** Lorongs 38 and 40 south of Geylang Road (open question 124). */
export function buildLorong3840(world: World, id: string, poly: Point[]) {
  const place = lorong3840.find(p => p.buildingIds.includes(id)) as any;
  if (!place) return false;
  buildLaneHouse(world, place, poly, draws);
  return true;
}
