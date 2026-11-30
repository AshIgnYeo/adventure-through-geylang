import type { World, Point } from './world';
import { lorong26 } from './lorong-26-layout.mjs';
import { buildLaneHouse, type Draws } from './lane-house';

// Every building on this walk is unnamed for now (open question 84), so no board or blade is drawn.
const draws: Draws = {};

/** Lorong 26 from Guillemard Road to Geylang Road, with Geylang Road Nos. 460-486. */
export function buildLorong26(world: World, id: string, poly: Point[]) {
  const place = lorong26.find(p => p.buildingIds.includes(id)) as any;
  if (!place) return false;
  buildLaneHouse(world, place, poly, draws);
  return true;
}
