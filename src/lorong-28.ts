import type { World, Point } from './world';
import { lorong28 } from './lorong-28-layout.mjs';
import { buildLaneHouse, type Draws } from './lane-house';

// Every building on this walk is unnamed for now (open question 84), so no board or blade is drawn.
const draws: Draws = {};

/** Lorong 28 from Geylang Road to Guillemard Road. */
export function buildLorong28(world: World, id: string, poly: Point[]) {
  const place = lorong28.find(p => p.buildingIds.includes(id)) as any;
  if (!place) return false;
  buildLaneHouse(world, place, poly, draws);
  return true;
}
