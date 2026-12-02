import type { World, Point } from './world';
import { lorong27 } from './lorong-27-layout.mjs';
import { buildLaneHouse, type Draws } from './lane-house';

// Every building on this walk is unnamed for now (open question 84), so no board or blade is drawn.
const draws: Draws = {};

/** Lorongs 27 and 27A from Geylang Road to Sims Avenue (open question 114). */
export function buildLorong27(world: World, id: string, poly: Point[]) {
  const place = lorong27.find(p => p.buildingIds.includes(id)) as any;
  if (!place) return false;
  buildLaneHouse(world, place, poly, draws);
  return true;
}
