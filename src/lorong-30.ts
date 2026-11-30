import type { World, Point } from './world';
import { lorong30 } from './lorong-30-layout.mjs';
import { buildLaneHouse, type Draws } from './lane-house';

// Every building on this walk is unnamed for now (open question 84), so no board or blade is drawn.
const draws: Draws = {};

/** Lorong 30 from Guillemard Road to Geylang Road. */
export function buildLorong30(world: World, id: string, poly: Point[]) {
  const place = lorong30.find(p => p.buildingIds.includes(id)) as any;
  if (!place) return false;
  buildLaneHouse(world, place, poly, draws);
  return true;
}
