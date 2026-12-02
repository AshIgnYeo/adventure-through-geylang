import type { World, Point } from './world';
import { lorong34 } from './lorong-34-layout.mjs';
import { buildLaneHouse, type Draws } from './lane-house';

// Every building on this walk is unnamed for now (open question 84), so no board or blade is drawn.
const draws: Draws = {};

/** Lorong 34 from Guillemard Road to Geylang Road (open question 120). */
export function buildLorong34(world: World, id: string, poly: Point[]) {
  const place = lorong34.find(p => p.buildingIds.includes(id)) as any;
  if (!place) return false;
  buildLaneHouse(world, place, poly, draws);
  return true;
}
