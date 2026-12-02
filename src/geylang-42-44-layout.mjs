// Geylang Road from Lorong 42 to No. 714 on the south side, and from the red-fronted building east of Lorong 37 to
// Lorong 41 on the north side, from the Geylang Road extract of 2 December 2026 east of Lorong 42 and KartaView's drive
// of 16 May 2023 west along Geylang Road (sequence 8344809, frames 479-487 and 2514-2518). The south side is a terrace
// of narrow two-storey ornate shophouses in white, cream, yellow, pink and blue; the north side is a row of low
// shophouses and ornate brown shophouses with arched windows on either side of Lorong 39. Every plot is photographed
// massing on its source outline, matched to the frames by its position along the road, with openings placed by
// estimate. The terrace's houses are about 5 m wide and the frames about 15 m apart, so their colours are approximate.
// Heights follow storey counts and carry about ±2 m. Every building is unnamed for now, its boards drawn blank.
// See docs/geylang-42-44-brief.md.
import { way, laneFrame, laneLayout, laneUpper, laneReviews, laneSides } from './lane-house-layout.mjs';
import { kv } from './sims-avenue-north-layout.mjs';
import { grid, spread, plain, r2 } from './lorong-25-layout.mjs';

const ROAD = 'Geylang Road', SEQ = '8344809';
const note = ' It is seen in KartaView\'s drive of 16 May 2023 along Geylang Road (open question 84), which shows no party walls to place a frame by, so it is modelled as photographed massing on its source outline: colours, storeys, roofs and main features as photographed, with openings placed by estimate.';
// Each outline's front edge, its width and the front's distance from Geylang Road's centreline, measured from the outlines.
const EDGE = { '395021707': [2, 6.5, 8.9], '395021665': [3, 5.27, 8.9], '395021732': [2, 5.72, 8.9], '395021737': [3, 4.38, 8.9], '395021705': [2, 5.26, 9.0], '395021741': [3, 5.26, 9.0],
  '395021746': [2, 5.51, 9.0], '395021670': [3, 5.2, 9.0], '395021674': [2, 4.78, 9.0], '395021710': [3, 5.43, 9.1], '395021677': [2, 4.83, 9.1], '395021681': [3, 5.71, 9.1],
  '395021653': [2, 4.5, 9.1], '395021684': [3, 5.55, 9.2], '395021691': [2, 5.69, 9.2], '395021662': [3, 5.15, 9.2], '395021668': [2, 5.06, 9.2], '395021701': [3, 5.26, 9.2],
  '395021714': [2, 4.95, 9.3], '395021717': [3, 5.16, 9.3], '395021685': [2, 5.29, 9.3], '395021721': [3, 5.02, 9.3], '454444262': [3, 61.42, 13.5], '454444289': [2, 35.28, 30.4], '454444288': [2, 56.7, 11.8] };
const W = w => EDGE[w][1];
const tiled = h => ({ type: 'gable', ridge: r2(h + 2.2), ridgeDepth: .5, overhang: .4, colour: '#9a5a44' });

const plot = ({ id, w, storeys = 2, height = 8.4, side, label, address, wall, frame = '#3a3836', look, signs, frames, noReview, windows, blocks = [] }) => {
  const [front, Wd, d] = EDGE[w];
  return {
    id, buildingIds: [w], kind: 'unnamed', unnamed: true, frontEdge: front, reviewRoad: ROAD, ...(noReview ? { noReview: true } : { review: { distance: r2(d + 2.5), pitch: 10 } }),
    shellInset: .3, upperInset: .15, ceiling: .2, fiveFootWay: .02, height, roof: tiled(height),
    colours: { wall, trim: wall, frame, glass: '#2e3438', back: '#3a3836', floor: '#a8a296', pier: wall },
    name: `${label} (May 2023 massing, occupant not identified)`, address,
    evidence: `KartaView panoramas of May 2023 show ${look} on the ${side} side of Geylang Road.${signs ? ' ' + signs : ''} Listings could not be checked (open question 84), so no name is given${signs ? ' and the lettering is not drawn' : ''}. Its height follows its ${storeys} storeys and carries about ±2 m.` + note,
    sources: [way(w), ...frames.map(f => kv(SEQ, f))],
    windows: windows ?? [{ u: [.5, r2(Wd - .5)], h: [4.8, 6.8], panes: 2, out: .02 }], blocks,
  };
};
// A narrow ornate shophouse of the south terrace.
const shop = (w, n, wall, shutter, look, frames, extra = []) => plot({ id: `gs-${n}`, w, side: 'south', wall, frames, label: `No. ${n} Geylang Road`, address: `${n} Geylang Road (the source tag)`,
  look: `${look}, in the terrace of two-storey ornate shophouses between Lorong 42 and No. 714`,
  blocks: [plain('louvred shutters', [.53, r2(W(w) - .53)], [4.83, 6.77], shutter, .04, .006), plain('pilaster', [.02, .3], [0, 8.0], '#f2f0ea', .006, .01), plain('shopfront', [.4, r2(W(w) - .4)], [0, 3.0], '#3a3836', .006, .01), ...extra] });
const board = (w, colour) => plain('blank board', [.4, r2(W(w) - .4)], [3.1, 3.7], colour, .05, .04);
const white = '#f2f0ea', cream = '#ece4cc';

export const geylang4244 = [
  // South side, Lorong 42 to No. 714, west to east.
  shop('395021707', 672, cream, '#7a4a32', 'a cream ornate shophouse with brown shutters at the east corner of Lorong 42', ['487', '486']),
  shop('395021665', 674, white, '#e8e4d8', 'a white ornate shophouse with white shutters', ['486']),
  shop('395021732', 676, white, '#e8e4d8', 'a white ornate shophouse over a shop with a red board', ['486'], [board('395021732', '#c0303a')]),
  shop('395021737', 678, white, '#e8e4d8', 'a white ornate shophouse', ['486']),
  shop('395021705', 680, '#e8c860', '#7a4a32', 'a yellow ornate shophouse', ['486', '2514']),
  shop('395021741', 682, '#d8d8d4', '#e8e4d8', 'a grey and white shophouse over a bath and lighting shop', ['2514'], [board('395021741', '#2a2a2c')]),
  shop('395021746', 684, white, '#e8e4d8', 'a white shophouse over a spa', ['2514'], [board('395021746', '#2a2a2c')]),
  shop('395021670', 686, white, '#e8e4d8', 'a white ornate shophouse', ['2514']),
  shop('395021674', 688, '#d8d8d4', '#e8e4d8', 'a grey and white ornate shophouse', ['2514']),
  shop('395021710', 690, '#d8a860', '#7a4a32', 'an ochre ornate shophouse', ['2514', '483']),
  shop('395021677', 692, white, '#e8e4d8', 'a white ornate shophouse', ['483']),
  shop('395021681', 694, white, '#e8e4d8', 'a white ornate shophouse', ['483']),
  shop('395021653', 696, '#e8d8a8', '#7a4a32', 'a beige ornate shophouse', ['483', '482']),
  shop('395021684', 698, '#e8b0b4', '#f2f0ea', 'a pink ornate shophouse', ['483', '482']),
  shop('395021691', 700, '#7a2a2e', '#2a2a2c', 'a maroon shophouse painted with an opera mask over a bar', ['482'], [board('395021691', '#2a2a2c')]),
  shop('395021662', 702, '#d8ece8', '#3a8a8a', 'a white ornate shophouse with teal-framed windows', ['482']),
  shop('395021668', 704, '#d8e4f0', '#3a6ab0', 'a white and pale blue ornate shophouse with blue-framed windows', ['482']),
  shop('395021701', 706, '#e8c860', '#7a4a32', 'a yellow ornate shophouse', ['480']),
  shop('395021714', 708, white, '#e8e4d8', 'a white ornate shophouse over an aquarium shop', ['480'], [board('395021714', '#2a5aa8')]),
  shop('395021717', 710, white, '#e8e4d8', 'a white ornate shophouse', ['480']),
  shop('395021685', 712, white, '#e8e4d8', 'a white ornate shophouse over a shop with a dark board', ['480', '479'], [board('395021685', '#2a2a2c')]),
  shop('395021721', 714, white, '#e8e4d8', 'a white ornate shophouse at the east end of the terrace', ['479']),
  // North side, west to east.
  plot({ id: 'gn-39-west', w: '454444262', side: 'north', label: 'Geylang Road, north side, the row west of Lorong 39', address: 'North side of Geylang Road, west of Lorong 39', wall: '#b88a6a', frames: ['487', '486', '2514', '483'],
    look: 'a row of two-storey shophouses west of Lorong 39: low houses under red tiled roofs by the blue building, a pink and yellow ornate pair over an eating house, then ornate brown shophouses with arched windows over a window-film shop and a seafood restaurant',
    signs: 'The boards name a window-film company and a Vietnamese seafood restaurant.',
    windows: grid(spread(61.42, 18, 1.4), [5.0], 1.8, 2),
    blocks: [plain('low grey shophouses', [.02, 14.0], [.2, 8.2], '#c8c4bc', .006, .01), plain('pink and yellow pair', [14.2, 24.0], [.2, 8.2], '#e8b8a0', .006, .01), plain('blank yellow board', [44.0, 54.0], [3.0, 3.6], '#e8c830', .05, .04), plain('shopfronts', [.4, 61.0], [0, 3.0], '#3a3836', .006, .01)] }),
  plot({ id: 'gn-39-41-rear', w: '454444289', side: 'north', noReview: true, label: 'Geylang Road, north side, the building behind the row east of Lorong 39', address: 'North side of Geylang Road, east of Lorong 39', wall: '#b88a6a', frames: ['482'],
    look: 'a two-storey building standing behind the row east of Lorong 39, out of sight of the road, taken to match it' }),
  plot({ id: 'gn-39-41', w: '454444288', side: 'north', label: 'Geylang Road, north side, the row from Lorong 39 to Lorong 41', address: 'North side of Geylang Road between Lorong 39 and Lorong 41', wall: '#b88a6a', frames: ['482', '480'],
    look: 'a long row of ornate two-storey shophouses between Lorongs 39 and 41, brown and pink with tall arched windows over shops under green awnings', signs: 'A board names a hotel.',
    windows: grid(spread(56.7, 16, 1.2), [4.8], 2.0, 2), blocks: [plain('green awnings', [.4, 56.3], [2.6, 3.0], '#2e6a4a', .8, 1.2), plain('shopfronts', [.4, 56.3], [0, 3.0], '#3a3836', .006, .01)] }),
];
export const geylang4244Frame = laneFrame, geylang4244Layout = laneLayout, geylang4244Upper = laneUpper, geylang4244Reviews = laneReviews, geylang4244Sides = laneSides;
