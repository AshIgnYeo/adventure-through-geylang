// Lorong 32 from Geylang Road to Guillemard Road, both sides, from the Geylang Road extract east of Lorong 31 and the
// Lorong 32 extract of 2 December 2026, and KartaView's drive of 18 May 2023 south down the lane (sequence 8344889,
// frames 1758-1790). The west side runs from an orange-topped corner block past conserved two-storey terrace houses,
// apartment blocks and a site under scaffolding to a block behind a brick wall at Guillemard Road; the east side is
// apartment blocks, among them a pink one, with an old house in an overgrown garden. Every plot is photographed massing
// on its source outline, matched to the frames by its position along the lane, with openings placed by estimate.
// Heights follow storey counts and carry about ±2 m, ±4 m for five storeys or more. Every building is unnamed for now,
// its boards drawn blank. See docs/lorong-32-brief.md.
import { way, laneFrame, laneLayout, laneUpper, laneReviews, laneSides } from './lane-house-layout.mjs';
import { kv } from './sims-avenue-north-layout.mjs';
import { grid, spread, floors, plain, r2 } from './lorong-25-layout.mjs';

const LANE = 'Lorong 32 Geylang', SEQ = '8344889';
const note = ' It is seen in KartaView\'s drive of 18 May 2023 down the lane (open question 84), which shows no party walls to place a frame by, so it is modelled as photographed massing on its source outline: colours, storeys, roofs and main features as photographed, with openings placed by estimate.';
// Each outline's front edge, its width and the front's distance from the lane's centreline, measured from the outlines.
const EDGE = { '395019732': [3, 14.24, 5.3], '395019733': [3, 5.72, 5.4], '395019734': [2, 4.13, 5.5], '395019738': [2, 4.96, 5.6], '395019731': [3, 5.44, 5.7], '395019737': [2, 5.1, 5.8],
  '395019736': [3, 22.11, 6.5], '395019735': [0, 8.41, 4.6], '395019656': [1, 30.52, 5.4], '395019661': [2, 6.8, 6.1], '395019662': [3, 5.46, 6.3], '395019664': [2, 6.05, 6.6],
  '395019663': [2, 42.83, 7.2], '394938196': [0, 15.6, 15.8], '395023359': [1, 34.07, 16.3], '395023361': [1, 35.02, 34.1], '395024218': [3, 10.12, 10.4], '395024217': [3, 7.02, 36.4],
  '395024216': [0, 40.54, 17.9], '395023360': [3, 13.4, 9.9], '395023363': [2, 16.16, 31.9], '395023362': [2, 16.16, 11.6], '395023358': [0, 29.45, 7.8] };
const W = w => EDGE[w][1];

const plot = ({ id, way: w, storeys, height = r2(storeys * 3.2 + .4), roof, colours, label, address, side, look, signs, frames, noReview, windows, blocks = [] }) => {
  const [front, Wd, d] = EDGE[w];
  return {
    id, buildingIds: [w], kind: 'unnamed', unnamed: true, frontEdge: front, reviewRoad: LANE,
    ...(noReview ? { noReview: true } : { review: { distance: r2(d + 2.5), pitch: height > 14 ? 30 : 18 } }),
    shellInset: .3, upperInset: .15, ceiling: .2, fiveFootWay: .02, height, roof: roof ?? { type: 'flat', colour: '#9a9c98' },
    colours: { trim: colours.wall, frame: '#2e3032', glass: '#3a4a56', back: '#3a3836', floor: '#a8a296', pier: colours.wall, ...colours },
    name: `${label} (May 2023 massing, occupant not identified)`, address: address ?? `${side[0].toUpperCase() + side.slice(1)} side of Lorong 32`,
    evidence: `KartaView panoramas of May 2023 show ${look} on the ${side} side of Lorong 32.${signs ? ' ' + signs : ''} Listings could not be checked (open question 84), so no name is given${signs ? ' and the lettering is not drawn' : ''}.${storeys > 1 ? ` Its height follows its ${storeys} storeys and carries about ±${storeys >= 5 ? 4 : 2} m.` : ''}` + note,
    sources: [way(w), ...frames.map(f => kv(SEQ, f))],
    windows: windows ?? grid(spread(Wd, Math.max(1, Math.round((Wd - 1) / 3.2)), Math.min(1.5, Wd / 3)), floors(storeys - 1, 4.1, 3.2), 1.6), blocks,
    // The west side stands within about 6 m of the lane's centreline, so its faces are held flat.
    ...(d < 7 ? { heldFlat: true } : {}),
  };
};
const tiles = (ridge, colour = '#a85a3e') => ({ type: 'hip', ridge, colour });
const white = { wall: '#f2f2ee', frame: '#3a3c3e', glass: '#3a4a56' };
const numbered = (n) => ({ label: `No. ${n} Lorong 32 Geylang`, address: `${n} Lorong 32 Geylang (the source tag)` });
// A conserved two-storey terrace house: timber-shuttered upper windows over a door and window.
const terrace = (w, id, wall, look, frames, extra = {}) => plot({ id, way: w, storeys: 2, height: 7.6, roof: tiles(9.6), colours: { wall, frame: '#7a5a3a', glass: '#2e3438' }, side: 'west', frames,
  label: 'Lorong 32 Geylang, a conserved terrace house', look: `${look}, one of a row of conserved two-storey terrace houses`, ...extra,
  windows: [{ u: [.5, r2(W(w) - .5)], h: [4.2, 6.2], panes: 3, out: .02 }],
  blocks: [plain('timber shutters', [.53, r2(W(w) - .53)], [4.23, 6.17], '#c8b088', .006, .01), plain('door', [.6, 2.0], [0, 2.6], '#7a5a3a', .006, .01)] });

export const lorong32 = [
  // West side, Geylang Road to Guillemard Road.
  plot({ id: 'l32-6', way: '395019732', storeys: 3, colours: { wall: '#ece4d4', frame: '#3a3c3e', glass: '#2e3438' }, side: 'west', frames: ['1758'], ...numbered(6),
    look: 'a three-storey block with an orange-framed upper floor over a shop under a red tiled canopy',
    blocks: [plain('orange upper floor', [.2, 14.0], [7.0, 10.0], '#e0802e', .006, .01), plain('red tiled canopy', [.2, 14.0], [3.2, 3.6], '#a85a3e', .006, .01)] }),
  terrace('395019733', 'l32-terrace-1', '#f2f0ea', 'a white terrace house', ['1758', '1761']),
  terrace('395019734', 'l32-terrace-2', '#f2f0ea', 'a white terrace house', ['1761']),
  terrace('395019738', 'l32-terrace-3', '#f2f0ea', 'a white terrace house with timber shutters and decorative panels', ['1761']),
  terrace('395019731', 'l32-terrace-4', '#ece0c0', 'a cream terrace house with timber shutters and decorative panels', ['1761']),
  terrace('395019737', 'l32-14', '#ece0c0', 'a cream terrace house', ['1761', '1763'], numbered(14)),
  plot({ id: 'l32-20', way: '395019736', storeys: 5, colours: { wall: '#f2f2ee', frame: '#2a4a9a', glass: '#3a4a56' }, side: 'west', frames: ['1763'], ...numbered(20),
    look: 'a white apartment block of five storeys with blue-framed windows and planted balconies, behind a garden and a white gate', signs: 'The source way names it Centro Mans.' }),
  plot({ id: 'l32-scaffold', way: '395019735', storeys: 5, colours: { wall: '#3a6a9a', frame: '#3a3c3e', glass: '#3a4a56' }, side: 'west', frames: ['1766'], label: 'Lorong 32 Geylang, the block under scaffolding',
    look: 'a block of about five storeys under scaffolding and blue netting behind green hoardings, under construction in May 2023',
    windows: [], blocks: [plain('green hoarding', [.2, 8.2], [0, 2.4], '#2e7a4a', .006, .01)] }),
  plot({ id: 'l32-ness', way: '395019656', storeys: 6, colours: { wall: '#ecebe6', frame: '#4a4c4e', glass: '#3a4048' }, side: 'west', frames: ['1768', '1776'], label: 'Lorong 32 Geylang, the block with louvred screens',
    look: 'a white apartment block of about six storeys screened by panels of dark grey louvres, behind a white wall with a name plaque', signs: 'The plaque reads NESS.',
    blocks: [...spread(30.52, 6, 2.6).map(u => plain('grey louvre panel', u, [4.0, 19.0], '#5a5c5e', .006, .01)), plain('white wall', [.2, 30.3], [0, 1.6], '#f2f2ee', .006, .01)] }),
  ...[['395019661', 'l32-terrace-5'], ['395019662', 'l32-terrace-6'], ['395019664', 'l32-terrace-7']].map(([w, id]) => plot({ id, way: w, storeys: 2, height: 7.6, roof: tiles(9.6), colours: white, side: 'west', frames: ['1779'],
    label: 'Lorong 32 Geylang, a white terrace house', look: 'a white two-storey terrace house with louvred windows over a porch lined with potted plants',
    windows: [{ u: [.5, r2(W(w) - .5)], h: [4.2, 6.0], panes: 3, out: .02 }] })),
  plot({ id: 'l32-rezi', way: '395019663', storeys: 6, colours: { wall: '#ecebe6', frame: '#5a5c5e', glass: '#3a4a56' }, side: 'west', frames: ['1779', '1781', '1784'], label: 'Lorong 32 Geylang, the block with patterned screens',
    look: 'a white and grey apartment block of about six storeys faced in panels of patterned grey screens over a fenced car park', signs: 'A sign on its front and the source way name it Rezi 3Two.',
    blocks: spread(42.83, 8, 3.0).map(u => plain('patterned grey screen', u, [4.0, 19.0], '#8a8c8e', .006, .01)) }),
  plot({ id: 'l32-brick-wall', way: '394938196', storeys: 4, colours: white, side: 'west', frames: ['1788'], label: 'Lorong 32 Geylang, the block by Guillemard Road',
    look: 'a white apartment block of four storeys behind a red brick wall near Guillemard Road', blocks: [plain('red brick wall', [.2, 15.4], [0, 1.6], '#a8583e', 1.2, .3)] }),
  // East side, Geylang Road to Guillemard Road.
  plot({ id: 'l32-leshan', way: '395023359', storeys: 5, colours: { wall: '#b06048', frame: '#3a3c3e', glass: '#3a4048' }, side: 'east', frames: ['1758', '1761'], label: 'Lorong 32 Geylang, the red brick block',
    look: 'a modern block of about five storeys faced in red brick and grey, set back behind a gated forecourt', signs: 'The source way names it Leshan Gardens.' }),
  plot({ id: 'l32-leshan-rear', way: '395023361', storeys: 5, noReview: true, colours: { wall: '#b06048', frame: '#3a3c3e', glass: '#3a4048' }, side: 'east', frames: ['1758'], label: 'Lorong 32 Geylang, the red brick block\'s rear block',
    look: 'the rear block of the red brick block, standing behind it away from the lane, taken to match it' }),
  plot({ id: 'l32-bluwel', way: '395024218', storeys: 7, colours: white, side: 'east', frames: ['1761'], label: 'Lorong 32 Geylang, the white block',
    look: 'a white apartment block of about seven storeys beside a vacant lot', signs: 'The source way names it Bluwel.' }),
  plot({ id: 'l32-bungalow', way: '395024217', storeys: 1, height: 3.8, noReview: true, roof: tiles(6.0), colours: { wall: '#ece4d4', frame: '#3a3836', glass: '#2e3438' }, side: 'east', frames: ['1761'],
    label: 'Lorong 32 Geylang, the old bungalow', look: 'a single-storey bungalow under a red tiled roof at the back of a vacant lot behind a gate' }),
  plot({ id: 'l32-old-house', way: '395024216', storeys: 2, height: 7.2, roof: tiles(9.4), colours: { wall: '#ece4d4', frame: '#5a3a2a', glass: '#2e3438' }, side: 'east', frames: ['1763', '1766'],
    label: 'Lorong 32 Geylang, the old house in an overgrown garden', look: 'an old two-storey house under a red tiled roof in an overgrown garden, behind blue hoardings and a gate',
    windows: grid(spread(40.54, 8, 1.6), [4.2], 1.6, 2) }),
  plot({ id: 'l32-39', way: '395023360', storeys: 6, colours: { wall: '#ecebe6', frame: '#3a3c3e', glass: '#3a4a56' }, side: 'east', frames: ['1776'], ...numbered(39),
    look: 'a white and grey apartment block of about six storeys with a dark green panel down its front, beside a side lane', signs: 'A sign by its gate and the source way name it Silverscape.',
    blocks: [plain('dark green panel', [.4, 5.4], [3.6, 19.4], '#2e5a3a', .006, .01)] }),
  plot({ id: 'l32-47', way: '395023363', storeys: 6, noReview: true, colours: { wall: '#e0909a', frame: '#f2f0ea', glass: '#3a4a56' }, side: 'east', frames: ['1779'], ...numbered(47),
    look: 'the rear block of the pink apartment block at No. 45, standing behind it away from the lane, taken to match it' }),
  plot({ id: 'l32-45', way: '395023362', storeys: 6, colours: { wall: '#e0909a', frame: '#f2f0ea', glass: '#3a4a56' }, side: 'east', frames: ['1779', '1781'], ...numbered(45),
    look: 'a pink and white apartment block of about six storeys with white-framed windows over a gated car park', signs: 'Its front reads Sunflower Residence, No. 45 Lorong 32 Geylang.',
    blocks: [plain('white frame', [5.0, 11.2], [3.6, 19.4], '#f2f0ea', .006, .01)] }),
  plot({ id: 'l32-51', way: '395023358', storeys: 6, colours: { wall: '#f2f2ee', frame: '#2a6ab0', glass: '#3a6a8a' }, side: 'east', frames: ['1781', '1784', '1785'], ...numbered(51),
    look: 'a white apartment block of about six storeys with blue-framed bay windows behind a grey railing', signs: 'Its front reads CASA EMERALD.' }),
];
export const lorong32Frame = laneFrame, lorong32Layout = laneLayout, lorong32Upper = laneUpper, lorong32Reviews = laneReviews, lorong32Sides = laneSides;
