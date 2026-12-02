import type { World, Point } from './world';
import { sims472 } from './sims-472-512-layout.mjs';
import { buildLaneHouse, type Draws } from './lane-house';

// Every building on this walk is unnamed for now (open question 84), so no board or blade is drawn.
const draws: Draws = {};

/** Sims Avenue, south side, Nos. 472-512 (open question 118). */
export function buildSims472(world: World, id: string, poly: Point[]) {
  const place = sims472.find(p => p.buildingIds.includes(id)) as any;
  if (!place) return false;
  buildLaneHouse(world, place, poly, draws);
  return true;
}
