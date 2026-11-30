// Lorong 30 from Guillemard Road to Geylang Road, from the Lorong 28 extract of 30 November 2026, which holds the whole
// lane, and KartaView's drive of 16 May 2023 up it (sequence 8344809, frames 2633-2659). The west side is apartment
// blocks with two three-storey terrace houses among them; the east side has apartment blocks at its south end and a
// terrace of two-storey houses at its north end. Every plot is photographed massing on its source outline, matched to
// the frames by its order along the lane, with openings placed by estimate. Heights follow storey counts and carry about
// ±2 m, ±4 m for five storeys or more. Every building is unnamed for now, its boards drawn blank.
// See docs/lorong-30-brief.md.
import { way, laneFrame, laneLayout, laneUpper, laneReviews, laneSides } from './lane-house-layout.mjs';
import { kv } from './sims-avenue-north-layout.mjs';
import { grid, spread, floors, span, plain, r2 } from './lorong-25-layout.mjs';

const LANE = 'Lorong 30 Geylang';
const note = ' It is seen in KartaView\'s drive of 16 May 2023 (open question 84), which shows no party walls to place a frame by, so it is modelled as photographed massing on its source outline: colours, storeys, roofs and main features as photographed, with openings placed by estimate.';
// Each outline's front edge, its width and the front's distance from its street's centreline, measured from the outlines.
const EDGE = {'394946104': [2, 10.03, 11.5], '394946100': [1, 7.4, 11.3], '394946105': [1, 6.82, 18.1], '394946101': [1, 6.97, 18.0], '394942330': [0, 15.22, 8.8], '394942328': [1, 29.97, 8.7], '679016717': [3, 19.88, 8.0], '395019666': [2, 20.22, 10.3], '395019658': [1, 13.49, 13.4], '395019651': [2, 13.49, 20.5], '395019665': [2, 16.99, 11.8], '395019670': [3, 33.13, 9.3], '395019653': [3, 6.33, 9.4], '395019660': [3, 7.69, 9.3], '395019655': [0, 6.07, 9.2], '763161973': [2, 5.59, 9.2], '395019668': [3, 6.08, 9.1], '395019669': [3, 7.52, 9.0], '395019649': [3, 16.57, 8.8], '395021661': [3, 24.99, 9.2]};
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

const house = (w, number, wall, look, frames) => plot({ id: `l30-${number}`, way: w, storeys: 2, height: 7.2, roof: { type: 'hip', ridge: 9.4, colour: '#b4553d' }, colours: { wall, frame: '#3a3836', glass: '#2e3438' }, frames,
  label: `No. ${number} Lorong 30 Geylang`, address: `${number} Lorong 30 Geylang (the source tag)`, look: `${look}, in the terrace of two-storey houses at the north end of Lorong 30's east side`,
  windows: [{ u: [.6, r2(W(w) - .6)], h: [4.2, 5.8], panes: 3, out: .02 }],
  blocks: [plain('porch canopy', [.2, r2(W(w) - .2)], [2.6, 2.9], '#e8e6e0', .8, 1.6)] });

export const lorong30 = [
  // West side, Guillemard Road to Geylang Road.
  plot({ id: 'l30-36', way: '394946104', storeys: 6, colours: { wall: '#ece4d4', frame: '#3a6a8a', glass: '#3a4a56' }, frames: ['2639'],
    label: 'No. 36 Lorong 30 Geylang', address: '36 Lorong 30 Geylang (the source tag)',
    look: 'a cream apartment block of six storeys on the west side of Lorong 30, with bays of white-framed windows over a gated car park numbered 36' }),
  plot({ id: 'l30-34', way: '394946100', storeys: 8, colours: { wall: '#ecebe6', frame: '#3a3c3e', glass: '#3a6a72' }, frames: ['2639', '2641'],
    label: 'No. 34 Lorong 30 Geylang', address: '34 Lorong 30 Geylang (the source tag)',
    look: 'a white apartment block of about eight storeys on the west side of Lorong 30, with green-glass balconies over a base faced in dark stone tiles',
    signs: 'A blue V logo on its front stands for Fuji Vista, as the source way names it.',
    blocks: [plain('dark stone base', span(7.4), [.2, 4.0], '#3a3a3c', .1, .1)] }),
  ...[['394946105', '32', 'a white three-storey terrace house under red tiled eaves, behind a gate and a bed of plants'], ['394946101', '30', 'a white three-storey terrace house under red tiled eaves, its balcony with a yellow board']]
    .map(([w, number, look]) => plot({ id: `l30-${number}`, way: w, storeys: 3, height: 10.0, roof: { type: 'hip', ridge: 11.6, colour: '#b4553d' }, colours: { wall: '#f2f0ea', frame: '#3a3836', glass: '#2e3438' }, frames: ['2641', '2643'],
      label: `No. ${number} Lorong 30 Geylang`, address: `${number} Lorong 30 Geylang (the source tag)`, look: `${look}, on the west side of Lorong 30` })),
  plot({ id: 'l30-28', way: '394942330', storeys: 8, colours: { wall: '#5a5e64', frame: '#2a2c2e', glass: '#3a4a56' }, frames: ['2645'],
    label: 'No. 28 Lorong 30 Geylang', address: '28 Lorong 30 Geylang (the source tag)',
    look: 'a charcoal and white apartment block of about eight storeys on the west side of Lorong 30, behind a grey wall lettered SUITES 28',
    signs: 'The wall reads SUITES 28, as the source way names it.' }),
  plot({ id: 'l30-20', way: '394942328', storeys: 8, colours: { wall: '#ecebe6', frame: '#5a5e60', glass: '#3a6a72' }, frames: ['2647'],
    label: 'No. 20 Lorong 30 Geylang', address: '20 Lorong 30 Geylang (the source tag)',
    look: 'a white and grey apartment block of about eight storeys on the west side of Lorong 30, with bands of green-tinted windows over a car park entrance behind white slatted gates',
    signs: 'A plaque reads the midas, as the source way names it.',
    blocks: [plain('white slatted gate', [.5, 29.5], [0, 1.8], '#e8e8e4', .8, .1)] }),
  // East side, Guillemard Road to Geylang Road.
  plot({ id: 'l30-33', way: '679016717', storeys: 6, colours: { wall: '#ecebe6', frame: '#5a5e60', glass: '#3a4a56' }, frames: ['2635', '2637'],
    label: 'No. 33 Lorong 30 Geylang', address: '33 Lorong 30 Geylang (the source tag)',
    look: 'a white and grey apartment block of about six storeys on the east side of Lorong 30, behind a grey slatted fence',
    signs: 'The source way is named 33 Residences.',
    blocks: [plain('grey slatted fence', [.5, 19.4], [0, 1.8], '#8a8c90', .8, .1)] }),
  plot({ id: 'l30-viento', way: '395019666', storeys: 6, colours: { wall: '#ece4d4', frame: '#8a6a4a', glass: '#3a4a56' }, frames: ['2635', '2637'],
    label: 'Lorong 30 Geylang, east side, the louvred block', address: 'East side of Lorong 30 Geylang',
    look: 'a beige apartment block of about six storeys on the east side of Lorong 30, its balconies screened by timber-coloured louvres',
    signs: 'The source way is named Viento.',
    blocks: floors(5, 3.8, 3.2).map(b => plain('timber louvre screen', [1.0, 19.2], [r2(b), r2(b + 2.2)], '#a8845a', .3, .06)) }),
  plot({ id: 'l30-houses-south', way: '395019658', storeys: 2, height: 7.2, roof: { type: 'hip', ridge: 9.4, colour: '#b4553d' }, colours: { wall: '#f2f0ea', frame: '#3a3836', glass: '#2e3438' }, frames: ['2639', '2641'],
    label: 'Lorong 30 Geylang, east side, the tiled houses', address: 'East side of Lorong 30 Geylang',
    look: 'two-storey houses under red tiled roofs on the east side of Lorong 30, with balconies over their porches behind gates' }),
  plot({ id: 'l30-gated-block', way: '395019651', storeys: 5, colours: { wall: '#f2f2ee', frame: '#5a5e60', glass: '#3a4a56' }, frames: ['2639'],
    label: 'Lorong 30 Geylang, east side, the set-back block', address: 'East side of Lorong 30 Geylang, behind the tiled houses',
    look: 'a white apartment block of about five storeys set back on the east side of Lorong 30, with glass-railed balconies over a car park entrance marked 2.2m MAX HEIGHT' }),
  plot({ id: 'l30-23', way: '395019665', storeys: 5, colours: { wall: '#ece4d4', frame: '#3a6a8a', glass: '#3a6a8a' }, frames: ['2641', '2643'],
    label: 'No. 23 Lorong 30 Geylang', address: '23 Lorong 30 Geylang (the source tag)',
    look: 'a beige apartment block of five storeys on the east side of Lorong 30, with blue-framed windows and an arched cornice, lettered Cosy 23 over its car park',
    signs: 'The front reads Cosy 23.' }),
  plot({ id: 'l30-21', way: '395019670', storeys: 8, colours: { wall: '#d8dadc', frame: '#2a5a9a', glass: '#3a4a56' }, frames: ['2645', '2647'],
    label: 'No. 21 Lorong 30 Geylang', address: '21 Lorong 30 Geylang (the source tag)',
    look: 'a grey and white apartment block of about eight storeys on the east side of Lorong 30, its balconies screened by blue louvres, behind a grey slatted fence',
    signs: 'The source way is named Idyllic Suites.',
    blocks: [plain('grey slatted fence', [.5, 32.6], [0, 1.8], '#7a7c80', .8, .1), ...spread(33.13, 4, 2.4, 2.0).map(u => plain('blue louvre screen', u, [3.8, 26.0], '#2a5a9a', .3, .1))] }),
  house('395019653', '19', '#f2f0ea', 'a white two-storey house under a red awning, its upper windows framed in green', ['2649']),
  house('395019660', '17', '#f2f0ea', 'a white two-storey house behind a grey wall', ['2649', '2651']),
  house('395019655', '15', '#f2f0ea', 'a white two-storey house under a white canopy over its car porch', ['2651']),
  house('763161973', '11', '#ece6d4', 'a cream two-storey house with a bay window over its door', ['2653']),
  house('395019668', '9', '#ece6d4', 'a cream two-storey house with louvred vents and bay windows', ['2653']),
  house('395019669', '7', '#f2f0ea', 'a white two-storey house behind a patterned white fence', ['2655']),
  plot({ id: 'l30-screened-block', way: '395019649', storeys: 5, colours: { wall: '#f2f2ee', frame: '#5a5e60', glass: '#3a4a56' }, frames: ['2653', '2655', '2657'],
    label: 'Lorong 30 Geylang, east side, the screened block', address: 'East side of Lorong 30 Geylang, near Geylang Road',
    look: 'a white apartment block of about five storeys on the east side of Lorong 30, part of its front behind a screen of perforated white metal, behind a patterned white fence',
    blocks: [plain('perforated metal screen', [.5, 8.0], [3.6, 16.0], '#e0e2e4', .3, .05)] }),
  plot({ id: 'l30-corner', way: '395021661', storeys: 2, height: 8.0, colours: { wall: '#ecdcd0', frame: '#f2f0ea', glass: '#2e3438' }, frames: ['2657', '2659'],
    label: 'Lorong 30 Geylang, the Geylang Road corner, east side', address: 'East corner of Lorong 30 and Geylang Road',
    look: 'a two-storey corner building on the east corner of Lorong 30 and Geylang Road, its upper floor faced in red brick with white-shuttered windows over a five-foot way on brown-banded columns',
    windows: grid(spread(24.99, 6, 1.2), [4.6], 1.8, 2),
    blocks: [plain('red brick face', [.2, 24.8], [4.2, 7.4], '#b05040', .006, .01), ...spread(24.99, 6, .4, .3).map(u => plain('column', u, [0, 3.6], '#e8e0d4', .3, .4))] }),
];
export const lorong30Frame = laneFrame, lorong30Layout = laneLayout, lorong30Upper = laneUpper, lorong30Reviews = laneReviews, lorong30Sides = laneSides;
