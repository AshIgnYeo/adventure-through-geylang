// Lorongs 27 and 27A from Geylang Road to Sims Avenue, from the Geylang Road north extract and the Lorong 27 extract of
// 2 December 2026, and KartaView's drives of May 2023: north up Lorong 27 and east along Sims Avenue on 16 May
// (sequence 8344809, frames 1800-1836) and south down Lorong 27A on 23 May (sequence 8346441, frames 5776-5800).
// Lorong 27 has apartment blocks at its south end, then temples, a clan association and small houses on its west side
// and an orange Buddhist centre on its east; Lorong 27A has a large ochre condominium on its west side with a row of
// single-storey houses at its north end, and apartment blocks and associations on its east. Every plot is photographed
// massing on its source outline, matched to the frames by its position along the lane, with openings placed by
// estimate. Heights follow storey counts and carry about ±2 m, ±4 m for five storeys or more. Every building is unnamed
// for now, its boards drawn blank. See docs/lorong-27-brief.md.
import { way, laneFrame, laneLayout, laneUpper, laneReviews, laneSides } from './lane-house-layout.mjs';
import { kv } from './sims-avenue-north-layout.mjs';
import { grid, spread, floors, span, plain, r2 } from './lorong-25-layout.mjs';

const L27 = 'Lorong 27 Geylang', L27A = 'Lorong 27A Geylang', SIMS = 'Sims Avenue';
const DRIVE = { [L27]: ['8344809', '16 May 2023'], [L27A]: ['8346441', '23 May 2023'], [SIMS]: ['8344809', '16 May 2023'] };
// Each outline's front edge, its width and the front's distance from its street's centreline, measured from the outlines.
const EDGE = { '454274532': [1, 31.08, 9.4], '454274531': [2, 16.3, 9.5], '454274534': [1, 21.27, 9.6], '454274529': [1, 11.47, 11.4], '454274517': [0, 5.11, 4.2],
  '454274520': [2, 5.57, 4.2], '454274524': [3, 5.17, 4.3], '454274522': [2, 11.47, 9.1], '454274528': [3, 8.5, 7.6], '454274526': [2, 7.94, 14.2],
  '454438291': [9, 56.07, 10.7], '454438290': [3, 28.76, 33.0], '1223288139': [1, 18.74, 9.2], '454254118': [0, 10.85, 15.0], '475904849': [2, 56.24, 15.7],
  '454438292': [0, 92.77, 40.3], '1223288137': [0, 88.67, 14.6], '454254117': [2, 7.98, 24.9], '454254116': [0, 11.61, 13.6], '454254115': [7, 11.02, 13.5],
  '1223288141': [0, 5.81, 8.0], '1223288142': [0, 5.8, 7.8], '1223288143': [0, 5.8, 7.7], '1223288144': [0, 5.8, 7.5], '1223288145': [0, 5.82, 7.4],
  '454274727': [4, 26.05, 8.9], '742102342': [4, 34.85, 8.3], '454254108': [3, 22.38, 7.6], '454254109': [2, 23.5, 3.9], '454254102': [3, 15.07, 2.9],
  '454254103': [0, 9.14, 3.5], '454254112': [0, 12.9, 9.4] };
const W = w => EDGE[w][1];

const plot = ({ id, way: w, storeys, height = r2(storeys * 3.2 + .4), road, roof, colours, label, address, look, signs, frames, review, noReview, windows, blocks = [], sides, heldFlat }) => {
  const [front, Wd, d] = EDGE[w], [seq, date] = DRIVE[road];
  const note = ` It is seen in KartaView's drive of ${date} (open question 84), which shows no party walls to place a frame by, so it is modelled as photographed massing on its source outline: colours, storeys, roofs and main features as photographed, with openings placed by estimate.`;
  return {
    id, buildingIds: [w], kind: 'unnamed', unnamed: true, frontEdge: front, reviewRoad: road,
    ...(noReview ? { noReview: true } : { review: { distance: review ?? r2(d + 2.5), pitch: height > 14 ? 30 : 18 } }),
    shellInset: .3, upperInset: .15, ceiling: .2, fiveFootWay: .02, height, roof: roof ?? { type: 'flat', colour: '#9a9c98' },
    colours: { trim: colours.wall, frame: '#2e3032', glass: '#3a4a56', back: '#3a3836', floor: '#a8a296', pier: colours.wall, ...colours },
    name: `${label} (May 2023 massing, occupant not identified)`, address,
    evidence: `KartaView panoramas of May 2023 show ${look}.${signs ? ' ' + signs : ''} Listings could not be checked (open question 84), so no name is given${signs ? ' and the lettering is not drawn' : ''}.${storeys > 1 ? ` Its height follows its ${storeys} storeys and carries about ±${storeys >= 5 ? 4 : 2} m.` : ''}` + note,
    sources: [way(w), ...frames.map(f => kv(seq, f))],
    windows: windows ?? grid(spread(Wd, Math.max(1, Math.round((Wd - 1) / 3.2)), Math.min(1.5, Wd / 3)), floors(storeys - 1, 4.1, 3.2), 1.6), blocks,
    ...(sides ? { sides } : {}), ...(heldFlat ? { heldFlat: true } : {}),
  };
};
const tiles = colour => ({ type: 'hip', ridge: 6.2, colour });
// Bands of slatted balconies, one per floor from the second, across [u0, u1].
const bands = (u, storeys, colour) => floors(storeys - 1, 4.1, 3.2).map(h => plain('slatted balcony band', u, [r2(h - .5), r2(h + .5)], colour, .3, .5));
const house27a = (w, number, look, frames) => plot({ id: `l27a-${number}`, way: w, storeys: 1, height: 3.8, road: L27A, roof: tiles('#a85a3e'), colours: { wall: '#ece6da', frame: '#3a3836', glass: '#2e3438' }, frames,
  label: `No. ${number} Lorong 27A Geylang`, address: `${number} Lorong 27A Geylang (the source tag)`, review: r2(EDGE[w][2] + 1.5), look: `${look}, in the row of single-storey houses at the north end of Lorong 27A's west side`,
  windows: [{ u: [.6, 2.4], h: [1.0, 2.4], panes: 2, out: .02 }], blocks: [plain('door', [3.2, 4.6], [0, 2.4], '#5a4a3a', .006, .01), plain('tiled eave', [.1, r2(W(w) - .1)], [2.8, 3.1], '#a85a3e', .5, 1.0)] });

export const lorong27 = [
  // Lorong 27, west side, Geylang Road to Sims Avenue.
  plot({ id: 'l27-centren', way: '454274532', storeys: 8, road: L27, colours: { wall: '#ecebe6', frame: '#2a2c2e', glass: '#3a4a56' }, frames: ['1802', '1804'],
    label: 'No. 1 Lorong 27 Geylang', address: '1 Lorong 27 Geylang (the source tag)',
    look: 'a white and charcoal apartment block of about eight storeys on the west side of Lorong 27, its balconies screened by red and orange vertical slats, behind a fence of black and white panels',
    signs: 'A plaque on the fence and the source way name it The Centren.',
    blocks: [...bands([.4, 30.7], 8, '#d0402e'), plain('black and white panelled fence', [.2, 30.9], [0, 2.0], '#2a2a2c', .6, .1)] }),
  plot({ id: 'l27-metro-loft', way: '454274531', storeys: 8, road: L27, colours: { wall: '#f2f2ee', frame: '#3a3c3e', glass: '#4a5a66' }, frames: ['1806'],
    label: 'No. 5 Lorong 27 Geylang', address: '5 Lorong 27 Geylang (the source tag)',
    look: 'a white apartment block of about eight storeys on the west side of Lorong 27, with tall glazed bays over a grey gate wall',
    signs: 'The gate wall and the source way name it Metro Loft.',
    blocks: [plain('grey gate wall', [.2, 16.1], [0, 1.8], '#4a4a4c', .6, .2)] }),
  plot({ id: 'l27-excellence', way: '454274534', storeys: 7, road: L27, colours: { wall: '#e8dcc4', frame: '#6a4a32', glass: '#3a3a3a' }, frames: ['1808'],
    label: 'No. 7 Lorong 27 Geylang', address: '7 Lorong 27 Geylang (the source tag)',
    look: 'a beige apartment block of about seven storeys on the west side of Lorong 27, with brown-framed balconies over a fence of red brick piers and cream lattice',
    signs: 'The source way names it Excellence Mansions.',
    blocks: [plain('brick and lattice fence', [.2, 21.0], [0, 1.6], '#a8583e', .6, .3)] }),
  plot({ id: 'l27-poh-tiong-kiong', way: '454274529', storeys: 1, height: 5.0, road: L27, roof: { type: 'gable', ridge: 7.6, ridgeDepth: .5, overhang: .6, colour: '#2e8a5a' }, colours: { wall: '#c0402a', frame: '#d8a830', glass: '#3a2a22' }, frames: ['1810', '1812'],
    label: 'Lorong 27 Geylang, the temple at No. 19', address: '19 Lorong 27 Geylang (the source tag)',
    look: 'a small Chinese temple on the west side of Lorong 27, red and white under a green glazed roof with a dragon on its ridge, behind a white wall with a red gate',
    signs: 'The source way names it Poh Tiong Kiong Temple.',
    windows: [], blocks: [plain('white wall', [.2, 11.3], [0, 1.6], '#f0eee8', .8, .3), plain('red gate', [4.2, 7.3], [0, 2.4], '#b82a22', .9, .2), plain('carved lintel', [.4, 11.1], [3.4, 4.2], '#d8a830', .05, .1)] }),
  plot({ id: 'l27-pink-hall', way: '454274517', storeys: 1, height: 4.2, road: L27, heldFlat: true, colours: { wall: '#e8c4bc', frame: '#3a3836', glass: '#2e3438' }, frames: ['1812'],
    label: 'Lorong 27 Geylang, the pink hall beside the temple', address: 'West side of Lorong 27, north of No. 19',
    look: 'a pink single-storey hall beside the temple on the west side of Lorong 27, with a white balustrade along its front',
    windows: [], blocks: [plain('white balustrade', [.2, 4.9], [2.8, 3.6], '#f2f0ea', .006, .01)] }),
  plot({ id: 'l27-dharma-centre', way: '454274520', storeys: 1, height: 3.6, road: L27, heldFlat: true, roof: tiles('#a85a3e'), colours: { wall: '#ece4d4', frame: '#5a3a2a', glass: '#2e3438' }, frames: ['1812'],
    label: 'Lorong 27 Geylang, the single-storey Buddhist centre', address: 'West side of Lorong 27, north of No. 19',
    look: 'a single-storey house under a red tiled roof on the west side of Lorong 27, its front glazed behind a brown grille, used as a Buddhist centre',
    signs: 'Its board names a Himalayan dharma centre.',
    windows: [{ u: [.5, 5.0], h: [.6, 2.6], panes: 3, out: .02 }] }),
  plot({ id: 'l27-porch-house', way: '454274524', storeys: 2, height: 7.2, road: L27, heldFlat: true, roof: tiles('#a85a3e'), colours: { wall: '#ece6d4', frame: '#3a3836', glass: '#2e3438' }, frames: ['1814'],
    label: 'Lorong 27 Geylang, the cream house with a porch', address: 'West side of Lorong 27, south of the clan association',
    look: 'a cream two-storey house on the west side of Lorong 27, with an open porch on columns over its ground floor',
    windows: [{ u: [.6, 4.6], h: [4.4, 6.0], panes: 3, out: .02 }], blocks: [plain('porch columns', [.2, .6], [0, 3.6], '#f2f0ea', .006, .01), plain('porch columns', [4.6, 5.0], [0, 3.6], '#f2f0ea', .006, .01)] }),
  plot({ id: 'l27-association', way: '454274522', storeys: 3, road: L27, colours: { wall: '#ecdcb0', frame: '#6a4a32', glass: '#3a3a3a' }, frames: ['1814', '1816'],
    label: 'Lorong 27 Geylang, the clan association', address: 'West side of Lorong 27, between No. 19 and the monastery',
    look: 'a cream three-storey building on the west side of Lorong 27, with a tall vertical board down its corner and a red awning over its ground floor, used as a clan association',
    signs: 'Its vertical board names a clan association.',
    blocks: [plain('red awning', [3.0, 11.2], [2.6, 3.0], '#b82a22', .8, 1.2), plain('blank vertical board', [.3, 1.3], [4.2, 9.4], '#e8e0c0', .2, .1)] }),
  plot({ id: 'l27-monastery', way: '454274528', storeys: 3, road: L27, roof: { type: 'gable', ridge: 12.0, ridgeDepth: .5, overhang: .6, colour: '#d07a2e' }, colours: { wall: '#e8c860', frame: '#b82a22', glass: '#3a2a22' }, frames: ['1816', '1818'],
    label: 'Lorong 27 Geylang, the monastery', address: 'West side of Lorong 27, south of Sims Avenue',
    look: 'a Chinese temple on the west side of Lorong 27 under orange glazed roofs with carved ridges, a yellow three-storey hall rising behind its gateway, behind a yellow and blue wall lined with potted plants',
    signs: 'The source way names it Nan Hai Fei Lai Guan Yin Monastery.',
    blocks: [plain('yellow and blue wall', [.2, 8.3], [0, 1.8], '#e8c860', .8, .3), plain('orange glazed gateway roof', [.4, 8.1], [3.6, 4.4], '#d07a2e', 1.2, 1.4)] }),
  plot({ id: 'l27-brown-block', way: '454274526', storeys: 5, road: L27, colours: { wall: '#8a5a44', frame: '#2e3032', glass: '#3a4a56' }, frames: ['1818', '1820'],
    label: 'Lorong 27 Geylang, the brown block at Sims Avenue', address: 'West side of Lorong 27, south corner of Sims Avenue',
    look: 'a block of about five storeys faced in brown tiles on the west side of Lorong 27 at Sims Avenue, set back behind a yard roofed with black and blue tarpaulins',
    blocks: [plain('tarpaulin-roofed yard', [.2, 7.7], [2.4, 3.2], '#2a5a8a', 3.0, 5.6)] }),
  // Lorong 27, east side, Geylang Road to Sims Avenue.
  plot({ id: 'l27-alcove', way: '454438291', storeys: 8, road: L27, colours: { wall: '#ddd8d0', frame: '#f2f2ee', glass: '#3a6a6e' }, frames: ['1802', '1804', '1806', '1808', '1810', '1812'],
    label: 'No. 10 Lorong 27 Geylang', address: '10 Lorong 27 Geylang (the source tag)',
    look: 'a long pale grey apartment block of about eight storeys on the east side of Lorong 27, with white-framed bays of teal-tinted windows, behind a white railing fence and a grass verge with a turning circle',
    signs: 'The source way names it The Alcove.',
    blocks: [plain('white railing fence', [.2, 55.8], [0, 1.4], '#f0f0ec', .6, .1)],
    sides: [{ edge: 10, windows: grid(spread(46.87, 14, 1.5), floors(7, 4.1, 3.2), 1.6), blocks: [plain('white railing fence', [.2, 46.6], [0, 1.4], '#f0f0ec', .6, .1)] }] }),
  plot({ id: 'l27-alcove-rear', way: '454438290', storeys: 8, road: L27, noReview: true, colours: { wall: '#ddd8d0', frame: '#f2f2ee', glass: '#3a6a6e' }, frames: ['1814'],
    label: 'No. 10 Lorong 27 Geylang, the rear block', address: '10 Lorong 27 Geylang (the source tag)',
    look: 'the rear block of the pale grey apartment block at No. 10, standing behind it away from the lane' }),
  plot({ id: 'l27-orange-house', way: '1223288139', storeys: 2, height: 7.6, road: L27, roof: tiles('#a85a3e'), colours: { wall: '#e8902e', frame: '#2e6a4a', glass: '#2e3438' }, frames: ['1814', '1816'],
    label: 'Lorong 27 Geylang, the orange house', address: 'East side of Lorong 27, south of Sims Avenue',
    look: 'an orange two-storey house on the east side of Lorong 27, with arched upper windows under green awnings and a garden behind yellow railings',
    windows: grid(spread(18.74, 5, 1.4), [4.4], 1.6), blocks: [plain('yellow railing', [.2, 18.5], [0, 1.2], '#e8d030', .6, .1), ...spread(18.74, 5, 1.6).map(u => plain('green awning', u, [6.1, 6.4], '#2e6a4a', .3, .5))] }),
  plot({ id: 'l27-orange-centre', way: '454254118', storeys: 3, road: L27, colours: { wall: '#e8902e', frame: '#b82a22', glass: '#2e3438' }, frames: ['1816', '1818'],
    label: 'Lorong 27 Geylang, the orange centre behind the house', address: '30 Lorong 27 Geylang (the source tag)',
    look: 'an orange three-storey building behind the orange house on the east side of Lorong 27, with red awnings and yellow railings, used as a Buddhist centre',
    signs: 'The source way names it Citariya Centre.',
    blocks: [plain('red awning', [.4, 10.4], [2.6, 3.0], '#b82a22', .8, 1.2)] }),
  plot({ id: 'l27-smart-suites', way: '475904849', storeys: 7, road: SIMS, colours: { wall: '#ecebe6', frame: '#3a3c3e', glass: '#2e3a44' }, frames: ['1824', '1826', '1828'],
    label: 'No. 302 Sims Avenue', address: '302 Sims Avenue (the source tag)',
    look: 'a white and grey apartment block of about seven storeys on the south side of Sims Avenue at Lorong 27, with dark-glazed balconies over an open ground floor on columns, above a planted bank',
    signs: 'The source way names it Smart Suites.',
    windows: grid(spread(56.24, 16, 1.6), floors(6, 4.1, 3.2), 1.8) }),
  // Lorong 27A, west side, Geylang Road to its north end.
  plot({ id: 'l27a-condo-rear', way: '454438292', storeys: 9, road: L27A, noReview: true, colours: { wall: '#d8a850', frame: '#f2f0ea', glass: '#3a3a3a' }, frames: ['5784'],
    label: 'No. 9 Lorong 27A Geylang', address: '9 Lorong 27A Geylang (the source tag)',
    look: 'the rear block of the ochre and white condominium on the west side of Lorong 27A, standing behind it away from the lane' }),
  plot({ id: 'l27a-condo', way: '1223288137', storeys: 9, road: L27A, colours: { wall: '#d8a850', frame: '#f2f0ea', glass: '#3a3a3a' }, frames: ['5784', '5786', '5788', '5790', '5792', '5794', '5796'],
    label: 'Lorong 27A Geylang, the ochre condominium', address: 'West side of Lorong 27A, north of Geylang Road',
    look: 'a long ochre and white condominium of about nine storeys on the west side of Lorong 27A, its upper floors white with lattice panels, its gated entrance under a pergola on ochre columns, behind a low wall of ochre and white panels and a lawn',
    windows: grid(spread(88.67, 26, 1.5), floors(8, 4.1, 3.2), 1.6),
    blocks: [plain('white upper floors', [.2, 88.4], [16.8, 29.4], '#f2f0ea', .006, .01), plain('ochre and white panel wall', [.2, 88.4], [0, 1.4], '#e8d8b0', .8, .2), plain('entrance pergola', [40.0, 48.0], [0, 4.2], '#c89040', 1.6, 3.0)] }),
  plot({ id: 'l27a-orange-association', way: '454254117', storeys: 4, road: L27A, colours: { wall: '#d86a3a', frame: '#f2f0ea', glass: '#3a3a3a' }, frames: ['5782', '5784'],
    label: 'No. 25 Lorong 27A Geylang', address: '25 Lorong 27A Geylang (the source tag)',
    look: 'an orange-red building of four storeys with balconies on the west side of Lorong 27A, set back behind a gated red-paved forecourt',
    signs: 'The source way names it Tiang Lim Association.' }),
  ...[['1223288141', '27', 'a single-storey house under a red tiled roof, its front hung with red lanterns', ['5780', '5782']], ['1223288142', '29', 'a single-storey house under a red tiled roof, with a white front and a grilled window', ['5780']],
    ['1223288143', '31', 'a single-storey house under a red tiled roof, with a white front and a red board over its door', ['5778', '5780']], ['1223288144', '33', 'a single-storey house under a red tiled roof, its front cluttered with stored goods', ['5778']]]
    .map(([w, number, look, frames]) => house27a(w, number, look, frames)),
  plot({ id: 'l27a-35', way: '1223288145', storeys: 1, height: 4.0, road: L27A, roof: tiles('#a85a3e'), colours: { wall: '#e8d8a8', frame: '#3a3836', glass: '#2e3438' }, frames: ['5776', '5778'],
    label: 'No. 35 Lorong 27A Geylang', address: '35 Lorong 27A Geylang (the source tag)',
    look: 'a cream single-storey shop under a red tiled roof at the north end of Lorong 27A\'s west side, by Sims Avenue, with kitchen equipment stacked outside',
    windows: [], blocks: [plain('open shopfront', [.4, 5.4], [0, 2.6], '#3a3836', .006, .01)] }),
  ...[['454254116', 'l27a-sims-fruit', 'a white two-storey shophouse on the south side of Sims Avenue between Lorongs 27 and 27A, with a red awning over a fruit stall', ['1830'], '#b82a22', 'A board names the fruit stall.'],
    ['454254115', 'l27a-sims-328', 'a white two-storey shophouse on the south side of Sims Avenue between Lorongs 27 and 27A, over an eating house under green awnings', ['1830', '1832'], '#2e7a5a', 'A board reads 328.']]
    .map(([w, id, look, frames, awning, signs]) => plot({ id, way: w, storeys: 2, height: 7.6, road: SIMS, colours: { wall: '#f2f0ea', frame: '#3a3836', glass: '#2e3438' }, frames,
      label: 'Sims Avenue, south side, the shophouse between Lorongs 27 and 27A', address: 'South side of Sims Avenue between Lorong 27 and Lorong 27A', look, signs,
      windows: grid(spread(W(w), 2, 1.6), [4.4], 1.6), blocks: [plain('awning', [.3, r2(W(w) - .3)], [2.6, 3.0], awning, 1.0, 1.6)] })),
  // Lorong 27A, east side, Geylang Road to Sims Avenue.
  plot({ id: 'l27a-6', way: '454274727', storeys: 6, road: L27A, colours: { wall: '#ecd8bc', frame: '#2e7a6a', glass: '#3a5a5a' }, frames: ['5794', '5796'],
    label: 'No. 6 Lorong 27A Geylang', address: '6 Lorong 27A Geylang (the source tag)',
    look: 'a cream and peach apartment block of about six storeys on the east side of Lorong 27A, framed in white, with teal-framed windows over an open ground floor on piers',
    blocks: [plain('white frame', [.2, 25.8], [3.4, 3.9], '#f2f0ea', .05, .1)] }),
  plot({ id: 'l27a-8', way: '742102342', storeys: 6, road: L27A, colours: { wall: '#dcdcd8', frame: '#3aa090', glass: '#3a4a56' }, frames: ['5790', '5792'],
    label: 'No. 8 Lorong 27A Geylang', address: '8 Lorong 27A Geylang (the source tag)',
    look: 'a grey and white apartment block of about six storeys on the east side of Lorong 27A, with teal pilasters and red-framed windows over an open car park on its ground floor, lettered 8',
    blocks: [...spread(34.85, 6, .5).map(u => plain('teal pilaster', u, [3.6, 19.4], '#3aa090', .1, .2))] }),
  plot({ id: 'l27a-10', way: '454254108', storeys: 5, road: L27A, colours: { wall: '#ece4c8', frame: '#2e7a6a', glass: '#3a4a56' }, frames: ['5786', '5788'],
    label: 'No. 10 Lorong 27A Geylang', address: '10 Lorong 27A Geylang (the source tag)',
    look: 'a cream and white block of about five storeys on the east side of Lorong 27A, with teal trim and a church board by its entrance',
    signs: 'A board by the entrance names a church.' }),
  plot({ id: 'l27a-20', way: '454254109', storeys: 4, road: L27A, heldFlat: true, colours: { wall: '#ecebe6', frame: '#3a3c3e', glass: '#3a4a56' }, frames: ['5784'],
    label: 'No. 20 Lorong 27A Geylang', address: '20 Lorong 27A Geylang (the source tag)',
    look: 'a white building of four storeys on the east side of Lorong 27A, its entrance under a carved timber canopy between pink stone columns, with flagpoles and red banners, used as a Buddhist society',
    signs: 'The lettering over the canopy names a Buddhist society.',
    review: 8.4,
    blocks: [plain('pink stone columns', [7.0, 7.8], [0, 7.6], '#c8a49a', .006, .01), plain('pink stone columns', [15.6, 16.4], [0, 7.6], '#c8a49a', .006, .01), plain('carved timber canopy', [7.8, 15.6], [6.4, 7.6], '#8a5a2e', .1, .2)] }),
  plot({ id: 'l27a-26', way: '454254102', storeys: 4, road: L27A, heldFlat: true, colours: { wall: '#e8e2d6', frame: '#3a3c3e', glass: '#3a4a56' }, frames: ['5780', '5782'],
    label: 'No. 26 Lorong 27A Geylang', address: '26 Lorong 27A Geylang (the source tag)',
    look: 'a building of four storeys faced in pale stone on the east side of Lorong 27A, with a carved stone panel and a gold signboard over a doorway hung with red lanterns and guarded by stone lions, used as a clan association',
    signs: 'The gold signboard names a clan association.',
    review: 7.4,
    blocks: [plain('carved stone panel', [1.0, 4.0], [6.6, 10.6], '#6a6a66', .006, .01), plain('gold signboard', [5.0, 14.4], [7.6, 9.4], '#d8a830', .1, .1)] }),
  plot({ id: 'l27a-28', way: '454254103', storeys: 4, road: L27A, heldFlat: true, colours: { wall: '#f2f0ea', frame: '#3a3836', glass: '#2e3438' }, frames: ['5778'],
    label: 'No. 28 Lorong 27A Geylang', address: '28 Lorong 27A Geylang (the source tag)',
    look: 'a white building of four storeys on the east side of Lorong 27A, with a red tiled canopy over its first floor and stone lions by a doorway lettered 28',
    review: 8.0,
    blocks: [plain('red tiled canopy', [.6, 8.6], [7.4, 7.9], '#b4553d', .1, .2)] }),
  plot({ id: 'l27a-sims-lodge', way: '454254112', storeys: 5, road: L27A, colours: { wall: '#ecdcb4', frame: '#8a2a2a', glass: '#3a3a3a' }, frames: ['5776', '1834', '1836'],
    label: 'Sims Avenue, the apartment block at Lorong 27A', address: 'Sims Avenue, east corner of Lorong 27A (the source tag)',
    look: 'a beige apartment block of about five storeys at the corner of Sims Avenue and Lorong 27A, with maroon balustrades along its balconies over a lawn',
    signs: 'Its gate lettering reads EASTERN LODGE.',
    blocks: [...floors(4, 4.1, 3.2).map(h => plain('maroon balustrade', [.4, 12.5], [r2(h - .1), r2(h + .8)], '#8a2a2a', .4, .6))] }),
];
export const lorong27Frame = laneFrame, lorong27Layout = laneLayout, lorong27Upper = laneUpper, lorong27Reviews = laneReviews, lorong27Sides = laneSides;
