// Sims Avenue's south side from No. 472 to No. 512, between Lorong 31's east side and Lorong 35, from the Lorong 35
// extract of 2 December 2026 and KartaView's drive of 24 May 2023 east along Sims Avenue (sequence 8348649, frames
// 2832-2842). West of Lorong 33 the row is cream shophouses with louvred shutters, a white house over a bakery, a
// green-windowed clan association and grey ornate houses; east of Lorong 33 it is a uniform row of white ornate
// shophouses with maroon arched windows under a red tiled roof, used as showrooms. Every plot is photographed massing
// on its source outline, matched to the frames by its position along the avenue, with openings placed by estimate.
// Heights follow storey counts and carry about ±2 m. Every building is unnamed for now, its boards drawn blank.
// See docs/sims-472-512-brief.md.
import { way, laneFrame, laneLayout, laneUpper, laneReviews, laneSides } from './lane-house-layout.mjs';
import { kv } from './sims-avenue-north-layout.mjs';
import { plain, r2 } from './lorong-25-layout.mjs';

const ROAD = 'Sims Avenue', SEQ = '8348649';
const note = ' It is seen in KartaView\'s drive of 24 May 2023 along Sims Avenue (open question 84), which shows no party walls to place a frame by, so it is modelled as photographed massing on its source outline: colours, storeys, roofs and main features as photographed, with openings placed by estimate.';
// Each outline's front edge, its width and the front's distance from Sims Avenue's centreline, measured from the outlines.
const EDGE = { '683933990': [2, 5.55, 13.3], '683933991': [2, 5.54, 13.2], '683933993': [2, 5.55, 13.2], '683933994': [2, 5.55, 13.1], '683933996': [2, 5.55, 13.1],
  '683933997': [2, 5.55, 13.0], '454442984': [2, 5.49, 12.9], '454442983': [0, 8.82, 12.8], '683933985': [3, 4.7, 10.0], '454444239': [0, 5.08, 9.3], '683933984': [0, 4.79, 9.7],
  '683933982': [0, 5.34, 10.0], '683933980': [0, 4.61, 10.2], '683933979': [0, 5.19, 10.3], '683933977': [0, 5.43, 10.4], '683933976': [0, 5.13, 10.9], '683933973': [0, 4.69, 10.9],
  '683933972': [0, 4.89, 10.9], '683933970': [0, 5.78, 10.9], '683933969': [0, 4.52, 10.9], '683933967': [0, 6.11, 10.9], '683933987': [1, 11.94, 11.0] };

// One two-storey shophouse front: `count` upper windows, the shopfront behind the five-foot way, and any boards or awnings.
const shop = (w, number, { wall, frame = '#3a3836', shutter, arched, count = 2, look, signs, frames, extra = [], height = 8.6, heldFlat }) => {
  const [front, W, d] = EDGE[w], step = W / count, ws = Array.from({ length: count }, (_, k) => [r2(k * step + step / 2 - Math.min(.8, step / 3)), r2(k * step + step / 2 + Math.min(.8, step / 3))]);
  return {
    id: `sims-${number}`, buildingIds: [w], kind: 'unnamed', unnamed: true, frontEdge: front, reviewRoad: ROAD, review: { distance: r2(d + 2.5), pitch: 10 },
    shellInset: .3, upperInset: .15, ceiling: .2, fiveFootWay: .02, height, roof: { type: 'gable', ridge: r2(height + 2.2), ridgeDepth: .5, overhang: .4, colour: '#9a5a44' },
    colours: { wall, trim: wall, frame, glass: '#2e3438', back: '#3a3836', floor: '#a8a296', pier: wall },
    name: `No. ${number} Sims Avenue (May 2023 massing, occupant not identified)`, address: `${number} Sims Avenue (the source tag)`,
    evidence: `KartaView panoramas of May 2023 show ${look}, in the row of two-storey shophouses on the south side of Sims Avenue ${number < 488 ? 'west' : 'east'} of Lorong 33.${signs ? ' ' + signs : ''} Listings could not be checked (open question 84), so no name is given${signs ? ' and the lettering is not drawn' : ''}. Its height follows its 2 storeys and carries about ±2 m.` + note,
    sources: [way(w), ...frames.map(f => kv(SEQ, f))],
    windows: ws.map(u => ({ u, h: [arched ? 4.8 : 5.0, 7.0], panes: 2, out: .02 })),
    blocks: [...(shutter ? ws.map(u => plain(arched ? 'arched window frame' : 'louvred shutters', [r2(u[0] + .03), r2(u[1] - .03)], [5.03, 6.97], shutter, .04, .006)) : []),
      plain('shopfront', [.4, r2(W - .4)], [0, 3.0], '#3a3836', .006, .01), ...extra],
    ...(heldFlat ? { heldFlat: true } : {}),
  };
};
const awning = (w, colour) => plain('awning', [.3, r2(EDGE[w][1] - .3)], [2.6, 3.0], colour, .9, 1.4);
const board = (w, colour) => plain('blank board', [.4, r2(EDGE[w][1] - .4)], [3.1, 3.7], colour, .05, .04);
const showroom = (w, number, extra, look, signs) => shop(w, number, { wall: '#f2f0ea', shutter: '#7a2a2e', arched: true, count: 3, frames: ['2838', '2840', '2841', '2842'],
  look: look ?? 'a white ornate shophouse with three maroon arched windows under a red tiled roof, over a showroom', signs, extra });

export const sims472 = [
  // West of Lorong 33, east to west along each front.
  ...[['683933990', 472], ['683933991', 474], ['683933993', 476]].map(([w, n]) => shop(w, n, { wall: '#ece4cc', shutter: '#e8e0d0', height: 9.0, frames: ['2832', '2834'],
    look: 'a cream shophouse with louvred shutters across its upper floor over a shop under a brown awning', signs: n === 476 ? 'Its board is numbered 476.' : undefined, extra: [awning(w, '#7a4a32'), board(w, '#e8d8a8')] })),
  shop('683933994', 478, { wall: '#f2f0ea', frame: '#3a3c3e', frames: ['2834', '2835'], look: 'a white shophouse over a shop under a blue awning', signs: 'Its board names a bakery.', extra: [awning('683933994', '#2a5aa8'), board('683933994', '#f2f0ea')] }),
  shop('683933996', 480, { wall: '#f2f0ea', shutter: '#2e8a5a', frames: ['2835'], look: 'an ornate shophouse with green-shuttered windows over a red and green front, used as a clan association',
    signs: 'Its board names a clan association.', extra: [plain('green front', [.4, 5.15], [0, 3.0], '#2e7a4a', .006, .01), board('683933996', '#c0303a')] }),
  ...[['683933997', 482], ['454442984', 484]].map(([w, n]) => shop(w, n, { wall: '#c8cacc', shutter: '#e8e8e4', frames: ['2835', '2837'], look: 'a grey ornate shophouse with white-framed windows' })),
  shop('454442983', 486, { wall: '#c8cacc', shutter: '#e8e8e4', count: 3, frames: ['2837'], look: 'a grey ornate corner shophouse at the west corner of Lorong 33, over a spa', signs: 'Its board names a spa.', extra: [board('454442983', '#2a2a2c')] }),
  // East of Lorong 33, from the corner to Lorong 35.
  shop('683933985', '488A', { wall: '#ece4d0', shutter: '#7a2a2e', arched: true, count: 1, frames: ['2837', '2838'], look: 'a cream ornate corner shophouse with an arched window under a red tiled roof at the east corner of Lorong 33, where the lane curves into the avenue',
    signs: 'The source way names it PK Records.', heldFlat: true }),
  showroom('454444239', 488, [awning('454444239', '#e0702e')], 'a white ornate shophouse with maroon arched windows under a red tiled roof, over a shop under an orange awning'),
  showroom('683933984', 490, [awning('683933984', '#e0702e')], 'a white ornate shophouse with maroon arched windows under a red tiled roof, over a shop under an orange awning'),
  ...[['683933982', 492], ['683933980', 494], ['683933979', 496], ['683933977', 498], ['683933976', 500], ['683933973', 502], ['683933972', 504], ['683933970', 506], ['683933969', 508], ['683933967', 510]]
    .map(([w, n]) => showroom(w, n, [board(w, '#1e2a4a')], undefined, 'Boards along the row name kitchen and bathroom brands.')),
  shop('683933987', 512, { wall: '#f2f0ea', shutter: '#7a2a2e', arched: true, count: 4, frames: ['2842'], look: 'a white ornate corner shophouse with maroon arched windows under a red tiled roof at the west corner of Lorong 35, over a showroom with blue boards',
    extra: [board('683933987', '#2a4a9a')] }),
];
export const sims472Frame = laneFrame, sims472Layout = laneLayout, sims472Upper = laneUpper, sims472Reviews = laneReviews, sims472Sides = laneSides;
