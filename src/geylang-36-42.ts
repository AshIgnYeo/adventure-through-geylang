import type { World, Point } from './world';
import { geylang3642 } from './geylang-36-42-layout.mjs';
import { buildLaneHouse, type Draws } from './lane-house';

// Every building on this walk is unnamed for now (open question 84), so no board or blade is drawn.
const draws: Draws = {};

/** Geylang Road from Lorongs 35 and 36 to Lorongs 37 and 42 (open question 123). */
export function buildGeylang3642(world: World, id: string, poly: Point[]) {
  const place = geylang3642.find(p => p.buildingIds.includes(id)) as any;
  if (!place) return false;
  buildLaneHouse(world, place, poly, draws);
  return true;
}
