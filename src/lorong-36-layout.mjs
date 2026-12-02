// Lorong 36 from Geylang Road to Guillemard Road, both sides, with Guillemard Road's north side from Lorong 34 to
// Lorong 36, from the Lorong 36 extract of 2 December 2026 and KartaView's drives of May 2023: south down the lane on
// 18 May (sequence 8344889, frames 1615-1631 and 1963-1974) and along Guillemard Road on 18 and 23 May (sequence
// 8344889, frame 2219, and sequence 8346441, frame 5639). The west side runs from old terrace houses under red tiled
// roofs near Geylang Road past two apartment blocks to a row of single-storey terrace houses; the east side has small
// terrace houses and a modern apartment block behind Seow Teck San at the Geylang Road corner, then the river park. The
// Guillemard Road row is cream three-storey shophouses. Every plot is photographed massing on its source outline, matched
// to the frames by its position, with openings placed by estimate. Heights follow storey counts and carry about ±2 m,
// ±4 m for five storeys or more. Every building is unnamed for now, its boards drawn blank. See docs/lorong-36-brief.md.
import { way, laneFrame, laneLayout, laneUpper, laneReviews, laneSides } from './lane-house-layout.mjs';
import { kv } from './sims-avenue-north-layout.mjs';
import { grid, spread, floors, plain, r2 } from './lorong-25-layout.mjs';

const LANE = 'Lorong 36 Geylang', GUIL = 'Guillemard Road', GEYLANG = 'Geylang Road';
// Each outline's front edge, its width and the front's distance from its street's centreline, measured from the outlines.
const EDGE = { '395023057': [2, 6.23, 6.8], '395023068': [0, 9.18, 6.9], '395023047': [1, 10.67, 7.1], '395023042': [0, 5.29, 7.3], '395023040': [1, 11.73, 7.5], '395023053': [0, 9.4, 7.7],
  '395023038': [1, 5.67, 7.8], '395023035': [0, 7.25, 7.9], '395025738': [2, 11.46, 10.2], '395025758': [3, 41.63, 12.8], '395025750': [2, 5.51, 10.4], '395025741': [3, 4.46, 10.3],
  '395025743': [3, 5.87, 10.1], '395025765': [2, 6.28, 10.0], '395025744': [3, 6.31, 9.8], '395025745': [2, 5.9, 9.6], '395025735': [3, 5.62, 9.5], '395025737': [2, 6.07, 9.3],
  '395025747': [3, 5.71, 9.2], '395025768': [1, 6.48, 9.2], '395023045': [0, 5.54, 12.3], '395023067': [1, 4.69, 12.2], '395023046': [0, 4.29, 12.0], '395023049': [1, 5.16, 11.9],
  '395023034': [0, 4.28, 11.8], '395023037': [1, 4.48, 11.6], '395023065': [2, 29.76, 13.2], '393002855': [3, 49.15, 8.4],
  '395025762': [1, 7.45, 10.7], '395025742': [1, 6.93, 10.8], '395025763': [1, 6.66, 10.8], '395025766': [1, 9.75, 10.8], '395025739': [0, 7.82, 10.8], '395025749': [1, 9.5, 10.8] };
const W = w => EDGE[w][1];
const where = { [LANE]: 'Lorong 36', [GUIL]: 'Guillemard Road between Lorongs 34 and 36', [GEYLANG]: 'Geylang Road' };

const plot = ({ id, way: w, storeys, height = r2(storeys * 3.2 + .4), road = LANE, roof, colours, label, address, side, look, signs, frames, windows, blocks = [] }) => {
  const [front, Wd, d] = EDGE[w];
  return {
    id, buildingIds: [w], kind: 'unnamed', unnamed: true, frontEdge: front, reviewRoad: road,
    review: { distance: r2(d + 2.5), pitch: road === LANE && height > 14 ? 30 : road === LANE ? 18 : 10 },
    shellInset: .3, upperInset: .15, ceiling: .2, fiveFootWay: .02, height, roof: roof ?? { type: 'flat', colour: '#9a9c98' },
    colours: { trim: colours.wall, frame: '#2e3032', glass: '#3a4a56', back: '#3a3836', floor: '#a8a296', pier: colours.wall, ...colours },
    name: `${label} (May 2023 massing, occupant not identified)`, address: address ?? `${side[0].toUpperCase() + side.slice(1)} side of ${where[road]}`,
    evidence: `KartaView panoramas of May 2023 show ${look} on the ${side} side of ${where[road]}.${signs ? ' ' + signs : ''} Listings could not be checked (open question 84), so no name is given${signs ? ' and the lettering is not drawn' : ''}.${storeys > 1 ? ` Its height follows its ${storeys} storeys and carries about ±${storeys >= 5 ? 4 : 2} m.` : ''} It is seen in KartaView's drives of May 2023 (open question 84), which show no party walls to place a frame by, so it is modelled as photographed massing on its source outline: colours, storeys, roofs and main features as photographed, with openings placed by estimate.`,
    sources: [way(w), ...frames.map(([seq, f]) => kv(seq, f))],
    windows: windows ?? grid(spread(Wd, Math.max(1, Math.round((Wd - 1) / 3.2)), Math.min(1.5, Wd / 3)), floors(storeys - 1, 4.1, 3.2), 1.6), blocks,
  };
};
const f = (...n) => n.map(x => ['8344889', x]);
const tiles = (ridge, colour = '#a85a3e') => ({ type: 'hip', ridge, colour });
const numbered = n => ({ label: `No. ${n} Lorong 36 Geylang`, address: `${n} Lorong 36 Geylang (the source tag)` });
// An old two-storey terrace house under a red tiled roof near Geylang Road.
const old = (w, id, side, wall, look, frames) => plot({ id, way: w, storeys: 2, height: 7.2, roof: tiles(9.2), colours: { wall, frame: '#3a3836', glass: '#2e3438' }, side, frames,
  label: 'Lorong 36 Geylang, an old terrace house', look: `${look}, one of a row of old terrace houses near Geylang Road`,
  windows: [{ u: [.5, r2(W(w) - .5)], h: [4.2, 5.8], panes: W(w) > 6 ? 3 : 2, out: .02 }], blocks: [plain('door', [.5, 1.9], [0, 2.4], '#4a4440', .006, .01)] });
// A single-storey terrace house of the row at Nos. 46-64, under a red tiled roof with a green awning.
const single = (w, n, look = 'a single-storey terrace house under a red tiled roof, with a green awning over its door') => plot({ id: `l36-${n}`, way: w, storeys: 1, height: 3.8, roof: tiles(6.2), ...numbered(n),
  colours: { wall: '#f2f0ea', frame: '#2e7a5a', glass: '#2e3438' }, side: 'west', frames: f('1963', '1966', '1968'), look: `${look}, in the row at Nos. 46-64`,
  windows: [{ u: [.5, 2.4], h: [1.0, 2.4], panes: 2, out: .02 }], blocks: [plain('green awning', [.3, r2(W(w) - .3)], [2.4, 2.7], '#2e7a5a', .6, 1.0), plain('door', [2.8, 4.0], [0, 2.4], '#4a4440', .006, .01)] });
// A cream three-storey shophouse of the Guillemard Road row.
const shop = (w, id, look, frames, extra = []) => plot({ id, way: w, storeys: 3, height: 10.4, road: GUIL, colours: { wall: '#ece4cc', frame: '#2e7a5a', glass: '#2e3438' }, side: 'north', frames,
  label: 'Guillemard Road, north side, a three-storey shophouse', look,
  windows: grid([[.6, r2(W(w) - .6)]], [4.4, 7.6], 1.6), blocks: [plain('shopfront', [.4, r2(W(w) - .4)], [0, 3.0], '#3a3836', .006, .01), ...extra] });

export const lorong36 = [
  // West side, Geylang Road to Guillemard Road.
  old('395023057', 'l36-old-1', 'west', '#f2f0ea', 'a white two-storey terrace house under a red tiled roof, its front cluttered', f('1615')),
  old('395023068', 'l36-old-2', 'west', '#e8c860', 'a yellow two-storey terrace house under a red tiled roof', f('1615')),
  old('395023047', 'l36-old-3', 'west', '#f2f0ea', 'a white two-storey terrace house under a red tiled roof behind a white gate', f('1615')),
  old('395023042', 'l36-old-4', 'west', '#ece4cc', 'a cream two-storey terrace house under a red tiled roof with a car porch', f('1618')),
  old('395023040', 'l36-old-5', 'west', '#f2f0ea', 'a white two-storey terrace house under a red tiled roof with a car porch', f('1618')),
  old('395023053', 'l36-old-6', 'west', '#ece4cc', 'a cream two-storey terrace house under a red tiled roof with green-framed windows, behind a garden', f('1621')),
  old('395023038', 'l36-old-7', 'west', '#f2f0ea', 'a white two-storey terrace house under a red tiled roof', f('1621')),
  old('395023035', 'l36-old-8', 'west', '#ece4cc', 'a cream two-storey terrace house under a red tiled roof', f('1621')),
  plot({ id: 'l36-26', way: '395025738', storeys: 6, colours: { wall: '#e8a070', frame: '#2e7a5a', glass: '#3a4a56' }, side: 'west', frames: f('1623'), ...numbered(26),
    look: 'an orange and cream apartment block of about six storeys with green-framed windows, behind a brick wall', blocks: [plain('brick wall', [.2, 11.2], [0, 1.4], '#a8583e', 1.0, .3)] }),
  plot({ id: 'l36-30', way: '395025758', storeys: 7, colours: { wall: '#f2f2ee', frame: '#2a6ab0', glass: '#3a6a8a' }, side: 'west', frames: f('1628', '1631'), ...numbered(30),
    look: 'a white apartment block of about seven storeys with blue-framed windows over a gated car park, numbered 30' }),
  ...[['395025750', 46], ['395025741', 48], ['395025743', 50], ['395025765', 52], ['395025744', 54], ['395025745', 56], ['395025737', 60], ['395025747', 62], ['395025768', 64]].map(([w, n]) => single(w, n)),
  plot({ id: 'l36-58', way: '395025735', storeys: 4, colours: { wall: '#ecebe6', frame: '#3a3c3e', glass: '#3a4048' }, side: 'west', frames: f('1966'), ...numbered(58),
    look: 'a modern grey and white house of four storeys behind a timber gate, rebuilt in the row of single-storey terrace houses', blocks: [plain('timber gate', [.4, 5.2], [0, 1.8], '#7a4a2e', .006, .01), plain('grey panel', [.3, 1.6], [3.6, 13.0], '#3a3c3e', .006, .01)] }),
  // East side, Geylang Road to the river park.
  ...[['395023045', '#f2f0ea'], ['395023067', '#ece4cc'], ['395023046', '#f2f0ea'], ['395023049', '#ece4cc'], ['395023034', '#f2f0ea'], ['395023037', '#ece4cc']]
    .map(([w, wall], k) => old(w, `l36-east-${k + 1}`, 'east', wall, `a ${wall === '#f2f0ea' ? 'white' : 'cream'} two-storey terrace house under a red tiled roof behind a garden`, f('1615', '1618'))),
  plot({ id: 'l36-modern', way: '395023065', storeys: 8, colours: { wall: '#f2f2ee', frame: '#4a4c4e', glass: '#3a4a56' }, side: 'east', frames: f('1618', '1621', '1623'), label: 'Lorong 36 Geylang, the modern apartment block',
    look: 'a white and grey apartment block of about eight storeys with dark grey bay windows and balconies picked out in colour, over a gated car park, beside the river park',
    blocks: [...spread(29.76, 4, 3.0).map(u => plain('dark grey bay', u, [7.0, 26.0], '#4a4c4e', .3, .6))] }),
  plot({ id: 'l36-seow-teck-san', way: '393002855', storeys: 3, road: GEYLANG, colours: { wall: '#f2f2ee', frame: '#3a3c3e', glass: '#2e3a44' }, side: 'south', frames: [['8344809', '2532'], ['8344585', '6394']],
    label: 'No. 608 Geylang Road', address: '608 Geylang Road (the source tag)',
    look: 'a long white three-storey block with ribbon windows over a provision shop under a blue awning, at the east corner of Lorong 36', signs: 'The source way names it Seow Teck San Physical Cultural Society.',
    windows: grid(spread(49.15, 14, 1.6), [4.4, 7.6], 1.4),
    blocks: [plain('blue awning', [.4, 48.7], [2.6, 3.0], '#2a5aa8', .006, .01)] }),
  // Guillemard Road, north side, Lorong 34 to Lorong 36, west to east.
  ...[['395025762', 'gu-34-36-1'], ['395025742', 'gu-34-36-2'], ['395025763', 'gu-34-36-3'], ['395025766', 'gu-34-36-4']]
    .map(([w, id]) => shop(w, id, 'a cream three-storey shophouse with green shutters over a shop', [['8346441', '5639'], ['8344889', '2219']])),
  shop('395025739', 'gu-34-36-5', 'a cream three-storey shophouse with green shutters over a bar under a black awning', [['8344889', '2219']], [plain('black awning', [.3, 7.5], [2.6, 3.0], '#1e1e20', .9, 1.4)]),
  shop('395025749', 'gu-34-36-6', 'a cream three-storey corner shophouse at the west corner of Lorong 36, with green shutters over a restaurant under a red awning, its side painted with a mural', f('1971', '1974', '2219'),
    [plain('red awning', [.3, 9.2], [2.6, 3.0], '#c0303a', .9, 1.4)]),
];
export const lorong36Frame = laneFrame, lorong36Layout = laneLayout, lorong36Upper = laneUpper, lorong36Reviews = laneReviews, lorong36Sides = laneSides;
