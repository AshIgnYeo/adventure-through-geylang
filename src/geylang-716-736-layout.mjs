// Geylang Road from No. 716 to No. 736 on the south side, and east of Lorong 41 on the north side, from the Geylang Road
// extract of 2 December 2026 east of Lorong 42 and KartaView's drive of 16 May 2023 west along Geylang Road (sequence
// 8344809, frames 474-479). The south side is a white terrace of two-storey shophouses with louvred windows, used as
// academies and showrooms, ending in a pink corner house; the north side east of Lorong 41 is a row of ornate two-storey
// shophouses in green, yellow, blue and pink with tall shuttered windows, with Hock Kee House at its east end. Every plot
// is photographed massing on its source outline, matched to the frames by its position along the road, with openings
// placed by estimate. Heights follow storey counts and carry about ±2 m. Every building is unnamed for now, its boards
// drawn blank. See docs/geylang-716-736-brief.md.
import { way, laneFrame, laneLayout, laneUpper, laneReviews, laneSides } from './lane-house-layout.mjs';
import { kv } from './sims-avenue-north-layout.mjs';
import { grid, spread, plain, r2 } from './lorong-25-layout.mjs';

const ROAD = 'Geylang Road', SEQ = '8344809';
const note = ' It is seen in KartaView\'s drive of 16 May 2023 along Geylang Road (open question 84), which shows no party walls to place a frame by, so it is modelled as photographed massing on its source outline: colours, storeys, roofs and main features as photographed, with openings placed by estimate.';
// Each outline's front edge, its width and the front's distance from Geylang Road's centreline, measured from the outlines.
const EDGE = { '395021651': [0, 5.56, 9.8], '395021743': [1, 5.27, 9.8], '395021706': [0, 4.95, 9.8], '395021739': [1, 5.27, 9.8], '395021734': [0, 5.06, 9.8], '395021666': [1, 4.81, 9.9],
  '395021727': [0, 4.7, 9.9], '395021719': [1, 5.47, 9.9], '395021700': [0, 5.34, 9.9], '395021696': [0, 6.0, 10.0], '395021648': [0, 5.99, 10.1],
  '454444285': [2, 49.77, 12.3], '454444287': [3, 50.56, 27.0], '454444284': [4, 6.57, 14.4], '454444286': [2, 11.32, 32.1] };
const W = w => EDGE[w][1];
const tiled = h => ({ type: 'gable', ridge: r2(h + 2.2), ridgeDepth: .5, overhang: .4, colour: '#9a5a44' });

const plot = ({ id, w, height = 8.4, side, label, address, wall, frame = '#3a3836', look, signs, frames, noReview, windows, blocks = [] }) => {
  const [front, Wd, d] = EDGE[w];
  return {
    id, buildingIds: [w], kind: 'unnamed', unnamed: true, frontEdge: front, reviewRoad: ROAD, ...(noReview ? { noReview: true } : { review: { distance: r2(d + 2.5), pitch: 10 } }),
    shellInset: .3, upperInset: .15, ceiling: .2, fiveFootWay: .02, height, roof: tiled(height),
    colours: { wall, trim: wall, frame, glass: '#2e3438', back: '#3a3836', floor: '#a8a296', pier: wall },
    name: `${label} (May 2023 massing, occupant not identified)`, address,
    evidence: `KartaView panoramas of May 2023 show ${look} on the ${side} side of Geylang Road.${signs ? ' ' + signs : ''} Listings could not be checked (open question 84), so no name is given${signs ? ' and the lettering is not drawn' : ''}. Its height follows its 2 storeys and carries about ±2 m.` + note,
    sources: [way(w), ...frames.map(f => kv(SEQ, f))],
    windows: windows ?? [{ u: [.5, r2(Wd - .5)], h: [4.8, 6.8], panes: 2, out: .02 }], blocks,
  };
};
const shop = (w, n, wall, look, frames, extra = [], signs) => plot({ id: `gs-${n}`, w, side: 'south', wall, frames, label: `No. ${n} Geylang Road`, address: `${n} Geylang Road (the source tag)`, signs,
  look: `${look}, in the white terrace of two-storey shophouses from No. 716 to No. 736`,
  blocks: [plain('louvred windows', [.53, r2(W(w) - .53)], [4.83, 6.77], '#e8e4d8', .04, .006), plain('shopfront', [.4, r2(W(w) - .4)], [0, 3.0], '#3a3836', .006, .01), ...extra] });
const board = (w, colour) => plain('blank board', [.4, r2(W(w) - .4)], [3.1, 3.7], colour, .05, .04);

export const geylang716 = [
  // South side, west to east.
  shop('395021651', 716, '#f2f0ea', 'a white shophouse at the east end of the break after No. 714, over a shop with a white board', ['478', '479'], [board('395021651', '#f2f0ea')]),
  shop('395021743', 718, '#f2f0ea', 'a white shophouse over an appliance showroom', ['478'], [board('395021743', '#2a2a2c')]),
  shop('395021706', 720, '#f2f0ea', 'a white shophouse over an appliance showroom', ['478'], [board('395021706', '#2a2a2c')]),
  shop('395021739', 722, '#f2f0ea', 'a white shophouse over an office with a blue board', ['477'], [board('395021739', '#2a5aa8')]),
  shop('395021734', 724, '#f2f0ea', 'a white shophouse over a showroom', ['477']),
  ...[['395021666', 726], ['395021727', 728], ['395021719', 730]].map(([w, n]) => shop(w, n, '#f2f0ea', 'a white shophouse with louvred windows over an academy, its door picked out in lime green', ['475', '477'],
    [board(w, '#c0303a'), plain('lime green door', [1.4, 3.0], [0, 2.6], '#a8c830', .006, .01)], 'The boards name a tuition academy.')),
  shop('395021700', 732, '#f2f0ea', 'a white shophouse over an academy', ['475'], [board('395021700', '#c0303a')]),
  shop('395021696', 734, '#e8b0b4', 'a pink shophouse with red-framed windows', ['474', '475']),
  shop('395021648', 736, '#e8b0b4', 'a pink corner shophouse with a curved corner over a shop with a red front, at the west corner of the next lane', ['474'], [plain('red front', [.4, 5.6], [0, 3.0], '#c0303a', .006, .01)]),
  // North side, east of Lorong 41.
  plot({ id: 'gn-41-east', w: '454444285', side: 'north', label: 'Geylang Road, north side, the row east of Lorong 41', address: 'North side of Geylang Road, east of Lorong 41', wall: '#d8b888', frames: ['477', '475', '474'],
    look: 'a row of ornate two-storey shophouses east of Lorong 41, in green, yellow, blue, cream and pink, with tall shuttered windows over pubs and eating houses',
    signs: 'The boards name a pub and eating houses.',
    windows: grid(spread(49.77, 15, 1.2), [4.8], 2.0, 2),
    blocks: [plain('green house face', [6.0, 12.0], [3.6, 8.2], '#7a9a6a', .006, .01), plain('yellow house face', [12.2, 18.4], [3.6, 8.2], '#e8c860', .006, .01), plain('blue house face', [18.6, 24.6], [3.6, 8.2], '#7a8ab0', .006, .01),
      plain('pink house face', [36.0, 42.0], [3.6, 8.2], '#e8b0b4', .006, .01), plain('shopfronts', [.4, 49.4], [0, 3.0], '#3a3836', .006, .01)] }),
  plot({ id: 'gn-41-east-rear', w: '454444287', side: 'north', noReview: true, label: 'Geylang Road, north side, the building behind the row east of Lorong 41', address: 'North side of Geylang Road, east of Lorong 41', wall: '#d8b888', frames: ['475'],
    look: 'a two-storey building standing behind the row east of Lorong 41, out of sight of the road, taken to match it' }),
  plot({ id: 'gn-hock-kee', w: '454444284', side: 'north', label: 'Geylang Road, north side, the shophouse at the east end of the row', address: 'North side of Geylang Road, east of Lorong 41', wall: '#e8e0d0', frames: ['474'],
    look: 'an ornate two-storey shophouse with shuttered windows at the east end of the row east of Lorong 41', signs: 'The source way names it Hock Kee House.',
    blocks: [plain('shuttered windows', [.53, 6.04], [4.83, 6.77], '#7a6a5a', .04, .006)] }),
  plot({ id: 'gn-41-rear-east', w: '454444286', side: 'north', noReview: true, label: 'Geylang Road, north side, the building behind Hock Kee House', address: 'North side of Geylang Road, east of Lorong 41', wall: '#e8e0d0', frames: ['474'],
    look: 'a two-storey building standing behind Hock Kee House, out of sight of the road, taken to match it' }),
];
export const geylang716Frame = laneFrame, geylang716Layout = laneLayout, geylang716Upper = laneUpper, geylang716Reviews = laneReviews, geylang716Sides = laneSides;
