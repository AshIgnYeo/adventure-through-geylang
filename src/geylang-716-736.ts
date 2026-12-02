import type { World, Point } from './world';
import { geylang716 } from './geylang-716-736-layout.mjs';
import { buildLaneHouse, type Draws } from './lane-house';

// Every building on this walk is unnamed for now (open question 84), so no board or blade is drawn.
const draws: Draws = {};

/** Geylang Road from No. 716 to No. 736, and east of Lorong 41 (open question 126). */
export function buildGeylang716(world: World, id: string, poly: Point[]) {
  const place = geylang716.find(p => p.buildingIds.includes(id)) as any;
  if (!place) return false;
  buildLaneHouse(world, place, poly, draws);
  return true;
}
