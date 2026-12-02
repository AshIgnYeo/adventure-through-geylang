import type { World, Point } from './world';
import { guillemard3234 } from './guillemard-32-34-layout.mjs';
import { buildLaneHouse, type Draws } from './lane-house';

// Every building on this walk is unnamed for now (open question 84), so no board or blade is drawn.
const draws: Draws = {};

/** Guillemard Road, north side, Lorong 32 to Lorong 34 (open question 121). */
export function buildGuillemard3234(world: World, id: string, poly: Point[]) {
  const place = guillemard3234.find(p => p.buildingIds.includes(id)) as any;
  if (!place) return false;
  buildLaneHouse(world, place, poly, draws);
  return true;
}
