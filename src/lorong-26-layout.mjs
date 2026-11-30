// Lorong 26 from Guillemard Road to Geylang Road, with Geylang Road's south side between Lorong 24A and Lorong 26, from
// the Lorong 24 extract (the west side and the Geylang Road row) and the Lorong 26 extract of 30 November 2026 (the east
// side), and KartaView's drive of 16 May 2023 up the lane and back along Geylang Road (sequence 8344809, frames
// 2853-2895). Lorong 26 is a lane of apartment blocks from the 1990s on, with a temple garden and two temple houses
// among them and a heritage house at the Geylang Road corner. Every plot is photographed massing on its source outline,
// matched to the frames by its order along its street, with openings placed by estimate. Heights follow storey counts
// and carry about ±2 m, ±4 m for five storeys or more. Every building is unnamed for now, its boards drawn blank.
// See docs/lorong-26-brief.md.
import { way, laneFrame, laneLayout, laneUpper, laneReviews, laneSides } from './lane-house-layout.mjs';
import { kv } from './sims-avenue-north-layout.mjs';
import { grid, spread, floors, span, plain, r2 } from './lorong-25-layout.mjs';

const LANE = 'Lorong 26 Geylang';
const note = ' It is seen in KartaView\'s drive of 16 May 2023 (open question 84), which shows no party walls to place a frame by, so it is modelled as photographed massing on its source outline: colours, storeys, roofs and main features as photographed, with openings placed by estimate.';
// Each outline's front edge, its width and the front's distance from its street's centreline, measured from the outlines.
const EDGE = {'390554814': [0, 34.41, 8.9], '390823949': [1, 17.85, 9.1], '390823951': [5, 28.52, 8.4], '390823952': [0, 20.37, 8.9], '390829567': [0, 32.09, 8.4], '390829568': [0, 25.13, 8.5], '390829569': [0, 17.78, 8.4], '390832524': [2, 10.82, 20.6], '391004833': [0, 25.58, 7.2], '393447555': [0, 30.47, 6.1], '394832287': [0, 14.62, 6.5], '394832289': [4, 12.46, 8.9], '394832292': [2, 11.84, 20.9], '394867803': [0, 16.78, 10.0], '394867805': [0, 14.79, 6.4], '394867807': [0, 14.78, 6.2], '394942324': [0, 21.31, 10.2], '395026243': [1, 3.38, 9.2], '395026244': [0, 5.48, 9.6], '395026247': [0, 23.57, 3.4], '395026250': [0, 4.67, 10.1], '395026252': [1, 4.95, 10.0], '395026253': [1, 4.4, 9.8], '395026255': [0, 4.53, 9.7], '395026256': [1, 4.2, 9.5], '395026259': [0, 4.51, 9.5], '395026260': [0, 5.48, 10.2], '395026262': [1, 4.56, 10.2], '395026263': [1, 4.84, 9.4], '395026265': [0, 5.31, 9.9], '395026266': [0, 3.65, 9.3], '395026267': [0, 4.65, 9.2]};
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

// Geylang Road's south side from the Lorong 24A corner to Lorong 26, west to east. [way, number, storeys, wall, look, signs]
const ROW = [
  ['395026267', '460', 4, '#ece4c4', 'a cream four-storey shophouse with green window frames beside the Yong He corner, under a green awning', 'The source way is named Yong He Eating House.'],
  ['395026243', '462', 3, '#efece4', 'a white three-storey shophouse with dark window frames over a beauty shop under a yellow board', 'The boards read Nails, Lash and TOTAL.'],
  ['395026266', '464', 3, '#ece8de', 'a white three-storey shophouse with green and white casements over a shop behind folding grilles'],
  ['395026263', '466', 3, '#ece8de', 'a white three-storey shophouse with louvred vents over a shop behind folding grilles, under a dark board lettered in Chinese', 'The board names a Shanghai trading company.'],
  ['395026259', '468', 3, '#b8b4ac', 'a grey three-storey building with ribbon windows, lettered in red Chinese characters along its fascia, over an arcade of claw machines', 'The fascia names a Shanghai trading company and the arcade reads MAY BAN CA.'],
  ['395026256', '470', 3, '#b8b4ac', 'the east bay of the grey three-storey building with ribbon windows, its fascia lettered in red Chinese characters'],
  ['395026244', '472', 2, '#efece4', 'an ornate two-storey shophouse with cream shutters, a restaurant under a green board and a hair salon', 'The boards read QUAN AN VIETNAM and Elegance Hair Salon.'],
  ['395026253', '474', 2, '#efece4', 'an ornate two-storey shophouse with brown louvred shutters under arched heads'],
  ['395026255', '476', 2, '#efece4', 'an ornate two-storey shophouse with brown louvred shutters'],
  ['395026265', '478', 2, '#efece4', 'an ornate two-storey shophouse with red-brown shutters over a pet shop', 'The board reads PAWS AND WOOFERS.'],
  ['395026252', '480', 2, '#f2f0ea', 'an ornate two-storey shophouse with white-framed glass windows over a glass shopfront'],
  ['395026250', '482', 2, '#ecdcc8', 'an ornate two-storey shophouse with peach louvred shutters over a shop with a red board'],
  ['395026262', '484', 2, '#efece4', 'an ornate two-storey shophouse with brown louvred shutters'],
  ['395026260', '486', 2, '#ecdcc8', 'an ornate two-storey shophouse with peach louvred shutters, the last before the Lorong 26 corner'],
];

export const lorong26 = [
  // West side, Guillemard Road to Geylang Road.
  plot({ id: 'l26-guillemard-view', way: '390829567', storeys: 6, colours: { wall: '#d8dadc', frame: '#3a3c3e', glass: '#2e3438' }, frames: ['2853', '2855'],
    label: 'No. 329A Guillemard Road, the Lorong 26 corner', address: '329A Guillemard Road (the source tag), at the west corner of Lorong 26',
    look: 'a grey and white apartment block of six storeys on the west corner of Guillemard Road and Lorong 26, its windows in projecting dark-framed bays, behind a white balustrade wall',
    signs: 'A board on its Guillemard Road side reads Guillemard View, as the source way names it.',
    windows: grid(spread(32.09, 8, 1.6), floors(5, 4.1, 3.2), 1.6, 2),
    blocks: [...spread(32.09, 8, 2.4).flatMap(([a, b]) => [[a, r2(a + .25)], [r2(b - .25), b]]).map(u => plain('dark bay frame', u, [3.8, 19.4], '#4a4c4e', .3, .3)), plain('balustrade wall', [.3, 31.8], [0, 1.2], '#efeeea', .8, .2)] }),
  plot({ id: 'l26-30', way: '390829568', storeys: 9, colours: { wall: '#ece8de', frame: '#3a3c3e', glass: '#2e3438' }, frames: ['2857'],
    label: 'No. 30 Lorong 26 Geylang', address: '30 Lorong 26 Geylang (the source tag)',
    look: 'a cream apartment block of about nine storeys on the west side of Lorong 26, its balconies in rounded white bays, with a driveway and a low wall lettered Apartments 30',
    signs: 'The wall reads Guillemard Apartments, as the source way names it.',
    blocks: spread(25.13, 3, 4.4, 1.0).map(u => plain('rounded balcony bay', u, [3.6, 28.6], '#f2f0ea', .6, 1.0)) }),
  plot({ id: 'l26-28', way: '390829569', storeys: 8, colours: { wall: '#5a5c60', frame: '#2a2c2e', glass: '#3a4a56' }, frames: ['2859'],
    label: 'No. 28 Lorong 26 Geylang', address: '28 Lorong 26 Geylang (the source tag)',
    look: 'a charcoal-grey modern apartment block of about eight storeys on the west side of Lorong 26, with glass-railed balconies and an orange strip, over a gated car park entrance',
    signs: 'The source way is named Imperial Residences.',
    blocks: [...floors(7, 3.8, 3.2).map(b => plain('glass balcony rail', [1.0, 16.8], [r2(b), r2(b + 1.0)], '#8aa0a8', .6, .05)), plain('orange strip', [15.6, 16.2], [3.6, 26.0], '#e0802a', .1, .1)] }),
  plot({ id: 'l26-temple-garden', way: '390832524', storeys: 1, height: 3.6, roof: { type: 'gable', ridge: 5.2, ridgeDepth: .4, overhang: .6, colour: '#7a3a2a' }, colours: { wall: '#7a9a8a', frame: '#3a3836', glass: '#2e3438' }, frames: ['2861', '2863'],
    label: 'No. 14 Lorong 26 Geylang', address: '14 Lorong 26 Geylang (the source tag)',
    look: 'an overgrown temple garden set back on the west side of Lorong 26, with a small pavilion under an upturned Chinese roof, a shrine and a green timber hut under a red roof',
    windows: [] }),
  plot({ id: 'l26-guilin-court', way: '393447555', storeys: 8, colours: { wall: '#ece6d8', frame: '#3a3c3e', glass: '#2e3438' }, frames: ['2865', '2867'],
    label: 'No. 10 Lorong 26 Geylang', address: '10 Lorong 26 Geylang (the source tag)',
    look: 'a cream and white apartment block of about eight storeys on the west side of Lorong 26, banded at its second floor, behind a low wall lettered 10 Guilin Court',
    signs: 'The wall reads Guilin Court, as the source way names it.',
    blocks: [plain('band', span(30.47), [6.6, 7.2], '#d8d0c0', .1, .2), plain('low wall', [.3, 30.2], [0, 1.4], '#ece6d8', .8, .2)] }),
  plot({ id: 'l26-8', way: '394867807', storeys: 7, colours: { wall: '#ecebe6', frame: '#5a5e60', glass: '#3a4a56' }, frames: ['2869', '2871'],
    label: 'No. 8 Lorong 26 Geylang', address: '8 Lorong 26 Geylang (the source tag)',
    look: 'a white and grey apartment block of about seven storeys on the west side of Lorong 26, with grey-framed balconies over a gated car park entrance',
    signs: 'A wall plaque reads La Fleur, as the source way names it.',
    blocks: floors(6, 3.8, 3.2).map(b => plain('grey balcony', [1.0, 13.8], [r2(b), r2(b + 1.0)], '#9a9ea2', .5, .1)) }),
  plot({ id: 'l26-6', way: '394867805', storeys: 6, colours: { wall: '#f2f0ea', frame: '#5a5e60', glass: '#3a4a56' }, frames: ['2873'],
    label: 'No. 6 Lorong 26 Geylang', address: '6 Lorong 26 Geylang (the source tag)',
    look: 'a white apartment block of six storeys on the west side of Lorong 26, its front set with rows of arched windows over an arched car park entrance',
    signs: 'The lettering over its entrance reads Le Arc 6.',
    windows: grid(spread(14.79, 4, 1.6), floors(5, 4.1, 3.2), 1.6, 2), blocks: spread(14.79, 4, 1.8).flatMap(u => floors(5, 5.7, 3.2).map(b => plain('arched head', u, [r2(b), r2(b + .3)], '#e8e6e0', .05, .1))) }),
  plot({ id: 'l26-4', way: '394832287', storeys: 5, colours: { wall: '#f0e2dc', frame: '#5a5048', glass: '#3a3a38' }, frames: ['2875', '2877'],
    label: 'No. 4 Lorong 26 Geylang', address: '4 Lorong 26 Geylang (the source tag)',
    look: 'a pale pink apartment block of five storeys on the west side of Lorong 26, with tall arched balconies, behind a pink wall and gates' }),
  plot({ id: 'l26-2', way: '394867803', storeys: 5, colours: { wall: '#ece4c8', frame: '#4a4c3e', glass: '#2e3438' }, frames: ['2877', '2879', '2881'],
    label: 'No. 2 Lorong 26 Geylang', address: '2 Lorong 26 Geylang (the source tag)',
    look: 'an older cream walk-up block of five storeys on the west side of Lorong 26, with small windows and hoods, behind a cream wall numbered 2',
    blocks: [plain('cream wall', [.3, 16.5], [0, 1.6], '#e4dcc0', .8, .2)] }),
  { ...plot({ id: 'l26-488', way: '395026247', storeys: 2, height: 7.6, roof: { type: 'hip', ridge: 10.2, colour: '#b4553d' }, colours: { wall: '#ecd4cc', frame: '#3a7ab8', glass: '#2e3438', trim: '#3a7ab8' }, frames: ['2883', '2885', '2887'], review: 6.5,
    label: 'No. 488 Lorong 26 Geylang, the Geylang Road corner', address: '488 Lorong 26 Geylang (the source tag), at the west corner of Geylang Road',
    look: 'a pink two-storey heritage house with blue louvred shutters and blue eaves under a red tiled roof, behind a pink wall on the west corner of Lorong 26 and Geylang Road, its porch carried on ornate columns',
    signs: 'A yellow board at the corner names a hotel.',
    windows: grid(spread(23.57, 7, 1.2), [4.3], 1.8, 2), blocks: spread(23.57, 7, 1.0).map(u => plain('blue louvred shutters', u, [4.33, 6.07], '#3a7ab8', .04, .006)) }), heldFlat: true },
  // East side, Guillemard Road to Geylang Road.
  plot({ id: 'l26-31', way: '390823951', storeys: 8, colours: { wall: '#f2f0ea', frame: '#5a5e60', glass: '#3a4a56' }, frames: ['2857', '2859'],
    label: 'No. 31 Lorong 26 Geylang', address: '31 Lorong 26 Geylang (the source tag)',
    look: 'a white apartment block of eight storeys on the east side of Lorong 26, with bays of grey-framed windows, behind a white wall lettered 31 Lorong 26 Geylang',
    signs: 'The wall reads Blossom View, as the source way names it.',
    blocks: [plain('white wall', [.3, 28.2], [0, 1.4], '#ecebe6', .8, .2)] }),
  plot({ id: 'l26-temple-houses', way: '390823952', storeys: 1, height: 3.4, roof: { type: 'gable', ridge: 5.4, ridgeDepth: .4, overhang: .6, colour: '#b4553d' }, colours: { wall: '#f2f0ea', frame: '#8a2a22', glass: '#3a2a22' }, frames: ['2861', '2863'],
    label: 'Lorong 26 Geylang, east side, the temple houses', address: 'East side of Lorong 26 Geylang, Nos. 21 and 23',
    look: 'two single-storey temple houses numbered 21 and 23 on the east side of Lorong 26, under red tiled roofs with upturned ridges, behind red lanterns and a yellow canopy, with a terracotta apartment block of about eight storeys behind them',
    signs: 'A red board over No. 21 is lettered in Chinese.',
    windows: [], blocks: [plain('red board', [1.0, 8.0], [2.4, 2.9], '#a8282a', .05, .04), plain('yellow canopy', [10.5, 19.8], [2.4, 2.7], '#e8c040', .6, 1.0)],
    upper: [volume('terracotta apartment block', .5, 19.9, 3.4, 26.0, '#d8805a', { back: 8.0, depth: 10, windows: grid(spread(19.4, 5, 1.6).map(u => [r2(u[0] + .5), r2(u[1] + .5)]), floors(6, 7.3, 3.2), 1.6, 2) })] }),
  plot({ id: 'l26-grey-block', way: '390823949', storeys: 8, colours: { wall: '#9aa2aa', frame: '#3a3c3e', glass: '#3a4a56' }, frames: ['2865'],
    label: 'Lorong 26 Geylang, east side, the grey block', address: 'East side of Lorong 26 Geylang',
    look: 'a grey and white apartment block of about eight storeys on the east side of Lorong 26, with a zigzag stair down one side and a car park entrance behind a red slatted gate',
    blocks: [plain('red slatted gate', [6.0, 17.5], [0, 1.8], '#8a2a22', .5, .1)] }),
  plot({ id: 'l26-9', way: '390554814', storeys: 9, colours: { wall: '#ecebe6', frame: '#5a5e60', glass: '#3a4a56' }, frames: ['2867', '2869', '2871'],
    label: 'No. 9 Lorong 26 Geylang', address: '9 Lorong 26 Geylang (the source tag)',
    look: 'a white apartment block of about nine storeys on the east side of Lorong 26, with deep balconies over a car park floor, behind a fence of grey slats',
    signs: 'The source way is named Casa Aerata.',
    blocks: [plain('grey slatted fence', [.3, 34.1], [0, 2.0], '#5a5c60', .8, .1), ...floors(8, 3.8, 3.2).map(b => plain('balcony', [1.0, 33.4], [r2(b), r2(b + 1.0)], '#d8dadc', .5, .1))] }),
  plot({ id: 'l26-5b', way: '394832289', storeys: 7, colours: { wall: '#f2f2ee', frame: '#5a6a72', glass: '#3a6a72' }, frames: ['2873', '2875'],
    label: 'No. 5B Lorong 26 Geylang', address: '5B Lorong 26 Geylang (the source tag)',
    look: 'a white apartment block of about seven storeys on the east side of Lorong 26, with walls of tinted glass, behind a striped grey wall lettered Rezi26',
    signs: 'The wall reads Rezi26.',
    blocks: [plain('striped grey wall', [.3, 12.2], [0, 2.2], '#a8aaac', .8, .2)] }),
  plot({ id: 'l26-5', way: '394832292', storeys: 7, colours: { wall: '#f2f2ee', frame: '#5a6a72', glass: '#3a6a72' }, frames: ['2875', '2877'],
    label: 'No. 5 Lorong 26 Geylang', address: '5 Lorong 26 Geylang (the source tag)',
    look: 'the set-back block of the same white apartments of about seven storeys, behind the striped grey wall' }),
  plot({ id: 'l26-5a', way: '391004833', storeys: 7, colours: { wall: '#f2f2ee', frame: '#5a6a72', glass: '#3a6a72' }, frames: ['2877', '2879', '2881'],
    label: 'No. 5A Lorong 26 Geylang', address: '5A Lorong 26 Geylang (the source tag)',
    look: 'a white apartment block of about seven storeys on the east side of Lorong 26, with glass-railed balconies, behind the striped grey wall up to the service lane',
    blocks: [plain('striped grey wall', [.3, 25.3], [0, 2.2], '#a8aaac', .8, .2), ...floors(6, 3.8, 3.2).map(b => plain('glass balcony rail', [1.0, 24.6], [r2(b), r2(b + 1.0)], '#a8c0c8', .5, .05))] }),
  plot({ id: 'l26-old-block', way: '394942324', storeys: 4, colours: { wall: '#e8e4dc', frame: '#3a3c3e', glass: '#2e3438' }, frames: ['2883', '2885'],
    label: 'Lorong 26 Geylang, east side, the blank-walled block', address: 'East side of Lorong 26 Geylang, at Geylang Road',
    look: 'an old four-storey building on the east side of Lorong 26 near Geylang Road, its lane side a weathered white wall with a few windows, beside an open car park',
    windows: grid([[2.0, 3.6], [8.0, 9.6]], [10.6], 1.2, 2) }),
  ...ROW.map(([w, number, storeys, wall, look, signs]) => plot({ id: `gr-${number}`, way: w, storeys, height: storeys === 2 ? 8.6 : r2(storeys * 3.2 + .4), road: 'Geylang Road',
    roof: storeys === 2 ? { type: 'gable', ridge: 10.8, ridgeDepth: .5, overhang: .4, colour: '#9a5a44' } : undefined, colours: { wall, frame: '#4a4440', glass: '#2e3438' }, frames: ['2890', '2893', '2895'],
    label: `No. ${number} Geylang Road`, address: `${number} Geylang Road`, look: `${look}, on the south side of Geylang Road between Lorongs 24A and 26`, signs,
    windows: storeys === 2 ? [{ u: [r2(W(w) / 2 - 1.1), r2(W(w) / 2 - .15)], h: [5.0, 7.0], panes: 2, out: .02 }, { u: [r2(W(w) / 2 + .15), r2(W(w) / 2 + 1.1)], h: [5.0, 7.0], panes: 2, out: .02 }] : undefined,
    blocks: [plain('blank board', [.2, r2(W(w) - .2)], [3.0, 3.6], '#2a2a2c', .05, .04)] })),
];
export const lorong26Frame = laneFrame, lorong26Layout = laneLayout, lorong26Upper = laneUpper, lorong26Reviews = laneReviews, lorong26Sides = laneSides;
