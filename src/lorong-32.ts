import type { World, Point } from './world';
import { lorong32 } from './lorong-32-layout.mjs';
import { buildLaneHouse, type Draws } from './lane-house';

// Every building on this walk is unnamed for now (open question 84), so no board or blade is drawn.
const draws: Draws = {};

/** Lorong 32 from Geylang Road to Guillemard Road (open question 119). */
export function buildLorong32(world: World, id: string, poly: Point[]) {
  const place = lorong32.find(p => p.buildingIds.includes(id)) as any;
  if (!place) return false;
  buildLaneHouse(world, place, poly, draws);
  return true;
}
