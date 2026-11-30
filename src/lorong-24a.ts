import type { World, Point } from './world';
import { lorong24a } from './lorong-24a-layout.mjs';
import { buildLaneHouse, type Draws } from './lane-house';

// Every building on this walk is unnamed for now (open question 84), so no board or blade is drawn.
const draws: Draws = {};

/** Lorong 24A from Geylang Road to Guillemard Road. */
export function buildLorong24a(world: World, id: string, poly: Point[]) {
  const place = lorong24a.find(p => p.buildingIds.includes(id)) as any;
  if (!place) return false;
  buildLaneHouse(world, place, poly, draws);
  return true;
}
