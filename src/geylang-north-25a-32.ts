import type { World, Point } from './world';
import { geylangNorth25a32 } from './geylang-north-25a-32-layout.mjs';
import { buildLaneHouse, type Draws } from './lane-house';

// Every building on this walk is unnamed for now (open question 84), so no board or blade is drawn.
const draws: Draws = {};

/** Geylang Road between Lorong 25A and Lorong 32, north side, with the south side from Lorong 30 to Lorong 32 (open question 113). */
export function buildGeylangNorth25a32(world: World, id: string, poly: Point[]) {
  const place = geylangNorth25a32.find(p => p.buildingIds.includes(id)) as any;
  if (!place) return false;
  buildLaneHouse(world, place, poly, draws);
  return true;
}
