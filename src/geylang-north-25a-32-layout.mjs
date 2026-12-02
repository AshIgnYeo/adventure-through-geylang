// Geylang Road's north side from Lorong 25A to Lorong 32, with the south side between Lorong 30 and Lorong 32, from the
// Geylang Road north extract of 2 December 2026 and KartaView's drive of 15 May 2023 west along Geylang Road (sequence
// 8344585, frames 6403-6435). The north side runs from a Chinese temple and shophouses at Lorong 27, through rows of ornate shophouses to Lorong 29, to the mosque at
// No. 583 and shophouses on to Lorong 32; the south row is a two-storey red-brick arcade. Every plot is photographed
// massing on its source outline, matched to the frames by its position along the road, with openings placed by
// estimate. Heights follow storey counts and carry about ±2 m. Every building is unnamed for now, its boards drawn blank.
// See docs/geylang-north-25a-32-brief.md.
import { way, laneFrame, laneLayout, laneUpper, laneReviews, laneSides } from './lane-house-layout.mjs';
import { kv } from './sims-avenue-north-layout.mjs';
import { grid, spread, floors, span, plain, r2 } from './lorong-25-layout.mjs';

const ROAD = 'Geylang Road', SEQ = '8344585';
const note = ' It is seen in KartaView\'s drive of 15 May 2023 west along Geylang Road (open question 84), which shows no party walls to place a frame by, so it is modelled as photographed massing on its source outline: colours, storeys, roofs and main features as photographed, with openings placed by estimate.';
// Each outline's front edge, its width and the front's distance from Geylang Road's centreline, measured from the outlines.
const EDGE = { '454438303': [2, 31.79, 11.8], '454274720': [0, 12.85, 12.0], '454274718': [2, 13.86, 11.9], '454274717': [4, 53.76, 12.1], '454274715': [11, 40.33, 12.0],
  '454274713': [2, 12.42, 16.6], '454274712': [1, 17.0, 15.2], '454274710': [1, 8.68, 13.9], '454274730': [10, 8.99, 15.6], '454274728': [4, 13.64, 18.4], '454274733': [4, 13.11, 10.6],
  '454438277': [3, 55.81, 11.9], '395021697': [0, 5.69, 9.7], '395021698': [0, 4.58, 9.6], '395021680': [0, 5.3, 9.6], '395021660': [0, 5.07, 8.8], '395021744': [0, 6.79, 9.0], '395021687': [0, 12.06, 8.8] };
const volume = (name, u0, u1, from, to, colour, { back = .3, depth = 10, roof = '#9a9c98', windows = [], blocks = [] } = {}) =>
  ({ name, outline: [[u0, -back], [u1, -back], [u1, -back - depth], [u0, -back - depth]], from, to, colour, roof, windows, blocks });
const W = w => EDGE[w][1];
// Two shuttered windows per bay, for ornate two-storey shophouses: `bays` as [u0, u1] pairs.
const shutters = (bays, colour) => bays.flatMap(([a, b]) => { const c = (a + b) / 2; return [[r2(c - 1.15), r2(c - .2)], [r2(c + .2), r2(c + 1.15)]]; })
  .flatMap(u => [{ u, h: [5.0, 7.0], panes: 2, out: .02 }, plain('closed louvred shutters', [r2(u[0] + .03), r2(u[1] - .03)], [5.03, 6.97], colour, .04, .006)]);
const split = list => ({ windows: list.filter(x => x.panes), blocks: list.filter(x => !x.panes) });

const plot = ({ id, way: w, storeys, height = r2(storeys * 3.2 + .4), roof, colours, label, address, look, signs, frames, windows, blocks = [], upper }) => {
  const [front, Wd, d] = EDGE[w];
  return {
    id, buildingIds: [w], kind: 'unnamed', unnamed: true, frontEdge: front, reviewRoad: ROAD,
    // Every review stands just across the centreline, looking back over the carriageway.
    review: { distance: r2(d + 2.5), pitch: 10 },
    shellInset: .3, upperInset: .15, ceiling: .2, fiveFootWay: .02, height, roof: roof ?? { type: 'flat', colour: '#9a9c98' },
    colours: { trim: colours.wall, frame: '#2e3032', glass: '#3a4a56', back: '#3a3836', floor: '#a8a296', pier: colours.wall, ...colours },
    name: `${label} (May 2023 massing, occupant not identified)`, address,
    evidence: `KartaView panoramas of May 2023 show ${look}.${signs ? ' ' + signs : ''} Listings could not be checked (open question 84), so no name is given${signs ? ' and the lettering is not drawn' : ''}.${storeys > 1 ? ` Its height follows its ${storeys} storeys and carries about ±2 m.` : ''}` + note,
    sources: [way(w), ...frames.map(f => kv(SEQ, f))],
    windows: windows ?? grid(spread(Wd, Math.max(1, Math.round((Wd - 1) / 3.2)), Math.min(1.5, Wd / 3)), floors(storeys - 1, 4.1, 3.2), 1.6), blocks,
    ...(upper ? { upper } : {}),
  };
};
const tiled = { type: 'gable', ridge: 10.8, ridgeDepth: .5, overhang: .4, colour: '#9a5a44' };

const row1 = split(shutters([[12.2, 18.2], [18.4, 24.8], [25.0, 31.6]], '#6a4a32'));
const row2 = split(shutters([[.2, 6.4], [6.6, 12.7]], '#3a7a4a'));
const row3 = split(shutters([[.2, 6.8], [7.0, 13.7]], '#7a4a32'));
const row4 = split(shutters([[.2, 6.6], [6.8, 13.2], [13.4, 19.8], [20.0, 26.4], [26.6, 33.0], [33.2, 39.6], [39.8, 46.4], [46.6, 53.6]], '#f0eee8'));
const row5 = split(shutters([[.2, 6.6], [6.8, 13.2], [13.4, 19.8], [20.0, 26.4], [26.6, 33.0], [33.4, 40.1]], '#a8282a'));
const row7 = split(shutters([[.2, 8.4], [8.6, 16.8]], '#a8282a'));
const row11 = split(shutters([[.2, 6.6], [6.8, 13.2], [13.4, 19.8], [20.0, 26.4], [26.6, 33.0]], '#6a4a32'));

export const geylangNorth25a32 = [
  plot({ id: 'gn-temple-row', way: '454438303', storeys: 2, height: 8.6, roof: tiled, colours: { wall: '#ece6d8', frame: '#4a4440', glass: '#2e3438' }, frames: ['6431', '6433', '6435'],
    label: 'Geylang Road, north side, the temple and shophouses west of Lorong 27', address: 'North side of Geylang Road between Lorong 25A and Lorong 27',
    look: 'a small Chinese temple on the north side of Geylang Road west of Lorong 27, its red and orange front under green glazed eaves with a gold figure in a pavilion on its roof, then three ornate two-storey shophouses: a cream one with brown shutters over a gym, one with green shutters over a motor parts shop, and a grey-blue one at the Lorong 27 corner',
    signs: 'The boards read GYM and C.S.T.K. PTE LTD with a Castrol sign.',
    windows: row1.windows,
    blocks: [plain('red temple front', [.3, 11.7], [.05, 4.8], '#c0402a', .02, .04), plain('green glazed eaves', [0, 12.0], [4.8, 5.4], '#2e8a5a', .6, 1.2),
      plain('gold pavilion', [5.0, 7.0], [5.4, 10.2], '#d8a830', .3, .6), plain('grey-blue corner face', [25.0, 30.9], [.2, 8.4], '#9aaabc', .006, .01), ...row1.blocks] }),
  plot({ id: 'gn-salmon', way: '454274720', storeys: 2, height: 8.6, roof: tiled, colours: { wall: '#e09a7a', frame: '#3a7a4a', glass: '#2e3438' }, frames: ['6427', '6429'],
    label: 'Geylang Road, north side, the salmon shophouses east of Lorong 27', address: 'North side of Geylang Road, east corner of Lorong 27',
    look: 'a pair of ornate two-storey shophouses on the east corner of Lorong 27, salmon red with green louvred shutters under arched heads', ...row2 }),
  plot({ id: 'gn-cream-pair', way: '454274718', storeys: 2, height: 8.6, roof: tiled, colours: { wall: '#ece4d0', frame: '#4a4440', glass: '#2e3438' }, frames: ['6427'],
    label: 'Geylang Road, north side, the cream shophouses', address: 'North side of Geylang Road between Lorong 27 and Lorong 27A',
    look: 'a pair of two-storey shophouses on the north side of Geylang Road, cream with brown shutters over a shop under a red board', ...row3,
    blocks: [...row3.blocks, plain('blank red board', [6.8, 13.6], [3.0, 3.6], '#b8302a', .05, .04)] }),
  plot({ id: 'gn-row-27a', way: '454274717', storeys: 2, height: 8.6, roof: tiled, colours: { wall: '#ece6d8', frame: '#4a4440', glass: '#2e3438' }, frames: ['6423', '6425'],
    label: 'Geylang Road, north side, the row to Lorong 27A', address: 'North side of Geylang Road, west corner of Lorong 27A',
    look: 'a row of eight ornate two-storey shophouses on the north side of Geylang Road running to the west corner of Lorong 27A, in white and cream with white shutters, over a building supplier, a hair salon and a Buddhist goods shop, the corner house with red shutters and a red and gold board',
    signs: 'The boards read Hair Salon, UNICORN 1200 and name a Buddhist trading company.',
    windows: row4.windows, blocks: [...row4.blocks, plain('blank blue board', [.4, 6.4], [3.0, 3.6], '#2a5aa8', .05, .04), plain('blank black board', [6.8, 13.0], [3.0, 3.6], '#2a2a2c', .05, .04),
      plain('blank yellow board', [13.6, 19.6], [3.0, 3.6], '#e8c830', .05, .04), plain('red shutters', [46.8, 53.4], [5.03, 6.97], '#a8282a', .045, .006), plain('blank red board', [46.8, 53.4], [3.0, 3.6], '#a8282a', .05, .04)] }),
  plot({ id: 'gn-row-29', way: '454274715', storeys: 2, height: 8.6, roof: tiled, colours: { wall: '#ece4d4', frame: '#a8282a', glass: '#2e3438' }, frames: ['6419', '6421'],
    label: 'Geylang Road, north side, the row east of Lorong 27A', address: 'North side of Geylang Road between Lorong 27A and Lorong 29',
    look: 'a row of ornate two-storey shophouses on the north side of Geylang Road east of Lorong 27A, cream with red window frames under arched heads, over a minimart and an agency under green and blue boards, ending in a grey house with grey shutters over a showroom',
    signs: 'The boards read Chinastar Mart, MAID AGENCY, zyanya and name a medical institution.',
    windows: row5.windows, blocks: [...row5.blocks, plain('blank green board', [.4, 13.0], [3.0, 3.6], '#2e8a5a', .05, .04), plain('blank blue board', [13.6, 19.6], [3.0, 3.6], '#2a5aa8', .05, .04),
      plain('grey house face', [33.4, 40.2], [3.6, 8.4], '#a8aab0', .006, .01)] }),
  plot({ id: 'gn-glass', way: '454274713', storeys: 4, colours: { wall: '#d8dadc', frame: '#3a3c3e', glass: '#2a5a8a' }, frames: ['6419'],
    label: 'Geylang Road, north side, the glass building', address: 'North side of Geylang Road between Lorong 27A and Lorong 29',
    look: 'a modern building of four storeys on the north side of Geylang Road, its upper floors a curtain wall of blue glass over a white ground floor',
    windows: [], blocks: [plain('blue glass curtain wall', span(12.42), [3.6, 13.2], '#2a5a8a', .03, .02)] }),
  plot({ id: 'gn-arched', way: '454274712', storeys: 2, height: 8.6, roof: tiled, colours: { wall: '#f2f0ea', frame: '#a8282a', glass: '#2e3438' }, frames: ['6417'],
    label: 'Geylang Road, north side, the arched shophouses', address: 'North side of Geylang Road, west of Lorong 29',
    look: 'two ornate two-storey shophouses on the north side of Geylang Road west of Lorong 29: a white one with red-trimmed arches over a children\'s centre behind a white wall, and a cream one with red window frames over a pizza shop under a blue awning', ...row7,
    blocks: [...row7.blocks, plain('blue awning', [8.8, 16.6], [2.5, 2.9], '#2a4a9a', .5, .9)] }),
  plot({ id: 'gn-29-corner', way: '454274710', storeys: 3, colours: { wall: '#ecd8d4', frame: '#4a4440', glass: '#2e3438' }, frames: ['6415'],
    label: 'Geylang Road, north side, the Lorong 29 corner', address: 'North side of Geylang Road, west corner of Lorong 29',
    look: 'a pink and cream three-storey block on the west corner of Lorong 29 and Geylang Road, its long side down the lane hung with red and pink boards over eating houses',
    signs: 'The boards are numbered 29 and lettered in Chinese.',
    blocks: [plain('blank red board', [.4, 8.3], [3.0, 3.6], '#c0303a', .05, .04)] }),
  plot({ id: 'gn-yinchuan', way: '454274730', storeys: 4, colours: { wall: '#a8aaae', frame: '#3a3c3e', glass: '#3a4a56' }, frames: ['6413'],
    label: 'Geylang Road, north side, the grey building east of Lorong 29', address: 'North side of Geylang Road, east corner of Lorong 29',
    look: 'a grey modern building of four storeys on the east corner of Lorong 29, with ribbon windows over an eating house under a black awning, its tables spilling onto the forecourt',
    signs: 'The source way is named Yinchuan Building, and the next outline Swee Guan Hokkien Mee.',
    blocks: [plain('black awning', [.2, 8.8], [2.6, 3.0], '#1e1e20', .6, 1.2)] }),
  plot({ id: 'gn-583', way: '454274728', storeys: 2, height: 9.2, colours: { wall: '#ece4cc', frame: '#2e8a5a', glass: '#2a3a30', trim: '#2e8a5a' }, frames: ['6409', '6411'],
    label: 'No. 583 Geylang Road, the mosque', address: '583 Geylang Road (the source tag)',
    look: 'a cream mosque of two storeys set back on the north side of Geylang Road, its parapet crenellated in green with small pointed finials, its windows set in green pointed arches with pierced panels, behind a green wall with a scalloped top and a green gateway',
    signs: 'The source way is named Masjid Khadijah.',
    windows: spread(13.64, 3, 1.2, 2.0).flatMap(u => [{ u, h: [5.6, 7.6], panes: 2, out: .02 }, { u, h: [1.4, 3.2], panes: 2, out: .02 }]),
    blocks: [...spread(13.64, 3, 1.4, 1.9).flatMap(u => [plain('green pointed arch', u, [7.6, 8.1], '#2e8a5a', .05, .1), plain('green pointed arch', u, [3.2, 3.7], '#2e8a5a', .05, .1)]),
      plain('green parapet band', span(13.64), [8.6, 9.0], '#2e8a5a', .05, .1), ...spread(13.64, 7, .3, .2).map(u => plain('green finial', u, [9.0, 10.0], '#2e8a5a', .05, .2)),
      plain('green scalloped wall', [.2, 13.4], [0, 1.6], '#2e8a5a', 3.0, .3)] }),
  plot({ id: 'gn-gate-house', way: '454274733', storeys: 3, roof: { type: 'hip', ridge: 12.6, colour: '#b4553d' }, colours: { wall: '#ece4cc', frame: '#4a4440', glass: '#2e3438' }, frames: ['6409'],
    label: 'Geylang Road, north side, the house beside the mosque gate', address: 'North side of Geylang Road, east of No. 583',
    look: 'a cream three-storey building under a red tiled roof on the north side of Geylang Road beside the mosque\'s green arched gateway, with a green wall along its front',
    blocks: [plain('green arched gateway', [.2, 3.2], [0, 4.2], '#2e8a5a', .4, .6), plain('green wall', [3.4, 12.9], [0, 1.4], '#2e8a5a', 1.5, .3)] }),
  plot({ id: 'gn-row-31', way: '454438277', storeys: 2, height: 8.6, roof: tiled, colours: { wall: '#ece6d8', frame: '#4a4440', glass: '#2e3438' }, frames: ['6405', '6407'],
    label: 'Geylang Road, north side, the row to Lorong 31', address: 'North side of Geylang Road between the mosque and Lorong 31',
    look: 'a row of ornate two-storey shophouses on the north side of Geylang Road east of the mosque, cream, white and blue with brown and white shutters, over a restaurant, a crab wholesaler and a blue shop numbered 597, then a cream three-storey block with louvred shutters over a bath and lighting shop, a furniture shop and a Buddhist association, and at the Lorong 31 corner a yellow two-storey shophouse with brown shutters over an eating house (seen from Lorong 31 in the drive of 16 May 2023, sequence 8344809, frames 1874-1878)',
    signs: 'The boards read Chunqiu, 595 Crab Wholesale Retail, LSK BATH & LIGHT PTE LTD and SHANGHAI POU SIN FURNITURE CO.',
    windows: row11.windows, blocks: [...row11.blocks, plain('blue house face', [20.0, 26.4], [3.6, 8.4], '#3a7ac0', .006, .01), plain('blank black board', [.4, 6.4], [3.0, 3.6], '#2a2a2c', .05, .04),
      plain('blank red board', [6.8, 13.0], [3.0, 3.6], '#c0303a', .05, .04), plain('yellow corner face', [49.0, 55.6], [.2, 8.4], '#e8b830', .006, .01),
      ...[[50.0, 51.8], [52.6, 54.4]].map(u => plain('brown shutters', u, [5.03, 6.97], '#6a4a32', .045, .006)), plain('grey awning', [49.2, 55.4], [2.6, 3.0], '#5a5c5e', .5, .9)],
    upper: [volume('three-storey block', 33.4, 48.6, 8.6, 11.8, '#ece6d4', { depth: 14, windows: grid(spread(15.2, 4, 1.4).map(u => [r2(u[0] + 33.4), r2(u[1] + 33.4)]), [9.4], 1.6, 2) })] }),
  // The south side between Lorong 30 and Lorong 32, east to west: a two-storey arcade of red brick under a red tiled roof.
  ...['395021687', '395021744', '395021660', '395021680', '395021698', '395021697'].map((w, k) => plot({ id: `gs-arcade-${k + 1}`, way: w, storeys: 2, height: 8.0,
    roof: { type: 'hip', ridge: 10.2, colour: '#b4553d' }, colours: { wall: '#ece4d8', frame: '#f2f0ea', glass: '#2e3438' }, frames: ['6407', '6409'],
    label: k === 0 ? 'No. 538 Geylang Road' : `Geylang Road, south side, the red-brick arcade, bay ${k + 1}`, address: k === 0 ? '538 Geylang Road (the source tag)' : 'South side of Geylang Road between Lorong 30 and Lorong 32',
    look: `${k === 0 ? 'the east end' : 'a bay'} of a long two-storey arcade on the south side of Geylang Road between Lorongs 30 and 32, its upper floor faced in red brick with white-shuttered windows under a red tiled roof, over a five-foot way on cream columns`,
    signs: k === 0 ? 'A board along the arcade reads UNICORN; the source way is named The Arizona.' : undefined,
    windows: [{ u: [.6, r2(W(w) - .6)], h: [4.6, 6.4], panes: W(w) > 8 ? 4 : 2, out: .02 }],
    blocks: [plain('red brick face', [.02, r2(W(w) - .02)], [4.2, 7.4], '#b05040', .006, .01), plain('cream column', [.02, .4], [0, 3.6], '#ece4d8', .3, .4)] })),
];
export const geylangNorth25a32Frame = laneFrame, geylangNorth25a32Layout = laneLayout, geylangNorth25a32Upper = laneUpper, geylangNorth25a32Reviews = laneReviews, geylangNorth25a32Sides = laneSides;
