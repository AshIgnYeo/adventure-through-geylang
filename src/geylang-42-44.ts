import type { World, Point } from './world';
import { geylang4244 } from './geylang-42-44-layout.mjs';
import { buildLaneHouse, type Draws } from './lane-house';

// Every building on this walk is unnamed for now (open question 84), so no board or blade is drawn.
const draws: Draws = {};

/** Geylang Road from Lorong 42 to No. 714 and Lorong 41 (open question 125). */
export function buildGeylang4244(world: World, id: string, poly: Point[]) {
  const place = geylang4244.find(p => p.buildingIds.includes(id)) as any;
  if (!place) return false;
  buildLaneHouse(world, place, poly, draws);
  return true;
}
