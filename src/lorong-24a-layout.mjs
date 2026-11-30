// Lorong 24A from Geylang Road to Guillemard Road, from the Lorong 24 extract of 28 November 2026 and KartaView's drive
// of 16 May 2023 up the lane (sequence 8344809, frames 2753-2791, with 2839-2843 along Guillemard Road and 2897-2899 at
// Geylang Road) and of 19 May 2023 along Geylang Road (sequence 8344969, frames 1165-1167). Two long terraces line the
// lane: ornate two-storey shophouses north of the cross lane, and clan association houses and newer link houses south
// of it. Each house is modelled on its own outline with its five-foot way, colours read along the row in the frames'
// order (which may run a house out where the frames skip one), and windows placed by estimate. Every other plot is
// photographed massing. Heights follow storey counts and carry about ±2 m, ±4 m for five storeys or more. Every building
// is unnamed for now, its boards drawn blank. See docs/lorong-24a-brief.md.
import { way, laneFrame, laneLayout, laneUpper, laneReviews, laneSides } from './lane-house-layout.mjs';
import { kv } from './sims-avenue-north-layout.mjs';
import { grid, spread, floors, span, plain, r2 } from './lorong-25-layout.mjs';

const LANE = 'Lorong 24A Geylang', A = '8344809', B = '8344969';
const src = (w, frames) => [way(w), ...frames.map(f => kv(f.startsWith('11') ? B : A, f))];
const terraceNote = ' The terrace is seen house by house from the lane in KartaView\'s drive of 16 May 2023 (open question 84). Each house is modelled on its own outline with its five-foot way under the upper floor; its colours are read along the row in the frames\' order, which may run a house out where the frames skip one, and its windows are placed by estimate. The height of about 9 m to the eaves follows the two storeys and carries about ±1 m.';
const plotNote = ' It is seen in KartaView\'s drives of May 2023 (open question 84), which show no party walls to place a frame by, so it is modelled as photographed massing on its source outline: colours, storeys, roofs and main features as photographed, with openings placed by estimate.';

// Each outline's front edge, its width and the front's distance from its street's centreline, measured from the outlines.
const EDGE = {'394832281': [2, 5.39, 6.3], '394832282': [0, 6.38, 5.5], '394832283': [3, 5.69, 5.9], '394832284': [0, 5.83, 5.7], '394832285': [0, 5.73, 6.1], '394832286': [0, 5.19, 5.2], '394832288': [0, 4.89, 5.6], '394832290': [0, 4.66, 6.1], '394832291': [0, 8.96, 5.1], '394832293': [0, 7.2, 6.4], '394832294': [0, 4.3, 5.4], '394832295': [0, 4.16, 5.8], '394832296': [0, 5.62, 6.2], '394832297': [0, 5.52, 5.3], '394832298': [0, 5.69, 5.8], '394832300': [0, 4.28, 5.5], '394832301': [0, 5.69, 6.0], '394850571': [1, 5.11, 1.9], '394850572': [3, 5.43, 2.6], '394850573': [1, 5.65, 2.0], '394850574': [2, 6.36, 3.3], '394850575': [1, 5.74, 2.1], '394850576': [1, 4.56, 2.2], '394850577': [2, 4.98, 3.0], '394850578': [0, 5.23, 3.5], '394850579': [1, 6.63, 2.9], '394850580': [2, 4.99, 3.2], '394850581': [2, 5.37, 2.7], '394850582': [1, 5.22, 1.8], '394850583': [3, 6.4, 2.3], '394850584': [2, 5.22, 3.1], '394850585': [3, 5.63, 2.4], '394850586': [3, 5.26, 2.5], '394852569': [1, 7.13, 6.8], '394852571': [1, 8.14, 6.4], '394852572': [1, 10.13, 5.9], '394852574': [3, 5.7, 7.1], '394855072': [3, 7.22, 15.8], '394855074': [1, 6.94, 16.2], '394855076': [1, 7.72, 16.6], '394862771': [3, 6.08, 8.9], '394862774': [3, 5.18, 8.6], '394862776': [3, 5.48, 8.4], '394862778': [3, 5.78, 8.1], '394862780': [3, 5.33, 7.8], '394862782': [3, 5.49, 7.6], '394862784': [3, 5.48, 7.3], '394862786': [3, 5.85, 7.1], '394862788': [3, 5.12, 7.2], '394862790': [3, 5.48, 7.4], '394862792': [3, 5.34, 7.7], '394865108': [1, 5.18, 3.7], '394865109': [1, 5.63, 4.0], '394865110': [1, 5.65, 4.8], '394865111': [1, 5.28, 4.3], '394865112': [2, 11.92, 3.1], '394865113': [1, 5.27, 4.0], '394865114': [1, 5.28, 4.5], '394865115': [1, 5.65, 3.9], '394865116': [1, 5.27, 4.6], '394865117': [1, 5.65, 3.2], '394865118': [1, 6.18, 4.3], '394865119': [1, 5.45, 4.6], '394865120': [2, 5.81, 2.9], '394865121': [1, 13.29, 3.5], '394865122': [1, 4.91, 3.5], '394866035': [0, 9.45, 4.6], '394866036': [0, 13.79, 4.5], '395026239': [2, 6.85, 9.0], '395026240': [0, 4.43, 9.1], '395026241': [3, 4.98, 9.3], '395026246': [3, 7.13, 9.1], '395026248': [3, 5.26, 9.1], '395026254': [3, 4.98, 9.2], '395026257': [3, 5.56, 9.2], '395026258': [3, 5.66, 9.3], '395026261': [3, 5.19, 9.4], '820421352': [2, 5.18, 3.4]};
// Insets that keep each five-foot way inside an outline whose party walls run off square to the lane, measured from the
// outlines by tests/lorong-24a.test.mjs.
const INSET = { '394865108': .35, '394865109': .35, '394865110': .3, '394865111': .3, '394865113': .3, '394865114': .35, '394865115': .35, '394865116': .3, '394865117': .3, '394865118': .35, '394865119': .35, '394865120': .3, '394865121': .35, '394865122': .3 };

// One terrace house. `kind` is 'ornate' (the shophouses north of the cross lane), 'association' (the clan houses south of
// it, under tiled canopies) or 'link' (the newer link houses on the east side, behind brick walls and gates).
const house = ({ w, number, side, kind = 'ornate', wall, accent = '#f2eee6', shutters = '#f0eee8', canopy, frames, look, signs }) => {
  const [front, W, d] = EDGE[w], review = r2(d + (side === 'west' ? 2.8 : 1.1));
  const c = W / 2, n = W > 4.8 ? 3 : 2, step = W > 4.8 ? 1.45 : 1.3, E = r2(W - .01);
  const us = Array.from({ length: n }, (_, i) => c + (i - (n - 1) / 2) * step).map(x => [r2(x - .52), r2(x + .52)]);
  const ornate = kind === 'ornate', link = kind === 'link';
  return {
    id: `l24a-${number}`, buildingIds: [w], kind: 'unnamed', unnamed: true, frontEdge: front, reviewRoad: LANE,
    review: { distance: review, pitch: 16 }, heldFlat: true, returns: false, shellInset: INSET[w] ?? .25, upperInset: .1,
    fiveFootWay: link ? .6 : 1.8, ceiling: link ? 3.2 : 3.6, height: link ? 7.0 : 9.0,
    roof: { type: 'gable', ridge: link ? 9.0 : 11.2, ridgeDepth: .5, overhang: .4, colour: link ? '#b4553d' : '#9a5a44' },
    colours: { wall, trim: '#f2eee6', frame: '#5a5048', glass: '#3a3a38', back: '#4a4440', floor: '#b8b0a2', pier: wall },
    name: `No. ${number} Lorong 24A Geylang (May 2023 massing, occupant not identified)`, address: `${number} Lorong 24A Geylang`,
    evidence: `KartaView panoramas of May 2023 show ${look}.${signs ? ' ' + signs : ''} Listings could not be checked (open question 84), so no name is given${signs ? ' and the lettering is not drawn' : ''}.` + terraceNote,
    sources: src(w, frames),
    windows: us.map(u => ({ u, h: link ? [4.2, 6.0] : [5.2, 7.4], panes: 2, out: .02 })),
    blocks: [
      plain('painted facade', [.01, E], [link ? 3.2 : 3.6, link ? 6.8 : 8.7], wall, .006, .01),
      plain('floor beam', [.01, E], link ? [3.2, 3.6] : [3.6, 4.2], '#f2eee6', .04, .08),
      ...(ornate ? [
        ...us.map(([a, b]) => plain('closed louvred shutters', [r2(a + .03), r2(b - .03)], [5.23, 7.37], shutters, .04, .006)),
        ...us.map(([a, b]) => plain('arched head', [r2(a - .06), r2(b + .06)], [7.4, 7.6], accent, .05, .1)),
        ...[[.01, .25], [r2(W - .25), E]].map(u => plain('pilaster', u, [4.2, 8.3], accent, .04, .08)),
        plain('relief frieze', [.3, r2(W - .3)], [4.3, 4.8], accent, .025, .02),
        plain('ornate cornice', [.01, E], [8.3, 8.8], '#f2eee6', .1, .2),
      ] : [
        ...us.map(([a, b]) => plain('window frame', [r2(a - .04), r2(b + .04)], link ? [4.16, 6.04] : [5.16, 7.44], shutters, .015, .01)),
        plain('plain cornice', [.01, E], link ? [6.5, 6.9] : [8.4, 8.8], '#f2eee6', .08, .16),
      ]),
      ...(canopy ? [plain('tiled canopy', [.1, r2(W - .1)], link ? [2.9, 3.2] : [3.4, 3.7], canopy, .1, .2)] : []),
    ],
  };
};

const plot = ({ id, way: w, storeys, height = r2(storeys * 3.2 + .4), road = LANE, roof, colours, label, address, look, signs, frames, review, windows, blocks = [], heldFlat }) => ({
  id, buildingIds: [w], kind: 'unnamed', unnamed: true, frontEdge: EDGE[w][0], reviewRoad: road,
  review: { distance: review ?? r2(EDGE[w][2] + 2.5), pitch: height > 14 ? 30 : 18 }, shellInset: .3, upperInset: .15, ceiling: .2, fiveFootWay: .02, height, roof: roof ?? { type: 'flat', colour: '#9a9c98' },
  colours: { trim: colours.wall, frame: '#2e3032', glass: '#3a4a56', back: '#3a3836', floor: '#a8a296', pier: colours.wall, ...colours },
  name: `${label} (May 2023 massing, occupant not identified)`, address,
  evidence: `KartaView panoramas of May 2023 show ${look}.${signs ? ' ' + signs : ''} Listings could not be checked (open question 84), so no name is given${signs ? ' and the lettering is not drawn' : ''}.${storeys > 1 ? ` Its height follows its ${storeys} storeys and carries about ±${storeys >= 5 ? 4 : 2} m.` : ''}` + plotNote,
  sources: src(w, frames),
  windows: windows ?? (W => grid(spread(W, Math.max(1, Math.round((W - 1) / 3.2)), Math.min(1.5, W / 3)), floors(storeys - 1, 4.1, 3.2), 1.6))(EDGE[w][1]), blocks,
  ...(heldFlat ? { heldFlat: true } : {}),
});

// The west terrace north of the cross lane, Nos. 2-34, from Geylang Road southward. [way, number, edge, width, wall, accent, shutters, look]
const WEST_NORTH = [
  ['394850582', '2', 1, 5.22, '#f2f0ea', '#a84a3a', '#f0eee8', 'white with red pilasters and white shutters, part of the front lettered The Buddhist Library'],
  ['394850571', '4', 1, 5.11, '#f2f0ea', '#a84a3a', '#f0eee8', 'white with red pilasters and white shutters, part of the front lettered The Buddhist Library'],
  ['394850573', '6', 1, 5.65, '#f2f0ea', '#a84a3a', '#f0eee8', 'white with red pilasters and white shutters'],
  ['394850575', '8', 1, 5.74, '#ece4d0', '#f2eee6', '#f0eee8', 'cream with white shutters'],
  ['394850576', '10', 1, 4.56, '#f2f0ea', '#f2eee6', '#9aa0a8', 'white with grey shutters'],
  ['394850583', '12', 3, 6.40, '#ece4d0', '#f2eee6', '#9aa0a8', 'cream with grey shutters'],
  ['394850585', '14', 3, 5.63, '#f2f0ea', '#f2eee6', '#8a8a4a', 'white with olive shutters and a red drape over its doors'],
  ['394850586', '16', 3, 5.26, '#ece4d0', '#8ab8a0', '#f0eee8', 'cream with green trim and white shutters, a red board over its five-foot way'],
  ['394850572', '18', 3, 5.43, '#f2f0ea', '#d8b040', '#f0eee8', 'white with a yellow pilaster and white shutters'],
  ['394850581', '20', 2, 5.37, '#ece4d0', '#f2eee6', '#2a4a3a', 'cream with dark green shutters and pink doors'],
  ['394850579', '22', 1, 6.63, '#ece4d0', '#f2eee6', '#3a7a5a', 'cream with green shutters'],
  ['394850577', '24', 2, 4.98, '#ece0c8', '#f2eee6', '#8a5a3a', 'cream with brown shutters, a black board lettered in gold over its five-foot way'],
  ['394850584', '26', 2, 5.22, '#ece4d0', '#f2eee6', '#f0eee8', 'cream with white shutters'],
  ['394850580', '28', 2, 4.99, '#c8dce8', '#e8eef2', '#b8302a', 'pale blue with red shutters'],
  ['394850574', '30', 2, 6.36, '#ece4d0', '#f2eee6', '#7a8ab0', 'cream with grey-blue shutters and red lanterns'],
  ['820421352', '32', 2, 5.30, '#f0d8d8', '#e8a8b0', '#c87890', 'pink and white with pink shutters, under a blue awning'],
  ['394850578', '34', 0, 5.23, '#9ad8d0', '#2a5aa8', '#2a7a6a', 'aqua with blue trim and a green lattice balcony rail'],
];
// The east terrace north of the cross lane, Nos. 1-33, from Geylang Road southward.
const EAST_NORTH = [
  ['394832293', '1', 0, 7.20, '#ece4d0', '#f2eee6', '#7a4a32', 'cream with brown doors and shutters'],
  ['394832281', '3', 2, 5.39, '#f2f0ea', '#f2eee6', '#f0eee8', 'white with white shutters'],
  ['394832296', '5', 0, 5.62, '#ece4d0', '#f2eee6', '#3a7a5a', 'cream with green shutters'],
  ['394832285', '7', 0, 5.73, '#f2f0ea', '#f2eee6', '#f0eee8', 'white with white shutters'],
  ['394832290', '9', 0, 4.66, '#ece4d0', '#f2eee6', '#7a4a32', 'cream with brown doors'],
  ['394832301', '11', 0, 5.69, '#f2f0ea', '#3a8a5a', '#3a8a5a', 'white with green shutters and a green ground floor'],
  ['394832283', '13', 3, 5.69, '#f2f0ea', '#f2eee6', '#4a5a8a', 'white with blue shutters'],
  ['394832295', '15', 0, 4.16, '#ece0c8', '#a8443a', '#f0eee8', 'cream with red-brown pilasters and cornice'],
  ['394832298', '17', 0, 5.69, '#f2f0ea', '#2a4a7a', '#3a7a5a', 'white with green shutters over a blue fascia'],
  ['394832284', '19', 0, 5.83, '#f2f0ea', '#f2eee6', '#f0eee8', 'white with open white shutters'],
  ['394832288', '21', 0, 4.89, '#f2f0ea', '#f2eee6', '#f0eee8', 'white with a red door under a red canopy'],
  ['394832300', '23', 0, 4.28, '#f2f0ea', '#f2eee6', '#7a4a32', 'white with a brown timber door'],
  ['394832282', '25', 0, 6.38, '#f2f0ea', '#f2eee6', '#7a8ab0', 'white with grey-blue doors'],
  ['394832294', '27', 0, 4.30, '#f2f0ea', '#3a8a5a', '#f0eee8', 'white with green trim, a black and gold board over its five-foot way'],
  ['394832297', '29', 0, 5.52, '#f2f0ea', '#f2eee6', '#f0eee8', 'white with a red board over its five-foot way'],
  ['394832286', '31', 0, 5.19, '#a8d0b8', '#f2eee6', '#7a2a2a', 'green with maroon shutters and red doors'],
  ['394832291', '33', 0, 8.96, '#f0e0dc', '#e8a8b0', '#e08a3a', 'white and pink with orange window frames'],
];
// The west houses south of the cross lane, from the cross lane to Guillemard Road; the source numbers only Nos. 36 and
// 64-68, so Nos. 38-58 follow in order. [way, number, edge, width, wall, canopy, look]
const WEST_SOUTH = [
  ['394865120', '36', 2, 5.82, '#bce4dc', null, 'a pale aqua house with yellow arched windows and a yellow door'],
  ['394865117', '38', 1, 5.65, '#f2f0ea', null, 'a white house with a balcony over a steel gate'],
  ['394865122', '40', 1, 5.50, '#f2f0ea', '#3a3a3a', 'a white house under a dark tiled canopy hung with a red banner'],
  ['394865108', '42', 1, 5.50, '#f2f0ea', '#b4553d', 'a white clan house with arched upper windows under red tiled canopies'],
  ['394865109', '44', 1, 5.50, '#f2f0ea', '#b4553d', 'a white clan house under a red tiled canopy hung with a red banner'],
  ['394865111', '46', 1, 5.50, '#f2f0ea', null, 'a white clan house'],
  ['394865119', '48', 1, 5.50, '#f2f0ea', null, 'a white modern clan house with a glass ground floor'],
  ['394865110', '50', 1, 5.50, '#f2f0ea', null, 'a white house with a patterned breeze-block screen across its upper floor'],
  ['394865116', '52', 1, 5.50, '#e8a050', null, 'an orange clan house'],
  ['394865114', '54', 1, 5.50, '#ece4d0', null, 'a cream clan house under a blue awning with a red board'],
  ['394865118', '56', 1, 5.50, '#f2f0ea', null, 'a white clan house with a red board'],
  ['394865113', '58', 1, 5.27, '#f2f0ea', null, 'a white house with grey-blue windows'],
  ['394865115', '64', 1, 5.65, '#e8c040', null, 'a yellow clan house'],
  ['394865121', '66', 1, 13.29, '#e8c040', null, 'a long yellow clan house of two storeys, its upper windows in a band over green awnings'],
  ['394865112', '68', 2, 11.92, '#ece4d0', null, 'a cream clan house of two storeys with a red door'],
];
const WEST_SOUTH_SIGNS = { '42': 'Its board names a Chen clan association.', '44': 'Its board reads SHUN MIN ASSOCIATION.', '48': 'Its board names a clan association.',
  '52': 'Its board reads 南安善堂.', '56': 'Its board names a Singapore association.', '66': 'Its board reads NANYANG MAN CLAN GENERAL ASSOCIATION.', '68': 'Its board names a Hong Kong musical association.' };
// The east link houses south of the cross lane, Nos. 35-55, from the cross lane southward.
const EAST_SOUTH = [['394862771', '35', '#ecd27a'], ['394862774', '37', '#ecb490'], ['394862776', '39', '#f2f0ea'], ['394862778', '41', '#c8dcec'], ['394862780', '43', '#ecd27a'],
  ['394862782', '45', '#d0c0e0'], ['394862784', '47', '#b8d890'], ['394862786', '49', '#8ab0d8'], ['394862788', '51', '#f2f0ea'], ['394862790', '53', '#f2f0ea'], ['394862792', '55', '#f2f0ea']];

export const lorong24a = [
  ...WEST_NORTH.map(([w, number, , , wall, accent, shutters, look]) => house({ w, number, side: 'west', wall, accent, shutters, frames: ['2779', '2781', '2783', '2785'],
    look: `No. ${number} in the terrace of ornate two-storey shophouses on the west side of Lorong 24A, ${look}`,
    signs: number === '2' || number === '4' ? 'The front reads The Buddhist Library, with Chinese characters.' : number === '24' ? 'The board reads KHEK COMMUNITY LIEW CLAN ASSOCIATION, with Chinese characters.' : undefined })),
  ...EAST_NORTH.map(([w, number, , , wall, accent, shutters, look]) => house({ w, number, side: 'east', wall, accent, shutters, frames: ['2773', '2777', '2781', '2785'],
    look: `No. ${number} in the terrace of ornate two-storey shophouses on the east side of Lorong 24A, ${look}` })),
  ...WEST_SOUTH.map(([w, number, , , wall, canopy, look]) => house({ w, number, side: 'west', wall, canopy, kind: 'association', shutters: '#5a5048', frames: ['2757', '2763', '2767', '2771'],
    look: `No. ${number} among the houses south of the cross lane on the west side of Lorong 24A: ${look}`, signs: WEST_SOUTH_SIGNS[number] })),
  ...EAST_SOUTH.map(([w, number, wall]) => house({ w, number, side: 'east', wall, kind: 'link', canopy: '#a8443a', shutters: '#5a5048', frames: ['2765', '2769', '2771'],
    look: `No. ${number} in the row of newer two-storey link houses on the east side of Lorong 24A, painted in a pastel colour behind a brick wall and gate` })),
  plot({ id: 'l24a-federation', way: '394866036', front: 0, W: 13.80, storeys: 6, colours: { wall: '#9a3a44', frame: '#2a7a6a', glass: '#3a5a5a' }, frames: ['2759', '2761'], review: 6,
    label: 'No. 59 Lorong 24A Geylang', address: '59 Lorong 24A Geylang (the source tag)',
    look: 'a maroon building of about six storeys on the east side of Lorong 24A, its windows set in tall panels of green lattice, with a stair up to its entrance',
    signs: 'Chinese characters on its front name a Buddhist federation; the source way is named Singapore Buddhist Federation Building.',
    windows: grid([[1.2, 4.4], [9.4, 12.6]], floors(5, 4.1, 3.2), 2.0, 3), blocks: [plain('green lattice panel', [5.0, 8.8], [4.0, 19.0], '#2a7a6a', .05, .04)] }),
  plot({ id: 'l24a-federation-tower', way: '394866035', front: 0, W: 9.46, storeys: 7, colours: { wall: '#e8e8e4', frame: '#3a3c3e', glass: '#3a6a9a' }, frames: ['2757', '2759'], review: 6,
    label: 'Lorong 24A Geylang, east side, the curved glass block', address: 'East side of Lorong 24A Geylang, south of No. 59',
    look: 'a white block of about seven storeys on the east side of Lorong 24A, wrapped at its corner in curved bands of blue glass, behind a white wall lettered for a Buddhist federation',
    windows: [], blocks: [...floors(6, 4.0, 3.2).map(b => plain('blue glass band', span(9.46), [r2(b), r2(b + 1.8)], '#3a6a9a', .03, .02))] }),
  // Geylang Road's south side between Lorong 24 and Lorong 24A, west to east, with the corner east of Lorong 24A.
  ...[['395026239', '442', 2, 6.86, '#ece6d4', 'a cream four-storey shophouse with dark windows over a hair salon under a black fascia', 'The fascia reads E\'GARDEN HAIR STUDIO.'],
    ['395026246', '444', 3, 7.13, '#efece4', 'a white four-storey shophouse over a restaurant under a red and gold board', 'The board reads GOLDEN CASTLE, with Chinese characters.'],
    ['395026248', '446', 3, 5.26, '#a8683e', 'a four-storey shophouse faced in brown tiles, a minimart under a blue awning', 'The board reads HAO mart.'],
    ['395026254', '448', 3, 4.98, '#7ac87a', 'a green four-storey shophouse with green window frames, a minimart under red awnings', 'The board reads HAO mart, 24 hours.'],
    ['395026257', '450', 3, 5.57, '#7ac87a', 'a green four-storey shophouse with green window frames under a red awning'],
    ['395026241', '452', 3, 4.98, '#ece4c4', 'a cream four-storey shophouse with green window frames, a restaurant under a green awning', 'The board reads TASVEE RESTAURANT.'],
    ['395026258', '454', 3, 5.66, '#ece4c4', 'a cream four-storey shophouse with green window frames, a restaurant under a green awning', 'The board reads TASVEE RESTAURANT.'],
    ['395026261', '456', 3, 5.20, '#ecc8a8', 'a peach four-storey corner shophouse on the west corner of Lorong 24A, a café under black awnings', 'The fascia reads 456 BISTRO, and TOAST, BREAKFAST, CAFE on its Lorong 24A side.'],
    ['395026240', '458', 0, 4.43, '#ece4c4', 'a cream and green corner building on the east corner of Lorong 24A, an eating house under green awnings', 'The board reads YONG HE EATING HOUSE.'],
  ].map(([w, number, front, W, wall, look, signs]) => plot({ id: `gr-${number}`, way: w, front, W, storeys: 4, road: 'Geylang Road', colours: { wall, frame: '#3a5a3a', glass: '#2e3438' }, frames: ['1165', '1167', '2897', '2899'], review: 11,
    label: `No. ${number} Geylang Road`, address: `${number} Geylang Road`, look, signs,
    blocks: [plain('awning', [.2, r2(W - .2)], [2.5, 2.9], wall === '#7ac87a' ? '#b8302a' : number === '446' ? '#2a5a9a' : number >= '452' && number <= '454' ? '#2e7a5a' : '#2a2a2c', .5, .9),
      plain('blank board', [.3, r2(W - .3)], [3.0, 3.6], '#2a2a2c', .05, .04)] })),
  // Guillemard Road: the three houses west of the lane's mouth and the four east of it, west to east.
  ...[['394855076', '5076', 1, 7.72, 2, 'a white two-storey house under red tiled canopies'], ['394855074', '5074', 1, 6.94, 2, 'a white two-storey house under red tiled canopies'],
    ['394855072', '5072', 3, 7.22, 3, 'a white and orange three-storey house on the west corner of Lorong 24A, under red tiled canopies']]
    .map(([w, key, front, W, storeys, look]) => plot({ id: `l24a-guillemard-${key}`, way: w, front, W, storeys, road: 'Guillemard Road', colours: { wall: '#f0eeea', frame: '#3a3836', glass: '#2e3438' }, frames: ['2753', '2839'], review: 18,
      label: 'Guillemard Road, west of Lorong 24A', address: 'North side of Guillemard Road, west of Lorong 24A', look: `${look}, on the north side of Guillemard Road`,
      blocks: [plain('red tiled canopy', [.8, r2(W - .8)], [2.8, 3.2], '#b4553d', .3, .4)] })),
  ...[['394852572', '329', 1, 10.13, 2, '#ecc0a0', 'an old peach two-storey house under a red tiled roof on the east corner of Lorong 24A'], ['394852571', '327', 1, 8.14, 2, '#ece4d0', 'a cream two-storey house under a red tiled roof'],
    ['394852569', '325', 1, 7.13, 4, '#d8dadc', 'a grey and white modern house of four storeys'], ['394852574', '323', 3, 5.70, 2, '#ece4d0', 'a two-storey house under a red tiled roof']]
    .map(([w, number, front, W, storeys, wall, look]) => plot({ id: `gm-${number}`, way: w, front, W, storeys, road: 'Guillemard Road', colours: { wall, frame: '#3a3836', glass: '#2e3438' }, frames: ['2839', '2841'], review: 9.5,
      roof: storeys === 2 ? { type: 'hip', ridge: 9.4, colour: '#b4553d' } : undefined,
      label: `No. ${number} Guillemard Road`, address: `${number} Guillemard Road`, look: `${look}, on the north side of Guillemard Road` })),
];
export const lorong24aFrame = laneFrame, lorong24aLayout = laneLayout, lorong24aUpper = laneUpper, lorong24aReviews = laneReviews, lorong24aSides = laneSides;
