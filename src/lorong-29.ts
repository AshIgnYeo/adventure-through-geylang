import type { World, Point } from './world';
import { lorong29 } from './lorong-29-layout.mjs';
import { buildLaneHouse, type Draws } from './lane-house';

// Every building on this walk is unnamed for now (open question 84), so no board or blade is drawn.
const draws: Draws = {};

/** Lorongs 29 and 31 from Geylang Road to Sims Avenue (open question 115). */
export function buildLorong29(world: World, id: string, poly: Point[]) {
  const place = lorong29.find(p => p.buildingIds.includes(id)) as any;
  if (!place) return false;
  buildLaneHouse(world, place, poly, draws);
  return true;
}
