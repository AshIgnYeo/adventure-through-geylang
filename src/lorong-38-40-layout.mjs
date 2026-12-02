// Lorongs 38 and 40 south of Geylang Road, from the Geylang Road extract east of Lorong 35 and the Lorong 40 extract of
// 2 December 2026, and KartaView's drive of 18 May 2023 (sequence 8344889): south down Lorong 40 (frames 1427-1453),
// west along its branch to Lorong 38 (frames 1534-1542) and north up Lorong 38 (frames 1557-1559). Lorong 38 has The
// Water Edge; the branch is lined on its north side by two-storey terrace houses and Park 1 Suites, with the river park
// to its south; Lorong 40 has small two-storey terrace houses on its east side near Geylang Road and apartment blocks
// further south. Every plot is photographed massing on its source outline, matched to the frames by its position, with
// openings placed by estimate. The small terrace houses were passed quickly, so their colours are taken from each run
// as a whole. Heights follow storey counts and carry about ±2 m, ±4 m for five storeys or more. Every building is
// unnamed for now, its boards drawn blank. See docs/lorong-38-40-brief.md.
import { way, laneFrame, laneLayout, laneUpper, laneReviews, laneSides } from './lane-house-layout.mjs';
import { kv } from './sims-avenue-north-layout.mjs';
import { grid, spread, floors, plain, r2 } from './lorong-25-layout.mjs';

const L38 = 'Lorong 38 Geylang', L40 = 'Lorong 40 Geylang', SEQ = '8344889';
const note = ' It is seen in KartaView\'s drive of 18 May 2023 (open question 84), which shows no party walls to place a frame by, so it is modelled as photographed massing on its source outline: colours, storeys, roofs and main features as photographed, with openings placed by estimate.';
// Each outline's front edge, its width and the front's distance from its lane's centreline, measured from the outlines.
const EDGE = { '395023044': [0, 64.08, 7.8], '395021673': [1, 6.43, 6.6], '395021738': [0, 6.45, 6.5], '395021675': [1, 6.46, 6.4], '395021679': [0, 6.45, 6.3], '395021650': [1, 6.4, 6.2],
  '395021656': [0, 26.59, 6.0], '395021722': [3, 6.45, 5.8], '395021678': [1, 6.48, 5.7], '395021649': [0, 6.46, 5.7], '395022877': [3, 5.22, 5.3], '395022865': [2, 5.41, 5.4],
  '395022876': [3, 5.09, 5.5], '395022873': [2, 5.74, 5.6], '395022880': [3, 5.16, 5.7], '395022878': [2, 5.27, 5.7], '395022870': [2, 5.04, 5.8], '395022874': [3, 5.79, 5.7],
  '395022872': [2, 5.24, 5.7], '395022879': [3, 4.67, 5.7], '395022871': [2, 4.5, 5.7], '395022869': [3, 6.15, 5.8], '395022875': [2, 5.93, 33.8], '395022867': [3, 5.59, 34.0],
  '395022866': [2, 5.37, 34.3], '395022864': [3, 6.09, 34.6], '395022868': [2, 7.57, 34.9], '1349744236': [97, 5.75, 11.7], '1158605235': [33, 6.62, 39.7], '1158605234': [25, 9.49, 13.2],
  '1158605233': [17, 27.75, 13.4], '1158605240': [10, 4.34, 12.7] };
const W = w => EDGE[w][1];

const plot = ({ id, way: w, storeys, height = r2(storeys * 3.2 + .4), road = L40, roof, colours, label, address, place, look, signs, frames, noReview, windows, blocks = [] }) => {
  const [front, Wd, d] = EDGE[w];
  return {
    id, buildingIds: [w], kind: 'unnamed', unnamed: true, frontEdge: front, reviewRoad: road,
    ...(noReview ? { noReview: true } : { review: { distance: r2(d + 2.5), pitch: height > 14 ? 30 : 18 } }),
    shellInset: .3, upperInset: .15, ceiling: .2, fiveFootWay: .02, height, roof: roof ?? { type: 'flat', colour: '#9a9c98' },
    colours: { trim: colours.wall, frame: '#2e3032', glass: '#3a4a56', back: '#3a3836', floor: '#a8a296', pier: colours.wall, ...colours },
    name: `${label} (May 2023 massing, occupant not identified)`, address: address ?? place,
    evidence: `KartaView panoramas of May 2023 show ${look}, ${place[0].toLowerCase() + place.slice(1)}.${signs ? ' ' + signs : ''} Listings could not be checked (open question 84), so no name is given${signs ? ' and the lettering is not drawn' : ''}.${storeys > 1 ? ` Its height follows its ${storeys} storeys and carries about ±${storeys >= 5 ? 4 : 2} m.` : ''}` + note,
    sources: [way(w), ...frames.map(f => kv(SEQ, f))],
    windows: windows ?? grid(spread(Wd, Math.max(1, Math.round((Wd - 1) / 3.2)), Math.min(1.5, Wd / 3)), floors(storeys - 1, 4.1, 3.2), 1.6), blocks,
    ...(d < 7 ? { heldFlat: true } : {}),
  };
};
const tiles = (ridge, colour = '#a85a3e') => ({ type: 'hip', ridge, colour });
const numbered = n => ({ label: `No. ${n} Lorong 40 Geylang`, address: `${n} Lorong 40 Geylang (the source tag)` });
const terrace = (w, id, wall, place, look, frames, extra = {}) => plot({ id, way: w, storeys: 2, height: 7.2, roof: tiles(9.2), colours: { wall, frame: '#3a3836', glass: '#2e3438' }, place, frames,
  label: 'Lorong 40 Geylang, a terrace house', look, ...extra,
  windows: [{ u: [.5, r2(W(w) - .5)], h: [4.2, 5.8], panes: 2, out: .02 }], blocks: [plain('door', [.5, 1.8], [0, 2.4], '#4a4440', .006, .01)] });

export const lorong3840 = [
  plot({ id: 'l38-water-edge', way: '395023044', storeys: 8, road: L38, colours: { wall: '#f2f2ee', frame: '#3a3c3e', glass: '#3a4a56' }, place: 'West side of Lorong 38', frames: ['1557', '1559', '1542'],
    label: 'Lorong 38 Geylang, the white apartment block', look: 'a white apartment block of about eight storeys over a car park podium, behind trees', signs: 'The source way names it The Water Edge.' }),
  // The branch of Lorong 40, north side, west to east.
  ...[['395021673', 24], ['395021738', 22], ['395021675', 20], ['395021679', 18], ['395021650', 16]].map(([w, n]) => terrace(w, `l40-${n}`, n % 4 ? '#f2f0ea' : '#ece4cc', 'North side of Lorong 40\'s branch to Lorong 38',
    'a white two-storey terrace house under a red tiled roof, behind a gate, in the row facing the river park', ['1538', '1540'], numbered(n))),
  plot({ id: 'l40-8', way: '395021656', storeys: 5, colours: { wall: '#4a4c50', frame: '#2a2c2e', glass: '#3a4048' }, place: 'North side of Lorong 40\'s branch to Lorong 38', frames: ['1534', '1536'], ...numbered(8),
    look: 'a dark grey modern apartment block of five storeys over a ground floor striped in bright colours, facing the river park', signs: 'Lettering by its gate reads PK1 SUITES, as the source way names it Park 1 Suites.',
    blocks: [plain('striped ground floor', [.2, 26.4], [0, 3.6], '#e05a5a', .006, .01)] }),
  terrace('395021722', 'l40-6', '#f2f0ea', 'North side of Lorong 40\'s branch to Lorong 38', 'a white two-storey terrace house under a red tiled roof, behind a porch', ['1534'], numbered(6)),
  terrace('395021678', 'l40-4', '#ece4cc', 'North side of Lorong 40\'s branch to Lorong 38', 'a cream two-storey terrace house under a red tiled roof', ['1534', '1427'], numbered(4)),
  plot({ id: 'l40-2', way: '395021649', storeys: 1, height: 4.0, roof: tiles(6.2), colours: { wall: '#f2f0ea', frame: '#3a3836', glass: '#2e3438' }, place: 'At the corner of Lorong 40 and its branch', frames: ['1427'], ...numbered(2),
    look: 'a white single-storey house under a red tiled roof at the corner of Lorong 40 and its branch', windows: [{ u: [.6, 3.0], h: [1.0, 2.4], panes: 2, out: .02 }] }),
  // Lorong 40, east side, small terrace houses near Geylang Road, north to south.
  ...['395022877', '395022865', '395022876', '395022873', '395022880', '395022878', '395022870', '395022874', '395022872', '395022879', '395022871', '395022869']
    .map((w, k) => terrace(w, `l40-east-${k + 1}`, k % 3 === 1 ? '#ece4cc' : '#f2f0ea', 'East side of Lorong 40', 'a small white two-storey terrace house with arched upper windows, one of a run on the lane\'s east side near Geylang Road', ['1427', '1433', '1435'])),
  // The row behind them, east of the lane, facing away from it.
  ...['395022875', '395022867', '395022866', '395022864', '395022868'].map((w, k) => terrace(w, `l40-rear-${k + 1}`, '#f2f0ea', 'East of Lorong 40, behind the terrace houses',
    'a small two-storey terrace house in a row standing behind the terrace houses on the lane, out of sight of it, taken to match them', ['1427'], { noReview: true })),
  // Lorong 40, further south.
  plot({ id: 'l40-50', way: '1349744236', storeys: 8, colours: { wall: '#f2f2ee', frame: '#2e8a7a', glass: '#3a6a6a' }, place: 'West side of Lorong 40, south of its branch', frames: ['1441', '1446', '1453'], ...numbered(50),
    look: 'a white apartment block of about eight storeys with teal-glazed balconies, behind trees by the river park' }),
  plot({ id: 'l40-55', way: '1158605235', storeys: 8, noReview: true, colours: { wall: '#f2f2ee', frame: '#3a3c3e', glass: '#3a4a56' }, place: 'East side of Lorong 40, behind No. 53', frames: ['1441'], ...numbered(55),
    look: 'a white apartment block of about eight storeys standing behind No. 53, away from the lane' }),
  ...[['1158605234', 53, ['1441']], ['1158605233', 51, ['1441', '1446']], ['1158605240', 73, ['1453']]].map(([w, n, frames]) => plot({ id: `l40-${n}`, way: w, storeys: 8, colours: { wall: '#f2f2ee', frame: '#3a3c3e', glass: '#3a4a56' },
    place: 'East side of Lorong 40, south of Geylang Road', frames, ...numbered(n), look: 'a white apartment block of about eight storeys over a car park, behind a grey gate and wall',
    blocks: [plain('grey wall', [.2, r2(W(w) - .2)], [0, 1.6], '#6a6c6e', 1.0, .2)] })),
];
export const lorong3840Frame = laneFrame, lorong3840Layout = laneLayout, lorong3840Upper = laneUpper, lorong3840Reviews = laneReviews, lorong3840Sides = laneSides;
