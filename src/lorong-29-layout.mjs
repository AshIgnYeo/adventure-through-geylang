// Lorongs 29 and 31 from Geylang Road to Sims Avenue, from the Geylang Road north extract and the Lorong 29 extract of
// 2 December 2026, and KartaView's drive of 16 May 2023 (sequence 8344809), which runs east along Sims Avenue (frames
// 1840-1854), south down Lorong 31 (frames 1856-1878) and north up Lorong 29 (frames 1898-1922). Lorong 29's west side
// is a run of Buddhist institutes, clan associations and apartment blocks around the Soon Thian Keing temple; its east
// side has Torieview Mansions, a temple compound and two associations; Lorong 31 has apartment blocks on both sides
// and a temple in a garden at Sims Avenue. Every plot is photographed massing on its source outline, matched to the
// frames by its position along the lane, with openings placed by estimate. Heights follow storey counts and carry about
// ±2 m, ±4 m for five storeys or more. Every building is unnamed for now, its boards drawn blank.
// See docs/lorong-29-brief.md.
import { way, laneFrame, laneLayout, laneUpper, laneReviews, laneSides } from './lane-house-layout.mjs';
import { kv } from './sims-avenue-north-layout.mjs';
import { grid, spread, floors, span, plain, r2 } from './lorong-25-layout.mjs';

const L29 = 'Lorong 29 Geylang', L31 = 'Lorong 31 Geylang', SIMS = 'Sims Avenue';
const note = ' It is seen in KartaView\'s drive of 16 May 2023 (open question 84), which shows no party walls to place a frame by, so it is modelled as photographed massing on its source outline: colours, storeys, roofs and main features as photographed, with openings placed by estimate.';
// Each outline's front edge, its width and the front's distance from its street's centreline, measured from the outlines.
const EDGE = { '454274725': [1, 12.23, 10.2], '454274723': [3, 9.64, 13.5], '454274722': [1, 14.62, 15.0], '454254107': [0, 12.26, 14.2], '454254106': [1, 9.68, 20.6],
  '454254105': [2, 9.52, 8.1], '454254104': [1, 11.34, 12.2], '454254110': [1, 8.34, 21.8], '454254099': [1, 10.89, 7.5], '454254100': [3, 8.26, 32.1],
  '454254101': [0, 12.49, 27.3], '454254111': [0, 9.95, 21.5], '454274737': [1, 31.37, 19.6],
  '454274735': [0, 14.72, 12.2], '1223449170': [7, 6.49, 49.5], '1223449169': [7, 6.49, 42.0], '454274757': [5, 18.01, 22.1], '454274756': [3, 15.66, 17.3],
  '454274754': [3, 14.79, 14.8], '393126266': [2, 18.05, 11.7], '454274752': [1, 11.35, 16.1], '454274749': [0, 24.62, 16.1], '454274747': [3, 11.44, 12.3],
  '454438273': [7, 22.26, 12.2], '454438274': [3, 13.09, 20.7], '1565036955': [7, 11.4, 9.2], '454442985': [3, 15.0, 12.1], '454442986': [1, 38.68, 16.9] };
const W = w => EDGE[w][1];

const plot = ({ id, way: w, storeys, height = r2(storeys * 3.2 + .4), road, roof, colours, label, address, look, signs, frames, review, noReview, windows, blocks = [], heldFlat }) => {
  const [front, Wd, d] = EDGE[w];
  return {
    id, buildingIds: [w], kind: 'unnamed', unnamed: true, frontEdge: front, reviewRoad: road,
    ...(noReview ? { noReview: true } : { review: { distance: review ?? r2(d + 2.5), pitch: height > 14 ? 30 : 18 } }),
    shellInset: .3, upperInset: .15, ceiling: .2, fiveFootWay: .02, height, roof: roof ?? { type: 'flat', colour: '#9a9c98' },
    colours: { trim: colours.wall, frame: '#2e3032', glass: '#3a4a56', back: '#3a3836', floor: '#a8a296', pier: colours.wall, ...colours },
    name: `${label} (May 2023 massing, occupant not identified)`, address,
    evidence: `KartaView panoramas of May 2023 show ${look}.${signs ? ' ' + signs : ''} Listings could not be checked (open question 84), so no name is given${signs ? ' and the lettering is not drawn' : ''}.${storeys > 1 ? ` Its height follows its ${storeys} storeys and carries about ±${storeys >= 5 ? 4 : 2} m.` : ''}` + note,
    sources: [way(w), ...frames.map(f => kv('8344809', f))],
    windows: windows ?? grid(spread(Wd, Math.max(1, Math.round((Wd - 1) / 3.2)), Math.min(1.5, Wd / 3)), floors(storeys - 1, 4.1, 3.2), 1.6), blocks,
    ...(heldFlat ? { heldFlat: true } : {}),
  };
};
const tiles = (ridge, colour = '#a85a3e') => ({ type: 'hip', ridge, colour });
const white = { wall: '#f2f2ee', frame: '#3a3c3e', glass: '#3a4a56' };

export const lorong29 = [
  // Lorong 29, west side, Geylang Road to Sims Avenue.
  plot({ id: 'l29-buddhist-institute', way: '454274725', storeys: 5, road: L29, colours: { wall: '#e8c860', frame: '#2a4a9a', glass: '#2a3a5a' }, frames: ['1900', '1902'],
    label: 'Lorong 29 Geylang, the yellow Buddhist institute', address: 'West side of Lorong 29, north of Geylang Road',
    look: 'a yellow building of five storeys on the west side of Lorong 29, with blue-framed windows and a striped awning over a blue gate, used as a Buddhist institute',
    signs: 'Its boards name a Buddhist institute.',
    blocks: [plain('striped awning', [2.0, 10.2], [2.6, 3.0], '#e8e0d0', .8, 1.2), plain('blank board', [1.0, 11.2], [6.6, 7.6], '#e8c860', .05, .04)] }),
  plot({ id: 'l29-glass-pavilion', way: '454274723', storeys: 6, road: L29, colours: white, frames: ['1902', '1904'],
    label: 'Lorong 29 Geylang, the white block with a glass pavilion', address: 'West side of Lorong 29',
    look: 'a white and grey block of about six storeys on the west side of Lorong 29, with a glazed pavilion over its ground floor behind a grey wall carved in relief',
    blocks: [plain('glazed pavilion', [.3, 9.3], [0, 4.6], '#3a4a56', .8, 1.4), plain('carved grey wall', [.2, 9.4], [0, 1.6], '#7a7a76', 1.8, .3)] }),
  plot({ id: 'l29-pink-block', way: '454274722', storeys: 6, road: L29, colours: { wall: '#d87a7a', frame: '#f2f0ea', glass: '#3a4a56' }, frames: ['1904', '1906'],
    label: 'Lorong 29 Geylang, the pink block', address: 'West side of Lorong 29',
    look: 'a pink and red block of about six storeys on the west side of Lorong 29, with white-framed windows and boards along its front, behind a fence of red brick piers',
    signs: 'Its boards name a Buddhist centre.',
    blocks: [plain('red brick fence', [.2, 14.4], [0, 1.4], '#a8583e', 1.2, .3)] }),
  plot({ id: 'l29-clan-association', way: '454254107', storeys: 6, road: L29, colours: { wall: '#9a7a62', frame: '#f2f0ea', glass: '#3a4a56' }, frames: ['1908', '1910'],
    label: 'Lorong 29 Geylang, the clan association', address: 'West side of Lorong 29, south of the temple',
    look: 'a building of about six storeys faced in brown stone on the west side of Lorong 29, with white-framed windows over a car park entrance, used as a clan association',
    signs: 'Gold lettering on its front names a clan association.',
    blocks: [plain('blank gold lettering', [3.0, 9.2], [8.6, 10.4], '#d8a830', .05, .04)] }),
  plot({ id: 'l29-soon-thian-keing', way: '454254106', storeys: 2, height: 7.0, road: L29, roof: { type: 'gable', ridge: 9.6, ridgeDepth: .5, overhang: .6, colour: '#d07a2e' }, colours: { wall: '#c0402a', frame: '#d8a830', glass: '#3a2a22' }, frames: ['1908', '1910'],
    label: 'Lorong 29 Geylang, the temple', address: 'West side of Lorong 29',
    look: 'a Chinese temple set back on the west side of Lorong 29, its gateway of red columns under orange and green glazed roofs with carved ridges, flanked by stone lions and potted plants',
    signs: 'A gold board over the gateway names the temple; the source way names it Soon Thian Keing (Tua Konsi).',
    windows: [], blocks: [plain('red gateway columns', [1.2, 1.8], [0, 5.4], '#b82a22', .006, .01), plain('red gateway columns', [7.9, 8.5], [0, 5.4], '#b82a22', .006, .01), plain('gold board', [3.2, 6.5], [4.4, 5.4], '#d8a830', .05, .04)] }),
  plot({ id: 'l29-athena', way: '454254105', storeys: 6, road: L29, colours: { wall: '#f2f2ee', frame: '#3aa090', glass: '#3a6a6a' }, frames: ['1912'],
    label: 'Lorong 29 Geylang, the white and teal apartment block', address: 'West side of Lorong 29, north of the temple',
    look: 'a white apartment block of about six storeys on the west side of Lorong 29, with teal-framed windows and louvres over a black gate and a blue name wall',
    signs: 'The name wall reads ATHENA VILLE.',
    blocks: [plain('blue name wall', [.3, 4.0], [0, 1.8], '#3a5aa8', .8, .3)] }),
  plot({ id: 'l29-grey-grid', way: '454254104', storeys: 6, road: L29, colours: { wall: '#9a9c9e', frame: '#4a4c4e', glass: '#3a4048' }, frames: ['1914'],
    label: 'Lorong 29 Geylang, the grey block', address: 'West side of Lorong 29',
    look: 'a grey block of about six storeys on the west side of Lorong 29, its front a grid of dark grey frames, with vertical Chinese lettering down its corner and a red-lined car park entrance with a barrier',
    signs: 'The vertical lettering names the building.',
    blocks: [plain('red-lined entrance', [2.0, 8.4], [0, 3.2], '#b82a22', .006, .01)] }),
  plot({ id: 'l29-white-rear', way: '454254110', storeys: 5, road: L29, colours: white, frames: ['1916'],
    label: 'Lorong 29 Geylang, the white block set back', address: 'West side of Lorong 29, south of Sims Avenue',
    look: 'a white block of about five storeys set back on the west side of Lorong 29, its side walls blank' }),
  plot({ id: 'l29-low-house', way: '454254099', storeys: 2, height: 7.2, road: L29, colours: { wall: '#ece8e0', frame: '#3a3836', glass: '#2e3438' }, frames: ['1916'],
    label: 'Lorong 29 Geylang, the low white building', address: 'West side of Lorong 29, south of Sims Avenue',
    look: 'a low white building of two storeys on the west side of Lorong 29 near Sims Avenue, with a red board over its door',
    blocks: [plain('blank red board', [3.0, 7.8], [2.8, 3.4], '#c0303a', .05, .04)] }),
  ...[['454254100', 'l29-rear-east'], ['454254101', 'l29-rear-west']].map(([w, id]) => plot({ id, way: w, storeys: 2, height: 7.2, road: SIMS, noReview: true, colours: { wall: '#ece8e0', frame: '#3a3836', glass: '#2e3438' }, frames: ['1842'],
    label: 'Sims Avenue, the low building behind No. 450', address: 'Behind 450 Sims Avenue',
    look: 'a low building standing behind the cream block at No. 450 Sims Avenue, out of sight of both streets, taken to be of two storeys' })),
  plot({ id: 'l29-sims-house', way: '454254111', storeys: 3, road: SIMS, roof: tiles(12.0), colours: { wall: '#ece4d0', frame: '#6a4a32', glass: '#2e3438' }, frames: ['1840'],
    label: 'Sims Avenue, the cream house west of No. 450', address: 'South side of Sims Avenue, west of No. 450',
    look: 'a cream three-storey house under a red tiled roof on the south side of Sims Avenue, with a balcony over its upper floor',
    blocks: [plain('balcony', [1.4, 8.6], [6.6, 7.6], '#ece4d0', .6, 1.0)] }),
  plot({ id: 'l29-sims-450', way: '454274737', storeys: 4, road: SIMS, colours: { wall: '#ece4d4', frame: '#4a4440', glass: '#2e3438' }, frames: ['1842', '1844', '1918', '1920'],
    label: 'No. 450 Sims Avenue', address: '450 Sims Avenue (the source tag)',
    look: 'a cream block of four storeys on the south side of Sims Avenue at the west corner of Lorong 29, with arched upper windows over a row of motor and bicycle shops',
    signs: 'The shop boards read JMOTOR and 450 SUPER PRO BIKE.',
    windows: grid(spread(31.37, 10, 1.4), floors(3, 4.1, 3.2), 1.6),
    blocks: [plain('shop awning', [.4, 31.0], [2.8, 3.2], '#4a4c4e', 1.0, 1.6)] }),
  // Lorong 29, east side, Geylang Road to Sims Avenue.
  plot({ id: 'l29-torieview', way: '454274735', storeys: 6, road: L29, colours: { wall: '#f2f0ea', frame: '#3a3c3e', glass: '#3a4a56' }, frames: ['1904', '1906', '1908'],
    label: 'No. 8 Lorong 29 Geylang', address: '8 Lorong 29 Geylang (the source tag)',
    look: 'a white apartment block of about six storeys on the east side of Lorong 29, with balconies over a gated entrance hung with a red plaque, behind a white fence with planter boxes',
    signs: 'Its front reads TORIEVIEW MANSIONS.',
    blocks: [plain('white fence', [.2, 14.5], [0, 1.4], '#f2f0ea', 1.2, .2)] }),
  ...[['1223449170', 'l29-torieview-rear-south'], ['1223449169', 'l29-torieview-rear-north']].map(([w, id]) => plot({ id, way: w, storeys: 6, road: L29, noReview: true, colours: { wall: '#f2f0ea', frame: '#3a3c3e', glass: '#3a4a56' }, frames: ['1904'],
    label: 'Lorong 29 Geylang, the rear block behind No. 8', address: 'Behind 8 Lorong 29 Geylang',
    look: 'a rear block standing behind the white apartment block at No. 8 Lorong 29, out of sight of both lanes, taken to match it' })),
  plot({ id: 'l29-thong-kheng', way: '454274757', storeys: 2, height: 7.0, road: L29, roof: { type: 'gable', ridge: 9.6, ridgeDepth: .5, overhang: .6, colour: '#2e8a5a' }, colours: { wall: '#ece6d8', frame: '#b82a22', glass: '#3a2a22' }, frames: ['1908', '1910'],
    label: 'No. 14 Lorong 29 Geylang', address: '14 Lorong 29 Geylang (the source tag)',
    look: 'a Chinese temple compound set back on the east side of Lorong 29, its halls under green glazed roofs with small pavilions at the corners, behind a white wall with a balustrade and panels of patterned tiles',
    signs: 'The source way names it Thong Kheng Charitable.',
    blocks: [plain('tiled white wall', [.2, 17.8], [0, 1.8], '#f2f0ea', 3.0, .3)] }),
  plot({ id: 'l29-20', way: '454274756', storeys: 3, road: L29, colours: { wall: '#f2f0ea', frame: '#3a3836', glass: '#2e3438' }, frames: ['1912'],
    label: 'No. 20 Lorong 29 Geylang', address: '20 Lorong 29 Geylang (the source tag)',
    look: 'a white three-storey building with an arched parapet set back on the east side of Lorong 29, over a car porch, behind works hoardings and sandbags',
    blocks: [plain('arched parapet', [.4, 15.3], [9.6, 10.6], '#f2f0ea', .1, .2)] }),
  plot({ id: 'l29-24', way: '454274754', storeys: 5, road: L29, colours: { wall: '#ecebe6', frame: '#5a5c5e', glass: '#3a4a56' }, frames: ['1914'],
    label: 'No. 24 Lorong 29 Geylang', address: '24 Lorong 29 Geylang (the source tag)',
    look: 'a white block of five storeys on the east side of Lorong 29, a grid of recessed windows over an open ground floor, with stone lions and a gold board at its gate',
    signs: 'The gold board and the source way name it Leow Sih Association.' }),
  // Lorong 31, west side, Sims Avenue to Geylang Road.
  plot({ id: 'l31-kwan-imm-see', way: '454274747', storeys: 1, height: 4.2, road: L31, roof: tiles(6.8, '#4a4c50'), colours: { wall: '#f2f0ea', frame: '#3a3836', glass: '#2e3438' }, frames: ['1846', '1856'],
    label: 'No. 39 Lorong 31 Geylang', address: '39 Lorong 31 Geylang (the source tag)',
    look: 'a long single-storey temple hall under a dark grey tiled roof at the corner of Lorong 31 and Sims Avenue, in a garden of lawns and trees behind a long white wall',
    signs: 'The source way names it Kwan Imm See Temple.',
    windows: [{ u: [1.0, 10.4], h: [1.0, 2.6], panes: 4, out: .02 }], blocks: [plain('white garden wall', [.2, 11.2], [0, 1.8], '#f2f0ea', 3.0, .3)] }),
  plot({ id: 'l31-camellia', way: '454274749', storeys: 6, road: L31, colours: { wall: '#f2f2ee', frame: '#3aa090', glass: '#3a6a6a' }, frames: ['1858'],
    label: 'Lorong 31 Geylang, the white and teal apartment block', address: 'West side of Lorong 31, south of Sims Avenue',
    look: 'a white apartment block of about six storeys on the west side of Lorong 31, with teal-framed windows and balconies over a gated entrance',
    signs: 'The source way names it Camellia Lodge.',
    blocks: [plain('white gate wall', [.2, 24.4], [0, 1.4], '#f2f0ea', 1.2, .2)] }),
  plot({ id: 'l31-cosy-lodge', way: '454274752', storeys: 7, road: L31, colours: { wall: '#ecebe6', frame: '#3aa090', glass: '#3a7a7a' }, frames: ['1860', '1862'],
    label: 'No. 29 Lorong 31 Geylang', address: '29 Lorong 31 Geylang (the source tag)',
    look: 'a white and grey apartment block of about seven storeys on the west side of Lorong 31, with a bay of teal glass down its middle over a car park gate',
    signs: 'A sign by the gate reads Cosy Lodge, as the source way names it.',
    blocks: [plain('teal glass bay', [3.6, 7.8], [3.6, 22.4], '#3a8a8a', .3, .6)] }),
  plot({ id: 'l31-edelweiss', way: '393126266', storeys: 8, road: L31, colours: white, frames: ['1866', '1868', '1872'],
    label: 'No. 11 Lorong 31 Geylang', address: '11 Lorong 31 Geylang (the source tag)',
    look: 'a white apartment block of about eight storeys set behind a thick garden on the west side of Lorong 31, screened from the lane by a fence of perforated grey metal panels',
    signs: 'The source way names it The Edelweiss Residences.',
    blocks: [plain('perforated metal fence', [.2, 17.8], [0, 2.0], '#8a8c8e', 2.0, .1)] }),
  // Lorong 31, east side, Sims Avenue to Geylang Road.
  plot({ id: 'l31-sims-460', way: '454442985', storeys: 4, road: L31, colours: { wall: '#8a8c8e', frame: '#3a3c3e', glass: '#4a5a66' }, frames: ['1856'],
    label: 'No. 460 Sims Avenue', address: '460 Sims Avenue (the source tag)',
    look: 'a grey modern block of four storeys at the corner of Lorong 31 and Sims Avenue, with glass-fronted balconies over a landscaped garden' }),
  plot({ id: 'l31-sims-468', way: '454442986', storeys: 5, road: SIMS, colours: { wall: '#8a8c8e', frame: '#3a3c3e', glass: '#4a5a66' }, frames: ['1856'],
    label: 'No. 468 Sims Avenue', address: '468 Sims Avenue (the source tag)',
    look: 'a grey modern block of five storeys on the south side of Sims Avenue east of Lorong 31, seen beyond the block at No. 460',
    signs: 'The source way names it Suites @ Sims.' }),
  plot({ id: 'l31-mansion-28', way: '1565036955', storeys: 8, road: L31, colours: { wall: '#ece6d6', frame: '#3aa090', glass: '#3a7a7a' }, frames: ['1860', '1862', '1864'],
    label: 'No. 28 Lorong 31 Geylang', address: '28 Lorong 31 Geylang (the source tag)',
    look: 'a cream, peach and white apartment block of about eight storeys on the east side of Lorong 31, with a bay of teal glass and a small blue-roofed gatehouse',
    signs: 'A sign on its front reads Mansion 28.',
    blocks: [plain('peach band', [6.6, 9.4], [3.6, 25.6], '#e8b898', .006, .01), plain('teal glass bay', [3.4, 6.2], [3.6, 25.6], '#3a8a8a', .3, .6)] }),
  plot({ id: 'l31-18', way: '454438274', storeys: 1, height: 4.0, road: L31, colours: { wall: '#9a9c9e', frame: '#3a3836', glass: '#2e3438' }, frames: ['1868', '1870'],
    label: 'No. 18 Lorong 31 Geylang', address: 'East side of Lorong 31, numbered 18 on its gate',
    look: 'a single-storey structure under grey tarpaulins set back on the east side of Lorong 31, behind a white wall of breeze blocks with a gate numbered 18',
    windows: [], blocks: [plain('breeze-block wall', [.2, 12.9], [0, 1.8], '#f2f0ea', 3.0, .3)] }),
  plot({ id: 'l31-grey-tower', way: '454438273', storeys: 8, road: L31, colours: { wall: '#8a8c8e', frame: '#3a3c3e', glass: '#2e3a44' }, frames: ['1870', '1872', '1874'],
    label: 'Lorong 31 Geylang, the grey apartment block', address: 'East side of Lorong 31, north of Geylang Road',
    look: 'a grey apartment block of about eight storeys with dark windows set back on the east side of Lorong 31, behind a garden where works were under way' }),
];
export const lorong29Frame = laneFrame, lorong29Layout = laneLayout, lorong29Upper = laneUpper, lorong29Reviews = laneReviews, lorong29Sides = laneSides;
