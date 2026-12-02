// Lorong 34 from Guillemard Road to Geylang Road, both sides, from the Lorong 32 extract and the Geylang Road extract east
// of Lorong 31 of 2 December 2026, and KartaView's drive of 18 May 2023 north up the lane (sequence 8344889, frames
// 1804-1833 and 1918-1932). The west side is a large plot behind a green fence at its south end, Geylang Heritage, and a
// run of narrow pre-war two-storey terrace houses near Geylang Road; the east side has a corner house at Guillemard Road,
// two apartment blocks, small older houses and a run of narrow apartment houses of about four storeys near Geylang Road.
// Every plot is photographed massing on its source outline, matched to the frames by its position along the lane, with
// openings placed by estimate. The terrace and apartment houses near Geylang Road are 3-6 m wide and were passed quickly,
// so their colours are taken from the run as a whole. Heights follow storey counts and carry about ±2 m, ±4 m for five
// storeys or more. Every building is unnamed for now, its boards drawn blank. See docs/lorong-34-brief.md.
import { way, laneFrame, laneLayout, laneUpper, laneReviews, laneSides } from './lane-house-layout.mjs';
import { kv } from './sims-avenue-north-layout.mjs';
import { grid, spread, floors, plain, r2 } from './lorong-25-layout.mjs';

const LANE = 'Lorong 34 Geylang', SEQ = '8344889';
const note = ' It is seen in KartaView\'s drive of 18 May 2023 up the lane (open question 84), which shows no party walls to place a frame by, so it is modelled as photographed massing on its source outline: colours, storeys, roofs and main features as photographed, with openings placed by estimate.';
// Each outline's front edge, its width and the front's distance from the lane's centreline, measured from the outlines.
const EDGE = { '395023055': [1, 5.04, 8.9], '395023048': [1, 3.42, 9.0], '395023066': [1, 4.21, 9.1], '395023052': [0, 2.95, 8.9], '395023069': [0, 4.66, 9.0], '395023043': [0, 6.01, 9.2],
  '395023041': [1, 5.15, 9.2], '395023062': [0, 4.8, 9.3], '395023064': [0, 15.54, 9.7], '395023056': [1, 9.11, 10.9], '395025598': [0, 35.52, 7.3], '395025597': [9, 8.28, 11.6],
  '395023063': [0, 4.35, 8.9], '395023060': [1, 4.15, 8.9], '395023054': [1, 3.59, 8.9], '395023050': [0, 4.97, 8.2], '395023039': [1, 16.61, 8.4], '395023058': [0, 5.64, 8.1],
  '395023036': [0, 3.82, 7.9], '395023061': [0, 4.25, 7.7], '395023051': [1, 5.19, 8.1], '395023033': [1, 5.26, 8.0], '395023059': [1, 3.74, 7.8], '395025767': [1, 10.1, 7.9],
  '395025734': [0, 23.46, 7.9], '395025746': [1, 5.54, 7.6], '395025736': [0, 4.36, 7.6], '395025756': [0, 10.41, 7.4], '395025740': [1, 8.11, 7.2], '395025753': [2, 12.4, 7.1],
  '395025751': [2, 34.33, 6.6], '395025759': [2, 21.08, 3.8] };
const W = w => EDGE[w][1];

const plot = ({ id, way: w, storeys, height = r2(storeys * 3.2 + .4), roof, colours, label, address, side, look, signs, frames, windows, blocks = [], heldFlat }) => {
  const [front, Wd, d] = EDGE[w];
  return {
    id, buildingIds: [w], kind: 'unnamed', unnamed: true, frontEdge: front, reviewRoad: LANE,
    review: { distance: r2(d + 2.5), pitch: height > 14 ? 30 : 18 },
    shellInset: .3, upperInset: .15, ceiling: .2, fiveFootWay: .02, height, roof: roof ?? { type: 'flat', colour: '#9a9c98' },
    colours: { trim: colours.wall, frame: '#2e3032', glass: '#3a4a56', back: '#3a3836', floor: '#a8a296', pier: colours.wall, ...colours },
    name: `${label} (May 2023 massing, occupant not identified)`, address: address ?? `${side[0].toUpperCase() + side.slice(1)} side of Lorong 34`,
    evidence: `KartaView panoramas of May 2023 show ${look} on the ${side} side of Lorong 34.${signs ? ' ' + signs : ''} Listings could not be checked (open question 84), so no name is given${signs ? ' and the lettering is not drawn' : ''}.${storeys > 1 ? ` Its height follows its ${storeys} storeys and carries about ±${storeys >= 5 ? 4 : 2} m.` : ''}` + note,
    sources: [way(w), ...frames.map(f => kv(SEQ, f))],
    windows: windows ?? grid(spread(Wd, Math.max(1, Math.round((Wd - 1) / 3.2)), Math.min(1.5, Wd / 3)), floors(storeys - 1, 4.1, 3.2), 1.6), blocks,
    ...(heldFlat ? { heldFlat: true } : {}),
  };
};
const tiles = (ridge, colour = '#a85a3e') => ({ type: 'hip', ridge, colour });
const numbered = n => ({ label: `No. ${n} Lorong 34 Geylang`, address: `${n} Lorong 34 Geylang (the source tag)` });
// A narrow pre-war two-storey terrace house on the west side: an arched upper window over a door, under a red tiled roof.
const prewar = (w, k, wall) => plot({ id: `l34-prewar-${k}`, way: w, storeys: 2, height: 7.6, roof: tiles(9.6), colours: { wall, frame: '#4a6a5a', glass: '#2e3438' }, side: 'west', frames: ['1824', '1827'],
  label: 'Lorong 34 Geylang, a pre-war terrace house', look: `a narrow ${wall === '#f2f0ea' ? 'white' : 'cream'} pre-war two-storey terrace house with an arched upper window under a red tiled roof, one of a run of such houses near Geylang Road`,
  signs: k === 7 ? 'The source way names it Pre-War Double Storey Terrace Houses.' : undefined,
  windows: [{ u: [.4, r2(W(w) - .4)], h: [4.4, 6.4], panes: W(w) > 4 ? 2 : 1, out: .02 }], blocks: [plain('door', [.4, r2(Math.min(1.6, W(w) - .4))], [0, 2.6], '#5a4a3a', .006, .01)] });
// A narrow apartment house of about four storeys on the east side, near Geylang Road.
const narrow = (w, k, wall, frame) => plot({ id: `l34-house-${k}`, way: w, storeys: 4, colours: { wall, frame, glass: '#3a4a56' }, side: 'east', frames: ['1819', '1824', '1827'],
  label: 'Lorong 34 Geylang, a narrow apartment house', look: `a narrow ${wall === '#8a5a44' ? 'brown' : wall === '#f2f0ea' ? 'white' : 'cream'} apartment house of about four storeys with framed windows, one of a run near Geylang Road`,
  windows: grid([[.4, r2(W(w) - .4)]], floors(3, 4.1, 3.2), 1.6) });

export const lorong34 = [
  // West side, Guillemard Road to Geylang Road.
  plot({ id: 'l34-50', way: '395025597', storeys: 5, colours: { wall: '#f2f2ee', frame: '#2e8a6a', glass: '#3a4a56' }, side: 'west', frames: ['1918', '1920', '1922'], ...numbered(50),
    look: 'a white block of five storeys with green bands and eaves, standing in grounds of old trees and a single-storey house under a red tiled roof, behind a green-painted fence and gate',
    blocks: [plain('green fence', [.2, 8.1], [0, 2.0], '#2e9a7a', 2.0, .3)] }),
  plot({ id: 'l34-34', way: '395025598', storeys: 7, colours: { wall: '#dcdcd8', frame: '#3a3c3e', glass: '#3a4a56' }, side: 'west', frames: ['1924', '1816'], ...numbered(34),
    look: 'a grey and white apartment block of about seven storeys behind a garden and a gate numbered 34', signs: 'A sign by the gate reads Geylang Heritage, as the source way names it.' }),
  plot({ id: 'l34-three-storey', way: '395023056', storeys: 3, roof: tiles(11.4), colours: { wall: '#ece4cc', frame: '#3a3836', glass: '#2e3438' }, side: 'west', frames: ['1819'],
    label: 'Lorong 34 Geylang, the three-storey house', look: 'a cream three-storey house under a red tiled roof behind a garden, south of the pre-war terrace houses' }),
  plot({ id: 'l34-cream-block', way: '395023064', storeys: 6, colours: { wall: '#ece4cc', frame: '#3a3836', glass: '#3a4a56' }, side: 'west', frames: ['1819', '1824'],
    label: 'Lorong 34 Geylang, the cream apartment block', look: 'a cream apartment block of about six storeys with balconies over black and gold gates, among the pre-war terrace houses',
    blocks: [plain('black and gold gate', [.6, 8.0], [0, 1.8], '#2a2a2c', .5, .1)] }),
  ...[['395023062', '#f2f0ea'], ['395023041', '#ece4cc'], ['395023043', '#f2f0ea'], ['395023069', '#ece4cc'], ['395023052', '#f2f0ea'], ['395023066', '#ece4cc'], ['395023048', '#f2f0ea'], ['395023055', '#ece4cc']]
    .map(([w, wall], k) => prewar(w, k + 6, wall)),
  // East side, Guillemard Road to Geylang Road.
  plot({ id: 'l34-guillemard-corner', way: '395025759', storeys: 3, heldFlat: true, colours: { wall: '#ece4cc', frame: '#2e8a5a', glass: '#2e3438' }, side: 'east', frames: ['1804'],
    label: 'Lorong 34 Geylang, the corner house at Guillemard Road', look: 'a cream three-storey corner house with green shutters over a shop under a blue awning, at the corner of Guillemard Road',
    blocks: [plain('blue awning', [.4, 20.6], [2.6, 3.0], '#2a5aa8', .006, .01)] }),
  plot({ id: 'l34-51', way: '395025751', storeys: 5, colours: { wall: '#ecebe6', frame: '#3a3c3e', glass: '#3a4a56' }, side: 'east', frames: ['1918'], ...numbered(51),
    look: 'a white and grey apartment block of about five storeys behind a white wall and gate', signs: 'A plaque by the gate names it, at No. 51 Lorong 34 Geylang; the source way names it Central Meadows.',
    blocks: [plain('white wall', [.2, 34.1], [0, 1.6], '#f2f2ee', 1.0, .2)] }),
  plot({ id: 'l34-45', way: '395025753', storeys: 5, colours: { wall: '#8a8c8e', frame: '#3a3c3e', glass: '#3a4048' }, side: 'east', frames: ['1920', '1922'], ...numbered(45),
    look: 'a grey modern apartment block of about five storeys with balconies screened by terracotta slats, behind a grey panelled wall', signs: 'The source way names it Prime Edge.',
    blocks: [...floors(4, 4.1, 3.2).map(h => plain('terracotta slats', [.4, 12.0], [r2(h - .4), r2(h + .6)], '#b8584a', .3, .4)), plain('grey panelled wall', [.2, 12.2], [0, 1.8], '#5a5c5e', 1.0, .2)] }),
  plot({ id: 'l34-small-house', way: '395025740', storeys: 1, height: 4.0, roof: tiles(6.2), colours: { wall: '#ece4cc', frame: '#5a3a2a', glass: '#2e3438' }, side: 'east', frames: ['1922'],
    label: 'Lorong 34 Geylang, the small old house', look: 'a small cream single-storey house with a grilled window and door under a red tiled roof', windows: [{ u: [.8, 3.4], h: [1.0, 2.4], panes: 2, out: .02 }] }),
  plot({ id: 'l34-grey-block', way: '395025756', storeys: 4, colours: { wall: '#7a7c80', frame: '#3a3c3e', glass: '#3a4048' }, side: 'east', frames: ['1922'],
    label: 'Lorong 34 Geylang, the grey block', look: 'a grey modern block of about four storeys behind a dark grey wall', blocks: [plain('dark grey wall', [.2, 10.2], [0, 1.8], '#4a4c4e', 1.0, .2)] }),
  plot({ id: 'l34-35', way: '395025736', storeys: 3, colours: { wall: '#f2f2ee', frame: '#3a3c3e', glass: '#3a4a56' }, side: 'east', frames: ['1924'], ...numbered(35),
    look: 'a white and grey three-storey house with glass doors under a canopy, lettered 35', blocks: [plain('canopy', [.2, 4.2], [3.0, 3.3], '#5a5c5e', .8, 1.2)] }),
  plot({ id: 'l34-33', way: '395025746', storeys: 3, colours: { wall: '#b06048', frame: '#f2f0ea', glass: '#2e3438' }, side: 'east', frames: ['1924'], ...numbered(33),
    look: 'an old three-storey house faced in brick-red, with white-framed windows over a grilled ground floor' }),
  plot({ id: 'l34-31', way: '395025734', storeys: 2, height: 7.6, colours: { wall: '#f2f0ea', frame: '#3a3836', glass: '#2e3438' }, side: 'east', frames: ['1816'], ...numbered(31),
    look: 'a white two-storey building with a grilled upper floor over an open ground floor on piers' }),
  plot({ id: 'l34-29', way: '395025767', storeys: 2, height: 7.6, roof: tiles(9.6), colours: { wall: '#d8b060', frame: '#3a3836', glass: '#2e3438' }, side: 'east', frames: ['1819'], ...numbered(29),
    look: 'an ochre two-storey building under a red tiled roof' }),
  ...[['395023059', '#ece4cc', '#3a3836'], ['395023061', '#8a5a44', '#f2f0ea'], ['395023036', '#ece4cc', '#3a3836'], ['395023033', '#f2f0ea', '#a8483e'], ['395023058', '#ece4cc', '#3a3836'], ['395023051', '#8a5a44', '#f2f0ea'],
    ['395023050', '#ece4cc', '#3a3836'], ['395023054', '#f2f0ea', '#3a3836'], ['395023063', '#ece4cc', '#3a3836'], ['395023060', '#f2f0ea', '#3a3836']].map(([w, wall, frame], k) => narrow(w, k + 1, wall, frame)),
  plot({ id: 'l34-lodge', way: '395023039', storeys: 1, height: 4.0, roof: tiles(6.4), colours: { wall: '#f2f0ea', frame: '#3a3836', glass: '#2e3438' }, side: 'east', frames: ['1827'],
    label: 'Lorong 34 Geylang, the white single-storey house', look: 'a white single-storey house with a grilled window and door among the narrow apartment houses near Geylang Road',
    signs: 'The source way names it Sunflower Lodge.', windows: [{ u: [2.0, 6.0], h: [1.0, 2.4], panes: 2, out: .02 }] }),
];
export const lorong34Frame = laneFrame, lorong34Layout = laneLayout, lorong34Upper = laneUpper, lorong34Reviews = laneReviews, lorong34Sides = laneSides;
