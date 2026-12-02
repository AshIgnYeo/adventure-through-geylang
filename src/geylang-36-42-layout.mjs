// Geylang Road from Lorongs 35 and 36 east to Lorongs 37 and 42, from the Geylang Road extract of 2 December 2026 east of
// Lorong 35 and KartaView's drive of 16 May 2023 west along Geylang Road (sequence 8344809, frames 488-497 and
// 2519-2532). The south side is the Esso station and its convenience store between Lorongs 38 and 40, then rows of
// two-storey shophouses to Lorong 42; the north side is the Teambuild Centre, a corner shophouse at Lorong 37, a blue
// five-storey building and a set-back building beyond. Every plot is photographed massing on its source outline, matched
// to the frames by its position along the road, with openings placed by estimate. Heights follow storey counts and carry
// about ±2 m. Every building is unnamed for now, its boards drawn blank. See docs/geylang-36-42-brief.md.
import { way, laneFrame, laneLayout, laneUpper, laneReviews, laneSides } from './lane-house-layout.mjs';
import { kv } from './sims-avenue-north-layout.mjs';
import { grid, spread, floors, plain, r2 } from './lorong-25-layout.mjs';

const ROAD = 'Geylang Road', SEQ = '8344809';
const note = ' It is seen in KartaView\'s drive of 16 May 2023 along Geylang Road (open question 84), which shows no party walls to place a frame by, so it is modelled as photographed massing on its source outline: colours, storeys, roofs and main features as photographed, with openings placed by estimate.';
// Each outline's front edge, its width and the front's distance from Geylang Road's centreline, measured from the outlines.
const EDGE = { '455161375': [1, 28.32, 18.7], '475170239': [0, 8.03, 19.7], '395021733': [3, 5.39, 9.5], '395021669': [2, 4.75, 9.5], '395021735': [3, 4.74, 9.6], '395021742': [2, 4.85, 9.6],
  '395021654': [3, 4.92, 9.7], '395021688': [2, 5.47, 9.7], '395021724': [2, 5.08, 9.5], '395021692': [3, 4.34, 9.6], '395021729': [2, 5.46, 9.7], '395021736': [3, 5.03, 9.8],
  '395021702': [2, 5.89, 9.7], '395021708': [3, 4.59, 9.7], '395021745': [2, 5.58, 9.7], '395021713': [3, 5.74, 9.7], '395021716': [3, 8.99, 9.7],
  '454444258': [3, 55.14, 16.3], '454444259': [2, 17.33, 11.9], '454444260': [2, 28.86, 15.4], '454444261': [2, 21.79, 21.2] };
const W = w => EDGE[w][1];

const plot = ({ id, w, storeys, height = r2(storeys * 3.2 + .8), side, label, address, wall, frame = '#3a3836', roof, look, signs, frames, windows, blocks = [] }) => {
  const [front, Wd, d] = EDGE[w];
  return {
    id, buildingIds: [w], kind: 'unnamed', unnamed: true, frontEdge: front, reviewRoad: ROAD, review: { distance: r2(d + 2.5), pitch: 10 },
    shellInset: .3, upperInset: .15, ceiling: .2, fiveFootWay: .02, height, roof: roof ?? { type: 'flat', colour: '#9a9c98' },
    colours: { wall, trim: wall, frame, glass: '#2e3438', back: '#3a3836', floor: '#a8a296', pier: wall },
    name: `${label} (May 2023 massing, occupant not identified)`, address,
    evidence: `KartaView panoramas of May 2023 show ${look} on the ${side} side of Geylang Road.${signs ? ' ' + signs : ''} Listings could not be checked (open question 84), so no name is given${signs ? ' and the lettering is not drawn' : ''}.${storeys > 1 ? ` Its height follows its ${storeys} storeys and carries about ±2 m.` : ''}` + note,
    sources: [way(w), ...frames.map(f => kv(SEQ, f))],
    windows: windows ?? grid(spread(Wd, Math.max(1, Math.round((Wd - 1) / 3.2)), Math.min(1.5, Wd / 3)), floors(storeys - 1, 4.1, 3.2), 1.6), blocks,
  };
};
const tiled = h => ({ type: 'gable', ridge: r2(h + 2.2), ridgeDepth: .5, overhang: .4, colour: '#9a5a44' });
// A two-storey shophouse of the south side, numbered on Geylang Road.
const shop = (w, n, wall, shutter, look, frames, extra = []) => plot({ id: `gs-${n}`, w, storeys: 2, height: 8.4, side: 'south', wall, roof: tiled(8.4), frames,
  label: `No. ${n} Geylang Road`, address: `${n} Geylang Road (the source tag)`, look: `${look}, in the row of two-storey shophouses between Lorongs ${n < 654 ? '38 and 40' : '40 and 42'}`,
  windows: [{ u: [.5, r2(W(w) - .5)], h: [4.8, 6.8], panes: 2, out: .02 }],
  blocks: [plain(shutter ? 'louvred shutters' : 'window frame', [.53, r2(W(w) - .53)], [4.83, 6.77], shutter ?? '#e8e4d8', .04, .006), plain('shopfront', [.4, r2(W(w) - .4)], [0, 3.0], '#3a3836', .006, .01), ...extra] });
const board = (w, colour) => plain('blank board', [.4, r2(W(w) - .4)], [3.1, 3.7], colour, .05, .04);
const f = (...n) => n;

export const geylang3642 = [
  // South side, Lorong 38 to Lorong 40.
  plot({ id: 'gs-638', w: '455161375', storeys: 1, height: 5.6, side: 'south', label: 'No. 638 Geylang Road, the petrol station', address: '638 Geylang Road (the source tag)', wall: '#f2f2ee', frames: f('2527', '2529', '497'),
    look: 'a petrol station between Lorongs 38 and 40, its white canopy edged in red and blue over the pumps, set back behind its forecourt', signs: 'The canopy carries the Esso sign, as the source way names it.',
    windows: [], blocks: [plain('red and blue canopy edge', [.2, 28.1], [4.6, 5.4], '#c0303a', .2, .2)] }),
  plot({ id: 'gs-cheers', w: '475170239', storeys: 1, height: 4.0, side: 'south', label: 'Geylang Road, the convenience store at the petrol station', address: 'South side of Geylang Road between Lorong 38 and Lorong 40', wall: '#f2f2ee', frames: f('2527'),
    look: 'a single-storey convenience store on the petrol station\'s forecourt, glazed along its front under a red fascia', signs: 'The source way names it Cheers.',
    windows: [{ u: [.6, 7.4], h: [.4, 2.8], panes: 4, out: .02 }], blocks: [plain('red fascia', [.2, 7.8], [3.0, 3.6], '#c0303a', .05, .04)] }),
  shop('395021733', 642, '#f2f0ea', null, 'a white shophouse with plain upper windows', f('493', '2524')),
  shop('395021669', 644, '#f2f0ea', null, 'a white shophouse over a kitchen shop', f('2524'), [board('395021669', '#f2f0ea')]),
  shop('395021735', 646, '#2a2a2c', null, 'a shophouse with a black front over a bathroom showroom', f('2524'), [board('395021735', '#1e1e20')]),
  shop('395021742', 648, '#ece4d8', null, 'a cream shophouse over a shop with a dark board', f('2524'), [board('395021742', '#2a2a2c')]),
  shop('395021654', 650, '#f2f0ea', null, 'a white shophouse over an eating house', f('2524', '2522'), [board('395021654', '#f2f0ea')]),
  shop('395021688', 652, '#ece4d8', '#7a4a32', 'a cream shophouse with brown shutters at the west corner of Lorong 40', f('2522')),
  // South side, Lorong 40 to Lorong 42.
  shop('395021724', 654, '#ece4cc', '#7a4a32', 'a cream ornate corner shophouse at the east corner of Lorong 40, over a restaurant with a red board', f('2522', '489'), [board('395021724', '#c0303a')]),
  shop('395021692', 656, '#f2f0ea', '#e8e4d8', 'a white ornate shophouse with white shutters', f('489')),
  shop('395021729', 658, '#ece4cc', '#7a4a32', 'a cream ornate shophouse with brown shutters', f('489')),
  shop('395021736', 660, '#f2f0ea', '#e8e4d8', 'a white ornate shophouse with white shutters', f('489', '2519')),
  shop('395021702', 662, '#ece4cc', '#7a4a32', 'a cream ornate shophouse with brown shutters', f('2519')),
  shop('395021708', 664, '#e8a868', '#7a4a32', 'an orange and cream ornate shophouse over a bathroom showroom with a black board', f('2519', '488'), [board('395021708', '#1e1e20')]),
  shop('395021745', 666, '#3a5aa8', '#f2f0ea', 'a blue ornate shophouse with white-framed windows', f('2519', '488')),
  shop('395021713', 668, '#ece4cc', '#7a4a32', 'a cream ornate shophouse with brown shutters', f('488')),
  shop('395021716', 670, '#f2f0ea', '#e8e4d8', 'a white ornate shophouse with white shutters, at the west corner of Lorong 42', f('488')),
  // North side, Lorong 35 to Lorong 37 and beyond, west to east.
  plot({ id: 'gn-teambuild', w: '454444258', storeys: 4, side: 'north', label: 'Geylang Road, north side, the four-storey block west of Lorong 37', address: 'North side of Geylang Road between Lorong 35 and Lorong 37', wall: '#ece4cc', frame: '#2a6ab0', frames: f('493', '2524', '2527'),
    look: 'a four-storey block set back behind a forecourt between Lorongs 35 and 37, its middle a bay of green glass over an arched entrance, one wing cream and the other red with blue-framed windows',
    signs: 'Its lettering and the source way name it Teambuild Centre.',
    windows: grid(spread(55.14, 16, 1.5), floors(3, 4.1, 3.2), 1.6),
    blocks: [plain('green glass bay', [22.0, 30.0], [3.6, 13.6], '#2e8a7a', .3, .4), plain('red wing', [32.0, 54.9], [.2, 13.6], '#c0505a', .006, .01), plain('arched entrance', [23.5, 28.5], [0, 3.6], '#d8a830', .006, .01)] }),
  plot({ id: 'gn-37-corner', w: '454444259', storeys: 2, height: 8.4, side: 'north', label: 'Geylang Road, north side, the corner shophouse at Lorong 37', address: 'North side of Geylang Road, west corner of Lorong 37', wall: '#ece4cc', roof: tiled(8.4), frames: f('2522', '489'),
    look: 'a cream ornate two-storey corner shophouse with tall brown shutters under a red tiled roof, at the west corner of Lorong 37', signs: 'The source way names it Union Energy Corporation.',
    windows: grid(spread(17.33, 5, 1.2), [5.0], 1.8, 2), blocks: [...spread(17.33, 5, 1.26).map(u => plain('brown shutters', u, [5.03, 6.77], '#7a4a32', .04, .006)), plain('shopfront', [.4, 16.9], [0, 3.0], '#3a3836', .006, .01)] }),
  plot({ id: 'gn-blue', w: '454444260', storeys: 5, side: 'north', label: 'Geylang Road, north side, the blue building east of Lorong 37', address: 'North side of Geylang Road, east of Lorong 37', wall: '#3a5aa8', frame: '#f2f0ea', frames: f('2519', '488'),
    look: 'a blue building of five storeys trimmed in white, with rows of white-framed windows and ornament along its parapet, east of Lorong 37',
    blocks: [plain('white parapet ornament', [.2, 28.6], [15.6, 16.8], '#f2f0ea', .1, .2)] }),
  plot({ id: 'gn-red-front', w: '454444261', storeys: 2, height: 8.0, side: 'north', label: 'Geylang Road, north side, the red-fronted building set back', address: 'North side of Geylang Road, east of Lorong 37', wall: '#c0402a', frame: '#d8a830', frames: f('488'),
    look: 'a two-storey building with a red front and a Chinese board, set back behind a forecourt east of the blue building', signs: 'Its board is lettered in Chinese.',
    blocks: [plain('blank gold board', [4.0, 17.8], [3.4, 4.4], '#d8a830', .05, .04)] }),
];
export const geylang3642Frame = laneFrame, geylang3642Layout = laneLayout, geylang3642Upper = laneUpper, geylang3642Reviews = laneReviews, geylang3642Sides = laneSides;
