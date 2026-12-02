// Geylang Road from Lorongs 31 and 32 east to Lorongs 35 and 36, both sides, from the Geylang Road extract of
// 2 December 2026 east of Lorong 31, and KartaView's drives of 15 and 16 May 2023 west along Geylang Road (sequence
// 8344585, frames 6394-6404, and sequence 8344809, frames 503 and 2532-2551). The north side is a long row of two-storey
// shophouses from a pink corner block at Lorong 31 to Lorong 33, a white row with a grey corner from Lorong 33, and a
// white clan association set back at Lorong 35. The south side is a terrace of narrow two-storey ornate shophouses
// in pastel colours from Lorong 32 to a green corner at Lorong 34, then a cream ornate corner and a white arcaded row
// under a red tiled roof to Lorong 36. Every plot is photographed massing on its source outline, matched to the frames
// by its position along the road, with openings placed by estimate. The frames are about 40 m apart, so the middle of
// the terrace between Lorongs 32 and 34 was seen only at a distance and its colours are approximate. Heights follow
// storey counts and carry about ±2 m. Every building is unnamed for now, its boards drawn blank.
// See docs/geylang-31-36-brief.md.
import { way, laneFrame, laneLayout, laneUpper, laneReviews, laneSides } from './lane-house-layout.mjs';
import { kv } from './sims-avenue-north-layout.mjs';
import { grid, spread, floors, span, plain, r2 } from './lorong-25-layout.mjs';

const ROAD = 'Geylang Road';
const note = ' It is seen in KartaView\'s drives of May 2023 along Geylang Road (open question 84), which show no party walls to place a frame by, so it is modelled as photographed massing on its source outline: colours, storeys, roofs and main features as photographed, with openings placed by estimate.';
// Each outline's front edge, its width and the front's distance from Geylang Road's centreline, measured from the outlines.
const EDGE = { '454438276': [3, 85.11, 11.4], '454442997': [3, 30.2, 10.5], '454442996': [2, 32.7, 15.5],
  '395021655': [3, 4.73, 9.1], '395021676': [2, 4.01, 9.2], '395021712': [3, 4.9, 9.2], '395021715': [2, 4.25, 9.3], '395021682': [3, 3.87, 9.2], '395021690': [2, 4.67, 9.2],
  '395021726': [3, 4.99, 9.2], '395021694': [2, 3.74, 9.1], '395021704': [2, 3.61, 9.1], '395021709': [0, 5.76, 9.1], '395021740': [0, 4.97, 9.0], '395021723': [0, 5.98, 8.9],
  '395021672': [0, 5.87, 8.9], '395021657': [0, 9.92, 8.8], '395021652': [3, 6.48, 8.8], '395021658': [2, 5.15, 8.8], '395021720': [3, 6.07, 8.8], '395021728': [2, 5.1, 9.0],
  '395021667': [3, 5.67, 9.1], '395021686': [2, 4.9, 9.3], '395021693': [3, 4.93, 9.3], '395021663': [2, 4.73, 9.2], '395021699': [3, 4.18, 9.0], '395021703': [2, 4.76, 8.9] };
const W = w => EDGE[w][1];
const ref = ([seq, f]) => kv(seq, f);

const plot = ({ id, way: w, storeys, height = r2(storeys * 3.2 + .4), roof, colours, label, address, look, signs, frames, windows, blocks = [] }) => {
  const [front, Wd, d] = EDGE[w];
  return {
    id, buildingIds: [w], kind: 'unnamed', unnamed: true, frontEdge: front, reviewRoad: ROAD,
    review: { distance: r2(d + 2.5), pitch: 10 },
    shellInset: .3, upperInset: .15, ceiling: .2, fiveFootWay: .02, height, roof: roof ?? { type: 'flat', colour: '#9a9c98' },
    colours: { trim: colours.wall, frame: '#2e3032', glass: '#3a4a56', back: '#3a3836', floor: '#a8a296', pier: colours.wall, ...colours },
    name: `${label} (May 2023 massing, occupant not identified)`, address,
    evidence: `KartaView panoramas of May 2023 show ${look}.${signs ? ' ' + signs : ''} Listings could not be checked (open question 84), so no name is given${signs ? ' and the lettering is not drawn' : ''}.${storeys > 1 ? ` Its height follows its ${storeys} storeys and carries about ±2 m.` : ''}` + note,
    sources: [way(w), ...frames.map(ref)],
    windows: windows ?? grid(spread(Wd, Math.max(1, Math.round((Wd - 1) / 3.2)), Math.min(1.5, Wd / 3)), floors(storeys - 1, 4.1, 3.2), 1.6), blocks,
  };
};
const tiled = { type: 'gable', ridge: 10.8, ridgeDepth: .5, overhang: .4, colour: '#9a5a44' };
// One narrow ornate shophouse of the south terrace: two shuttered upper windows, pilasters at its party walls and a
// shopfront behind the five-foot way.
const shophouse = (w, n, wall, shutter, look, frames, extra = []) => {
  const Wd = W(w), c = Wd / 2, half = Math.min(.95, Wd / 4 - .15);
  const ws = [[r2(c - half * 2 - .1), r2(c - .1)], [r2(c + .1), r2(c + half * 2 + .1)]].filter(u => u[0] > .2 && u[1] < Wd - .2);
  return plot({ id: `gr-${n}`, way: w, storeys: 2, height: 8.6, roof: tiled, colours: { wall, frame: shutter, glass: '#2e3438' }, frames,
    label: `Geylang Road, south side, shophouse ${n} between Lorongs ${n <= 14 ? '32 and 34' : '34 and 36'}`, address: `South side of Geylang Road between Lorong ${n <= 14 ? '32 and Lorong 34' : '34 and Lorong 36'}`,
    look: `${look}, in the terrace of two-storey shophouses on the south side of Geylang Road between Lorongs ${n <= 14 ? '32 and 34' : '34 and 36'}`,
    windows: ws.map(u => ({ u, h: [5.0, 7.0], panes: 2, out: .02 })),
    blocks: [...ws.map(u => plain('louvred shutters', [r2(u[0] + .03), r2(u[1] - .03)], [5.03, 6.97], shutter, .04, .006)),
      plain('pilaster', [.02, .3], [0, 8.2], '#f2f0ea', .006, .01), plain('shopfront', [.5, r2(Wd - .5)], [0, 3.0], '#3a3836', .006, .01), ...extra] });
};
const sThree = ['8344585', '6404'], sTwo = ['8344809', '2551'], sCorner = ['8344585', '6400'], sArcade = ['8344809', '503'], sEast = ['8344585', '6397'];

export const geylang3136 = [
  // North side, Lorong 31 to Lorong 35, west to east.
  plot({ id: 'gn-31-33-row', way: '454438276', storeys: 2, height: 8.6, roof: tiled, colours: { wall: '#ece8e2', frame: '#4a4440', glass: '#2e3438' }, frames: [sTwo, sThree, sCorner],
    label: 'Geylang Road, north side, the row from Lorong 31 to Lorong 33', address: 'North side of Geylang Road between Lorong 31 and Lorong 33',
    look: 'a long row of two-storey shophouses on the north side of Geylang Road from Lorong 31 to Lorong 33: a pink corner block with green awnings over eating houses at Lorong 31, then white and grey shophouses with louvred windows, among them an ornate house with brown timber shutters over a shop with a yellow board, and ornate houses with blue windows towards Lorong 33',
    signs: 'The boards read PADANG CURRY RICE at the corner and HAMPERS further east.',
    windows: grid(spread(85.11, 26, 1.4), [5.0], 1.8, 2),
    blocks: [plain('pink corner block', [.02, 18.0], [.2, 8.4], '#e8b0b4', .006, .01), plain('green awning', [.3, 17.8], [2.6, 3.0], '#2e7a5a', .8, 1.2),
      plain('blank yellow board', [62.0, 68.0], [3.0, 3.6], '#e8c830', .05, .04), plain('brown timber shutters', [62.4, 67.6], [5.03, 6.97], '#7a4a2e', .045, .006),
      plain('blue windows', [72.0, 80.0], [5.03, 6.97], '#3a6ab0', .045, .006), plain('shopfronts', [18.4, 80.0], [0, 3.0], '#3a3836', .006, .01)] }),
  plot({ id: 'gn-33-35-row', way: '454442997', storeys: 2, height: 8.6, roof: tiled, colours: { wall: '#f2f0ea', frame: '#8a8c8e', glass: '#2e3438' }, frames: [sArcade, sEast],
    label: 'Geylang Road, north side, the row east of Lorong 33', address: 'North side of Geylang Road, east corner of Lorong 33',
    look: 'a row of two-storey shophouses on the north side of Geylang Road east of Lorong 33: a grey corner house with red pilasters at Lorong 33, then white houses with grey louvred windows over a reflexology shop, and a white house with yellow and blue window frames',
    signs: 'A board reads 520 Reflexology.',
    windows: grid(spread(30.2, 9, 1.4), [5.0], 1.8, 2),
    blocks: [plain('grey corner house', [.02, 8.0], [.2, 8.4], '#8a8c90', .006, .01), plain('red pilaster', [.3, .8], [0, 3.6], '#c0402a', .006, .01), plain('red pilaster', [7.2, 7.7], [0, 3.6], '#c0402a', .006, .01),
      plain('blank black board', [15.6, 21.0], [3.0, 3.6], '#1e1e20', .05, .04), plain('yellow and blue window frames', [24.4, 29.4], [5.0, 7.0], '#e8c830', .03, .006)] }),
  plot({ id: 'gn-35-association', way: '454442996', storeys: 3, colours: { wall: '#f2f2ee', frame: '#3a3c3e', glass: '#2e3a44' }, frames: [['8344585', '6394'], ['8344809', '2532']],
    label: 'Geylang Road, north side, the clan association at Lorong 35', address: 'North side of Geylang Road, west corner of Lorong 35',
    look: 'a white three-storey building set back on the north side of Geylang Road at the west corner of Lorong 35, with bands of windows and a long board across its first floor over a forecourt used for parking, used as a clan association',
    signs: 'The board names a clan association.',
    blocks: [plain('blank board', [1.0, 28.0], [3.8, 4.8], '#f2f2ee', .1, .1)] }),
  // South side, Lorong 32 to Lorong 34, west to east.
  shophouse('395021655', 1, '#ecd8a0', '#6a4a32', 'a cream ornate shophouse with brown shutters', [sTwo, sThree]),
  shophouse('395021676', 2, '#f2f0ea', '#8a8c8e', 'a white ornate shophouse with grey shutters over an air-conditioning shop with a blue board', [sTwo, sThree], [plain('blank blue board', [.4, 3.6], [3.0, 3.6], '#2a5aa8', .05, .04)]),
  shophouse('395021712', 3, '#f2f0ea', '#7a4a2e', 'a white ornate shophouse with brown timber shutters', [sTwo, sThree]),
  shophouse('395021715', 4, '#f2f0ea', '#7a4a2e', 'a white ornate shophouse with brown timber shutters', [sTwo, sThree]),
  shophouse('395021682', 5, '#3a6ab0', '#e8c830', 'a blue ornate shophouse with yellow-framed windows', [sTwo, sThree]),
  shophouse('395021690', 6, '#f2f0ea', '#8a8c8e', 'a white ornate shophouse with grey shutters', [sThree]),
  shophouse('395021726', 7, '#ecd8a0', '#6a4a32', 'a cream ornate shophouse, seen at a distance', [sThree, sCorner]),
  shophouse('395021694', 8, '#a8c4d8', '#f2f0ea', 'a pale blue ornate shophouse, seen at a distance', [sThree, sCorner]),
  shophouse('395021704', 9, '#f2f0ea', '#8a8c8e', 'a white ornate shophouse, seen at a distance', [sThree, sCorner]),
  shophouse('395021709', 10, '#e8b0b4', '#f2f0ea', 'a pink ornate shophouse, seen at a distance', [sThree, sCorner]),
  shophouse('395021740', 11, '#f2f0ea', '#3a6ab0', 'a white ornate shophouse with blue shutters, seen at a distance', [sCorner]),
  shophouse('395021723', 12, '#a8c4d8', '#f2f0ea', 'a pale blue ornate shophouse', [sCorner]),
  shophouse('395021672', 13, '#f2f0ea', '#8a8c8e', 'a white ornate shophouse with grey shutters', [sCorner]),
  shophouse('395021657', 14, '#a8c890', '#f2f0ea', 'a green ornate corner shophouse of two bays at the west corner of Lorong 34, with arched windows and pilasters', [sCorner]),
  // South side, Lorong 34 to Lorong 36, west to east.
  shophouse('395021652', 15, '#ece4c8', '#8a8c8e', 'a cream ornate corner shophouse with arched windows and pilasters at the east corner of Lorong 34', [sCorner, sArcade]),
  ...[['395021658', 16], ['395021720', 17], ['395021728', 18], ['395021667', 19], ['395021686', 20], ['395021693', 21], ['395021663', 22], ['395021699', 23]]
    .map(([w, n]) => shophouse(w, n, '#f2f0ea', '#8a8c8e', 'a white shophouse with grey louvred windows over a five-foot way on columns', [sArcade, sEast],
      [plain('arcade column', [r2(W(w) - .5), r2(W(w) - .1)], [0, 3.6], '#f2f0ea', .006, .01)])),
  shophouse('395021703', 24, '#e8e8e4', '#8a8c8e', 'a grey and white shophouse over a hair salon, at the east end of the row by Lorong 36', [sEast], [plain('blank black board', [.4, 4.4], [3.0, 3.6], '#1e1e20', .05, .04)]),
];
export const geylang3136Frame = laneFrame, geylang3136Layout = laneLayout, geylang3136Upper = laneUpper, geylang3136Reviews = laneReviews, geylang3136Sides = laneSides;
