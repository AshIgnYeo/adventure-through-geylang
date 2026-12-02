import type { World, Point } from './world';
import { geylang3136 } from './geylang-31-36-layout.mjs';
import { buildLaneHouse, type Draws } from './lane-house';

// Every building on this walk is unnamed for now (open question 84), so no board or blade is drawn.
const draws: Draws = {};

/** Geylang Road from Lorongs 31 and 32 to Lorongs 35 and 36, both sides (open question 116). */
export function buildGeylang3136(world: World, id: string, poly: Point[]) {
  const place = geylang3136.find(p => p.buildingIds.includes(id)) as any;
  if (!place) return false;
  buildLaneHouse(world, place, poly, draws);
  return true;
}
