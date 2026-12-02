import type { World, Point } from './world';
import { lorong33 } from './lorong-33-layout.mjs';
import { buildLaneHouse, type Draws } from './lane-house';

// Every building on this walk is unnamed for now (open question 84), so no board or blade is drawn.
const draws: Draws = {};

/** Lorongs 33 and 35 from Geylang Road to Sims Avenue (open question 117). */
export function buildLorong33(world: World, id: string, poly: Point[]) {
  const place = lorong33.find(p => p.buildingIds.includes(id)) as any;
  if (!place) return false;
  buildLaneHouse(world, place, poly, draws);
  return true;
}
