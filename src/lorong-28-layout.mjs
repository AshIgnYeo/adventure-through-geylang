// Lorong 28 from Geylang Road to Guillemard Road, from the Lorong 26 extract (the west side) and the Lorong 28 extract of
// 30 November 2026 (the east side), and KartaView's drive of 16 May 2023 down the lane (sequence 8344809, frames
// 2586-2621). The lane's west side keeps a row of ornate two-storey shophouses at its Geylang Road end; the rest of the
// lane is apartment blocks of the last twenty years, with a cluster of three-storey terrace houses on its east side.
// Every plot is photographed massing on its source outline, matched to the frames by its order along the lane, with
// openings placed by estimate and the row's colours read in the frames' order. Heights follow storey counts and carry
// about ±2 m, ±4 m for five storeys or more. Every building is unnamed for now, its boards drawn blank.
// See docs/lorong-28-brief.md.
import { way, laneFrame, laneLayout, laneUpper, laneReviews, laneSides } from './lane-house-layout.mjs';
import { kv } from './sims-avenue-north-layout.mjs';
import { grid, spread, floors, span, plain, r2 } from './lorong-25-layout.mjs';

const LANE = 'Lorong 28 Geylang';
const note = ' It is seen in KartaView\'s drive of 16 May 2023 (open question 84), which shows no party walls to place a frame by, so it is modelled as photographed massing on its source outline: colours, storeys, roofs and main features as photographed, with openings placed by estimate.';
// Each outline's front edge, its width and the front's distance from its street's centreline, measured from the outlines.
const EDGE = {'1157959770': [3, 5.64, 10.9], '1224749021': [9, 6.07, 12.7], '1224749022': [8, 3.91, 12.8], '1224772279': [5, 36.19, 13.0], '1224772284': [18, 70.24, 8.5], '394938192': [0, 21.78, 8.0], '394942320': [0, 14.12, 8.5], '394942321': [4, 60.22, 9.5], '394942323': [4, 6.03, 16.2], '394942325': [2, 14.03, 9.6], '394942326': [4, 5.34, 16.9], '394942327': [0, 41.21, 13.3], '394942329': [3, 6.9, 17.0], '394943218': [3, 7.94, 8.7], '394943219': [0, 6.75, 10.8], '394943220': [0, 5.63, 10.8], '394943221': [0, 7.08, 10.8], '394943222': [0, 5.49, 10.9], '394943223': [0, 5.87, 10.9], '394943224': [0, 5.96, 10.9], '394943225': [0, 6.74, 11.0], '394946099': [2, 3.6, 19.1], '394946102': [5, 3.05, 14.1], '394946103': [3, 3.38, 13.9], '394946106': [5, 6.44, 12.2], '394946108': [2, 3.24, 16.1], '763161974': [0, 26.75, 11.2], '985371996': [2, 5.75, 22.1]};
const volume = (name, u0, u1, from, to, colour, { back = .3, depth = 10, roof = '#9a9c98', windows = [], blocks = [] } = {}) =>
  ({ name, outline: [[u0, -back], [u1, -back], [u1, -back - depth], [u0, -back - depth]], from, to, colour, roof, windows, blocks });

const plot = ({ id, way: w, storeys, height = r2(storeys * 3.2 + .4), road = LANE, roof, colours, label, address, look, signs, frames, review, windows, blocks = [], upper, heldFlat }) => {
  const [front, W, d] = EDGE[w];
  return {
    id, buildingIds: [w], kind: 'unnamed', unnamed: true, frontEdge: front, reviewRoad: road,
    review: { distance: review ?? r2(d + 2.5), pitch: height > 14 ? 30 : 18 }, shellInset: .3, upperInset: .15, ceiling: .2, fiveFootWay: .02, height, roof: roof ?? { type: 'flat', colour: '#9a9c98' },
    colours: { trim: colours.wall, frame: '#2e3032', glass: '#3a4a56', back: '#3a3836', floor: '#a8a296', pier: colours.wall, ...colours },
    name: `${label} (May 2023 massing, occupant not identified)`, address,
    evidence: `KartaView panoramas of May 2023 show ${look}.${signs ? ' ' + signs : ''} Listings could not be checked (open question 84), so no name is given${signs ? ' and the lettering is not drawn' : ''}.${storeys > 1 ? ` Its height follows its ${storeys} storeys and carries about ±${storeys >= 5 ? 4 : 2} m.` : ''}` + note,
    sources: [way(w), ...frames.map(f => kv('8344809', f))],
    windows: windows ?? grid(spread(W, Math.max(1, Math.round((W - 1) / 3.2)), Math.min(1.5, W / 3)), floors(storeys - 1, 4.1, 3.2), 1.6), blocks,
    ...(upper ? { upper } : {}), ...(heldFlat ? { heldFlat: true } : {}),
  };
};
const W = w => EDGE[w][1];

// The west row of ornate two-storey shophouses south of No. 10, from Geylang Road southward. [way, wall, trim, shutters, look]
const ROW = [
  ['394943219', '#e8e4dc', '#c8c8c0', '#a8a8a0', 'wrapped in scaffolding and grey netting'],
  ['394943220', '#f2f0ea', '#5ab0c8', '#3a8ab0', 'white with light-blue pilasters and blue shutters, a bamboo blind over its five-foot way'],
  ['394943221', '#f2f0ea', '#e8e6e0', '#8a8e92', 'white with grey shutters'],
  ['1157959770', '#ece4d0', '#d8c8a8', '#6a4a32', 'cream with brown shutters, its upper floor half under netting'],
  ['394943222', '#f2f0ea', '#e8e6e0', '#f0eee8', 'white with white shutters and pierced balustrades'],
  ['394943223', '#c8e0c8', '#3a8a5a', '#2a6a4a', 'pale green with green pilasters and a date plaque reading 1927'],
  ['394943224', '#ece4d0', '#d8c8a8', '#6a4a32', 'cream with brown shutters and roundels'],
  ['394943225', '#f2f0ea', '#e8e6e0', '#3a6a4a', 'white with a dark green door'],
];

export const lorong28 = [
  // West side, Geylang Road to Guillemard Road.
  plot({ id: 'gr-510', way: '394943218', storeys: 2, height: 8.0, road: 'Geylang Road', roof: { type: 'hip', ridge: 10.4, colour: '#b4553d' }, colours: { wall: '#f2f0ea', frame: '#5ab0c8', glass: '#2e3438' }, frames: ['2586', '2589'],
    label: 'No. 510 Geylang Road, the Lorong 28 corner', address: '510 Geylang Road (the source tag), at the west corner of Lorong 28',
    look: 'a white two-storey corner house under a red tiled roof on the west corner of Geylang Road and Lorong 28, its windows framed in light blue',
    signs: 'Letters on its front read THE SUNFLOWER, as the source way names it.' }),
  plot({ id: 'l28-10', way: '763161974', storeys: 2, height: 8.6, roof: { type: 'gable', ridge: 10.8, ridgeDepth: .5, overhang: .4, colour: '#9a5a44' }, colours: { wall: '#f2f0ea', frame: '#3a8ab0', glass: '#2e3438' }, frames: ['2589', '2591', '2593'],
    label: 'No. 10 Lorong 28 Geylang', address: '10 Lorong 28 Geylang (the source tag)',
    look: 'a pair of ornate two-storey shophouses on the west side of Lorong 28, white with light-blue pilasters, festoons and blue shutters, their five-foot ways behind potted frangipani',
    windows: grid(spread(26.75, 8, 1.0), [5.0], 2.0, 2),
    blocks: [...spread(26.75, 8, 1.0).map(u => plain('blue shutters', u, [5.03, 6.97], '#3a8ab0', .04, .006)), ...spread(26.75, 5, .3, .1).map(u => plain('light-blue pilaster', u, [3.6, 8.2], '#5ab0c8', .04, .08)),
      plain('ornate cornice', [.01, 26.74], [8.0, 8.5], '#f2eee6', .1, .2)] }),
  ...ROW.map(([w, wall, trim, shutters, look], k) => plot({ id: `l28-row-${k + 1}`, way: w, storeys: 2, height: 8.6, roof: { type: 'gable', ridge: 10.8, ridgeDepth: .5, overhang: .4, colour: '#9a5a44' },
    colours: { wall, frame: '#4a4440', glass: '#2e3438' }, frames: ['2595', '2597', '2599', '2601'],
    label: `Lorong 28 Geylang, west side, shophouse ${k + 1} of the row`, address: 'West side of Lorong 28 Geylang',
    look: `the ${['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth'][k]} of a row of eight ornate two-storey shophouses on the west side of Lorong 28 south of No. 10, ${look}`,
    windows: [{ u: [r2(W(w) / 2 - 1.2), r2(W(w) / 2 - .2)], h: [5.0, 7.0], panes: 2, out: .02 }, { u: [r2(W(w) / 2 + .2), r2(W(w) / 2 + 1.2)], h: [5.0, 7.0], panes: 2, out: .02 }],
    blocks: [plain('painted facade', [.01, r2(W(w) - .01)], [3.6, 8.3], wall, .006, .01), ...[[.01, .25], [r2(W(w) - .25), r2(W(w) - .01)]].map(u => plain('pilaster', u, [3.6, 8.2], trim, .04, .08)),
      plain('closed louvred shutters', [r2(W(w) / 2 - 1.17), r2(W(w) / 2 - .23)], [5.03, 6.97], shutters, .04, .006), plain('closed louvred shutters', [r2(W(w) / 2 + .23), r2(W(w) / 2 + 1.17)], [5.03, 6.97], shutters, .04, .006),
      plain('ornate cornice', [.01, r2(W(w) - .01)], [8.0, 8.5], '#f2eee6', .1, .2), ...(k === 0 ? [plain('grey scaffold netting', [.05, r2(W(w) - .05)], [.2, 8.6], '#9a9a94', .6, .1)] : [])] })),
  plot({ id: 'l28-28', way: '394942327', storeys: 5, colours: { wall: '#f2f2ee', frame: '#5a5e60', glass: '#3a4a56' }, frames: ['2603', '2605'],
    label: 'No. 28 Lorong 28 Geylang', address: '28 Lorong 28 Geylang (the source tag)',
    look: 'a white apartment block of five storeys on the west side of Lorong 28, with glass-railed balconies over a car park entrance behind white slatted gates lettered melosa',
    signs: 'The gate reads melosa, as the source way names it.',
    blocks: [plain('white slatted gate', [.5, 40.7], [0, 2.2], '#e8e8e4', .8, .1), ...floors(4, 3.8, 3.2).map(b => plain('glass balcony rail', [1.0, 40.2], [r2(b), r2(b + 1.0)], '#a8c0c8', .5, .05))] }),
  ...[['394942326', '34', 'a white two-storey house under a red tiled canopy, behind a gate and a brick pier', 'A blue board over its five-foot way is lettered in Chinese.'],
    ['394942323', '36', 'a white two-storey house behind a gate, with a balcony over its porch'],
    ['394942329', '38', 'a white two-storey house behind a grey wall, with a red tiled porch roof']]
    .map(([w, number, look, signs]) => plot({ id: `l28-${number}`, way: w, storeys: 2, height: 6.8, roof: { type: 'hip', ridge: 9.0, colour: '#b4553d' }, colours: { wall: '#f2f0ea', frame: '#3a3836', glass: '#2e3438' }, frames: ['2607', '2609'],
      label: `No. ${number} Lorong 28 Geylang`, address: `${number} Lorong 28 Geylang (the source tag)`, look: `${look}, on the west side of Lorong 28`, signs })),
  plot({ id: 'l28-50', way: '1224772279', storeys: 8, colours: { wall: '#ecebe6', frame: '#5a5e60', glass: '#3a4a56' }, frames: ['2611', '2613'],
    label: 'No. 50 Lorong 28 Geylang', address: '50 Lorong 28 Geylang (the source tag)',
    look: 'a white and grey apartment block of about eight storeys on the west side of Lorong 28, its lower floors screened by a white lattice, over a car park entrance behind a grey wall',
    signs: 'The wall reads La Brisa, 50 Lor 28 Geylang, as the source way names it.',
    blocks: [plain('white lattice screen', [1.0, 35.2], [3.6, 9.6], '#f2f2ee', .3, .1), plain('grey wall', [.5, 35.7], [0, 1.8], '#6a6c70', .8, .2)] }),
  plot({ id: 'l28-54', way: '985371996', storeys: 2, height: 6.8, roof: { type: 'hip', ridge: 9.0, colour: '#b4553d' }, colours: { wall: '#ece8de', frame: '#3a3836', glass: '#2e3438' }, frames: ['2615'],
    label: 'Lorong 28 Geylang, west side, the house behind La Brisa', address: 'West side of Lorong 28 Geylang, behind a red brick gate',
    look: 'a small two-storey house set back on the west side of Lorong 28 behind a red brick gate, between La Brisa and the blocks at the Guillemard Road end' }),
  plot({ id: 'l28-333', way: '1224749022', storeys: 8, colours: { wall: '#d8dadc', frame: '#6a4a3a', glass: '#3a4a56' }, frames: ['2615', '2617'],
    label: 'No. 333 Guillemard Road, the Lorong 28 block', address: '333 Guillemard Road (the source tag), on the west side of Lorong 28',
    look: 'the narrow end of a grey apartment block of about eight storeys on the west side of Lorong 28, its windows in brown-framed bays',
    windows: grid([[.6, 3.3]], floors(7, 4.1, 3.2), 1.8, 2), blocks: [plain('brown bay frame', [.4, 3.5], [3.8, 26.0], '#6a4a3a', .3, .3)] }),
  plot({ id: 'l28-335', way: '1224749021', storeys: 6, colours: { wall: '#d8dadc', frame: '#6a4a3a', glass: '#3a4a56' }, frames: ['2617', '2619'],
    label: 'No. 335 Guillemard Road, the Lorong 28 corner', address: '335 Guillemard Road (the source tag), at the west corner of Lorong 28',
    look: 'a grey apartment block of about six storeys on the west corner of Lorong 28 and Guillemard Road, its windows in brown-framed bays, behind a grey wall',
    windows: grid([[.6, 2.8], [3.3, 5.5]], floors(5, 4.1, 3.2), 1.8, 2), blocks: [plain('brown bay frame', [.4, 5.7], [3.8, 19.4], '#6a4a3a', .3, .3)] }),
  // East side, Geylang Road to Guillemard Road.
  plot({ id: 'l28-corner-east', way: '394942320', storeys: 3, colours: { wall: '#ece4d0', frame: '#6a4a32', glass: '#2e3438' }, frames: ['2586', '2589', '2591'],
    label: 'Lorong 28 Geylang, the Geylang Road corner, east side', address: 'East corner of Lorong 28 and Geylang Road',
    look: 'a cream three-storey building with a curved corner on the east corner of Geylang Road and Lorong 28, its restaurants under long red awnings',
    signs: 'The boards read QUAN AN VIETNAM and name a Chinese kitchen.',
    blocks: [plain('red awning', [.3, 13.8], [2.5, 2.9], '#b8302a', .5, .9), plain('blank board', [.5, 13.6], [3.0, 3.6], '#6a4a32', .05, .04)] }),
  plot({ id: 'l28-1', way: '394942321', storeys: 8, colours: { wall: '#ece6d4', frame: '#5a5e60', glass: '#3a4a56' }, frames: ['2591', '2593', '2595', '2597'],
    label: 'No. 1 Lorong 28 Geylang', address: '1 Lorong 28 Geylang (the source tag)',
    look: 'a long cream apartment block of about eight storeys on the east side of Lorong 28, its windows in grey frames between grey fins, over a car park entrance with a guardhouse behind a grey wall lettered ATRIUM',
    signs: 'The wall reads ATRIUM; the source way is named Atrium Residences.',
    blocks: [...spread(60.22, 10, .3, 2.0).map(u => plain('grey fin', u, [3.6, 26.0], '#7a7c80', .4, .3)), plain('grey wall', [.5, 59.7], [0, 2.0], '#6a6c70', .8, .2)] }),
  plot({ id: 'l28-edenz-suites', way: '394942325', storeys: 7, colours: { wall: '#ecebe6', frame: '#5a5e60', glass: '#3a4a56' }, frames: ['2599', '2601'],
    label: 'Lorong 28 Geylang, east side, the suites', address: 'East side of Lorong 28 Geylang',
    look: 'a white and grey apartment block of about seven storeys on the east side of Lorong 28, with glass-railed balconies and a timber screen, over a car park entrance behind white slatted gates',
    signs: 'A plaque reads edenz suites, as the source way names it.',
    blocks: [plain('white slatted gate', [.5, 13.5], [0, 1.8], '#e8e8e4', .8, .1), ...floors(6, 3.8, 3.2).map(b => plain('glass balcony rail', [1.0, 13.0], [r2(b), r2(b + 1.0)], '#a8c0c8', .5, .05))] }),
  ...[['394946102', '29', '#f2f0ea'], ['394946103', '29A', '#f2f0ea'], ['394946106', '29B', '#e8f0e8'], ['394946099', '31', '#f2f0ea'], ['394946108', '31A', '#f2f0ea']]
    .map(([w, number, wall]) => plot({ id: `l28-${number.toLowerCase()}`, way: w, storeys: 3, height: 10.0, roof: { type: 'hip', ridge: 11.6, colour: '#b4553d' }, colours: { wall, frame: '#3a6a4a', glass: '#2e3438' }, frames: ['2603', '2605', '2607'],
      label: `No. ${number} Lorong 28 Geylang`, address: `${number} Lorong 28 Geylang (the source tag)`,
      look: `No. ${number} in a cluster of three-storey terrace houses set back on the east side of Lorong 28, white with green-framed windows under red tiled eaves, behind gates and car porches`,
      windows: [{ u: [.4, r2(W(w) - .4)], h: [4.2, 5.8], panes: 2, out: .02 }, { u: [.4, r2(W(w) - .4)], h: [7.4, 9.0], panes: 2, out: .02 }] })),
  plot({ id: 'l28-guillemard-edge', way: '1224772284', storeys: 8, colours: { wall: '#9ea2a8', frame: '#3a3c3e', glass: '#3a4a56' }, frames: ['2607', '2609', '2611', '2613', '2615'],
    label: 'Lorong 28 Geylang, east side, the long block', address: 'East side of Lorong 28 Geylang, south of the terrace houses',
    look: 'a long grey and white apartment block of about eight storeys on the east side of Lorong 28, with glass-railed balconies, behind a wall striped in grey and white and a white picket fence',
    signs: 'A wall at its Lorong 30 end reads GUILLEMARD EDGE, as the source way names it.',
    blocks: [plain('striped grey wall', [.5, 69.7], [0, 1.8], '#a8aaac', .8, .2), ...floors(7, 3.8, 3.2).map(b => plain('glass balcony rail', [1.0, 69.2], [r2(b), r2(b + 1.0)], '#a8c0c8', .5, .05))] }),
  plot({ id: 'l28-343', way: '394938192', storeys: 6, colours: { wall: '#9ea2a8', frame: '#3a3c3e', glass: '#3a4a56' }, frames: ['2619', '2621'],
    label: 'No. 343 Guillemard Road, the Lorong 28 corner', address: '343 Guillemard Road (the source tag), at the east corner of Lorong 28',
    look: 'a grey apartment block of about six storeys on the east corner of Lorong 28 and Guillemard Road, with deep glass-railed balconies over a garden behind a grey wall',
    signs: 'The source way is named Cassia Edge.',
    blocks: floors(5, 3.8, 3.2).map(b => plain('glass balcony rail', [1.0, 20.8], [r2(b), r2(b + 1.0)], '#a8c0c8', .5, .05)) }),
];
export const lorong28Frame = laneFrame, lorong28Layout = laneLayout, lorong28Upper = laneUpper, lorong28Reviews = laneReviews, lorong28Sides = laneSides;
