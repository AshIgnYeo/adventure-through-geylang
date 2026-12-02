// Lorongs 33 and 35 from Geylang Road to Sims Avenue, from the Geylang Road extract east of Lorong 31 and the Lorong 35
// extract of 2 December 2026, and KartaView's drives of May 2023: north up Lorong 33 on 18 May (sequence 8344889,
// frames 681-695 and 760-771) and south down Lorong 35 on 15 and 18 May (sequence 8344585, frames 6376-6392, and
// sequence 8344889, frames 658-724). Lorong 33 has old two-storey houses and a temple block on its west side among
// apartment blocks, with apartment blocks all along its east side; Lorong 35 is lined with apartment blocks, a Buddhist
// society and an eating house at its Geylang Road corner. Every plot is photographed massing on its source outline,
// matched to the frames by its position along the lane, with openings placed by estimate. Heights follow storey counts
// and carry about ±2 m, ±4 m for five storeys or more. Every building is unnamed for now, its boards drawn blank.
// See docs/lorong-33-brief.md.
import { way, laneFrame, laneLayout, laneUpper, laneReviews, laneSides } from './lane-house-layout.mjs';
import { kv } from './sims-avenue-north-layout.mjs';
import { grid, spread, floors, span, plain, r2 } from './lorong-25-layout.mjs';

const L33 = 'Lorong 33 Geylang', L35 = 'Lorong 35 Geylang';
const DATE = { [L33]: '18 May 2023', [L35]: '15 and 18 May 2023' };
// Each outline's front edge, its width and the front's distance from its lane's centreline, measured from the outlines.
const EDGE = { '454438275': [3, 9.86, 9.7], '683933954': [2, 4.93, 9.8], '683933953': [2, 4.92, 9.8], '683933952': [2, 4.92, 9.8], '683933950': [2, 4.93, 9.8],
  '454442993': [1, 12.1, 13.1], '454442992': [1, 11.51, 13.1], '454442991': [1, 8.31, 8.7], '454442990': [2, 21.14, 13.1], '454442987': [4, 8.53, 12.3], '683933964': [3, 11.63, 14.3],
  '454442994': [9, 36.08, 6.1], '454442995': [3, 16.68, 25.6], '683933956': [22, 19.37, 14.4], '683933957': [4, 20.54, 14.2], '683933959': [8, 3.91, 16.8], '683933961': [7, 11.7, 12.4],
  '683933962': [11, 3.72, 13.1], '538179734': [0, 21.47, 11.3], '454444672': [2, 12.38, 11.4], '454444671': [1, 22.01, 15.4], '454444670': [1, 28.36, 15.8], '454444669': [0, 35.84, 12.5],
  '454444254': [1, 18.25, 3.8], '454444253': [2, 22.49, 9.6], '1162971302': [3, 9.36, 6.9], '454444252': [2, 20.72, 9.7], '1162971304': [2, 15.95, 10.6], '1162971303': [0, 12.95, 11.9] };
const W = w => EDGE[w][1];

const plot = ({ id, way: w, storeys, height = r2(storeys * 3.2 + .4), road, roof, colours, label, address, look, signs, frames, review, noReview, windows, blocks = [], heldFlat }) => {
  const [front, Wd, d] = EDGE[w];
  const note = ` It is seen in KartaView's drives of ${DATE[road]} (open question 84), which show no party walls to place a frame by, so it is modelled as photographed massing on its source outline: colours, storeys, roofs and main features as photographed, with openings placed by estimate.`;
  return {
    id, buildingIds: [w], kind: 'unnamed', unnamed: true, frontEdge: front, reviewRoad: road,
    ...(noReview ? { noReview: true } : { review: { distance: review ?? r2(d + 2.5), pitch: height > 14 ? 30 : 18 } }),
    shellInset: .3, upperInset: .15, ceiling: .2, fiveFootWay: .02, height, roof: roof ?? { type: 'flat', colour: '#9a9c98' },
    colours: { trim: colours.wall, frame: '#2e3032', glass: '#3a4a56', back: '#3a3836', floor: '#a8a296', pier: colours.wall, ...colours },
    name: `${label} (May 2023 massing, occupant not identified)`, address,
    evidence: `KartaView panoramas of May 2023 show ${look}.${signs ? ' ' + signs : ''} Listings could not be checked (open question 84), so no name is given${signs ? ' and the lettering is not drawn' : ''}.${storeys > 1 ? ` Its height follows its ${storeys} storeys and carries about ±${storeys >= 5 ? 4 : 2} m.` : ''}` + note,
    sources: [way(w), ...frames.map(([seq, f]) => kv(seq, f))],
    windows: windows ?? grid(spread(Wd, Math.max(1, Math.round((Wd - 1) / 3.2)), Math.min(1.5, Wd / 3)), floors(storeys - 1, 4.1, 3.2), 1.6), blocks,
    ...(heldFlat ? { heldFlat: true } : {}),
  };
};
const f33 = (...n) => n.map(f => ['8344889', f]), f35 = (...n) => n.map(f => ['8344585', f]), g35 = (...n) => n.map(f => ['8344889', f]);
const tiles = (ridge, colour = '#a85a3e') => ({ type: 'hip', ridge, colour });
const white = { wall: '#f2f2ee', frame: '#3a3c3e', glass: '#3a4a56' }, cream = { wall: '#ece4cc', frame: '#3a3c3e', glass: '#3a4a56' };
const lane33 = (w, n, side, rest) => ({ way: w, road: L33, label: `No. ${n} Lorong 33 Geylang`, address: `${n} Lorong 33 Geylang (the source tag)`, ...rest, look: `${rest.look} on the ${side} side of Lorong 33` });
const lane35 = (w, side, label, rest) => ({ way: w, road: L35, label: `Lorong 35 Geylang, ${label}`, address: `${side[0].toUpperCase() + side.slice(1)} side of Lorong 35`, ...rest, look: `${rest.look} on the ${side} side of Lorong 35` });
const terrace = (w, n, wall, look, frames) => plot(lane33(w, n, 'west', { id: `l33-${n}`, storeys: 2, height: 7.6, roof: tiles(9.4), colours: { wall, frame: '#3a3836', glass: '#2e3438' }, frames, look,
  windows: [{ u: [.6, r2(W(w) - .6)], h: [4.4, 6.0], panes: 2, out: .02 }], blocks: [plain('door', [1.6, 3.2], [0, 2.4], '#4a4440', .006, .01)] }));

export const lorong33 = [
  // Lorong 33, west side, Geylang Road to Sims Avenue.
  plot(lane33('454438275', 1, 'west', { id: 'l33-1', storeys: 2, height: 7.6, colours: { wall: '#f0eee8', frame: '#3a5a9a', glass: '#2e3438' }, frames: f33('681'),
    look: 'a worn white two-storey house with blue piers and blue tarpaulins at its door, behind the Geylang Road row,', blocks: [plain('blue pier', [.2, .7], [0, 3.6], '#3a5a9a', .006, .01), plain('blue pier', [9.1, 9.6], [0, 3.6], '#3a5a9a', .006, .01)] })),
  terrace('683933954', 3, '#f0eee8', 'a worn white two-storey terrace house with blue arcade piers', f33('684')),
  terrace('683933953', 5, '#f0eee8', 'a worn white two-storey terrace house with blue arcade piers', f33('684')),
  terrace('683933952', 7, '#b8704e', 'a two-storey terrace house faced in brick, with ornate gold lettering and red lanterns over a grilled door', f33('686')),
  terrace('683933950', 9, '#ece6da', 'a two-storey terrace house with a plain cream front', f33('686')),
  plot(lane33('454442993', 11, 'west', { id: 'l33-11', storeys: 4, colours: white, frames: f33('686', '760'), look: 'a white apartment block of four storeys with balconies over a gated car porch' })),
  plot(lane33('454442992', 15, 'west', { id: 'l33-15', storeys: 3, roof: tiles(11.6), colours: white, frames: f33('763'), look: 'a white three-storey house with red tiled eaves over each floor, behind a garden' ,
    blocks: [plain('red tiled eave', [.4, 11.1], [3.6, 3.9], '#a85a3e', .4, .8), plain('red tiled eave', [.4, 11.1], [6.8, 7.1], '#a85a3e', .4, .8)] })),
  plot(lane33('454442991', 21, 'west', { id: 'l33-21', storeys: 2, height: 7.6, colours: { wall: '#8a8e94', frame: '#3a3c3e', glass: '#2e3438' }, frames: f33('763', '765'),
    look: 'a grey two-storey house with a black board by its gate', signs: 'Its board names an academy.', blocks: [plain('blank black board', [.6, 4.6], [3.0, 3.6], '#1e1e20', .05, .04)] })),
  plot(lane33('454442990', 25, 'west', { id: 'l33-25', storeys: 6, roof: { type: 'flat', colour: '#d07a2e' }, colours: { wall: '#8a8e94', frame: '#2e8a5a', glass: '#2e3a3a' }, frames: f33('765'),
    look: 'a grey block of six storeys used as a temple, with green-framed windows under orange eaves and vertical Chinese lettering down its front, behind a red brick wall with a stone lion',
    signs: 'The vertical lettering names a Tian Hou temple.', blocks: [plain('red brick wall', [.2, 20.9], [0, 1.6], '#a8583e', 1.0, .3), plain('blank vertical lettering', [.6, 2.2], [4.2, 18.6], '#4a4c50', .05, .04)] })),
  plot(lane33('454442987', 31, 'west', { id: 'l33-31', storeys: 7, colours: white, frames: f33('770'), look: 'a white apartment block of about seven storeys with balconies over a gated entrance' })),
  plot(lane33('683933964', 35, 'west', { id: 'l33-35', storeys: 8, colours: white, frames: f33('770', '695'), look: 'a white apartment block of about eight storeys near Sims Avenue, seen past the block at No. 31' })),
  // Lorong 33, east side, Geylang Road to Sims Avenue.
  plot(lane33('454442994', 8, 'east', { id: 'l33-8', storeys: 7, colours: white, frames: f33('681', '684', '686', '760'),
    look: 'a long white apartment block of about seven storeys with balconies over an open car park, behind a low white wall and a lawn', signs: 'A plaque by its gate reads SIMS MEADOWS.',
    blocks: [plain('low white wall', [.2, 35.8], [0, 1.2], '#f2f2ee', 1.0, .2)] })),
  plot(lane33('454442995', 8, 'east', { id: 'l33-8-rear', storeys: 7, noReview: true, colours: white, frames: f33('686'), label: 'No. 8 Lorong 33 Geylang, the rear block',
    look: 'the rear block of the white apartment block at No. 8, standing behind it away from the lane, taken to match it' })),
  plot(lane33('683933956', 16, 'east', { id: 'l33-16', storeys: 8, colours: { wall: '#f2f2ee', frame: '#2e7a5a', glass: '#3a4a56' }, frames: f33('763', '765'),
    look: 'a white apartment block of about eight storeys with green awnings over its windows, behind black railings and a lawn',
    blocks: floors(7, 4.1, 3.2).map(h => plain('green awnings', [.6, 18.8], [r2(h + 1.7), r2(h + 2.0)], '#2e7a5a', .3, .5)) })),
  plot(lane33('683933957', 26, 'east', { id: 'l33-26', storeys: 8, colours: { wall: '#ece4cc', frame: '#3a7ab0', glass: '#3a4a56' }, frames: f33('691', '770'),
    look: 'a cream and white apartment block of about eight storeys with arched windows under blue awnings, behind a white balustrade' })),
  plot(lane33('683933959', 30, 'east', { id: 'l33-30', storeys: 6, colours: white, frames: f33('770'), look: 'a white apartment block of about six storeys, its front stepped back in balconies' })),
  plot(lane33('683933961', 34, 'east', { id: 'l33-34', storeys: 6, colours: white, frames: f33('695'), look: 'a white apartment block of about six storeys' })),
  plot(lane33('683933962', 38, 'east', { id: 'l33-38', storeys: 8, colours: cream, frames: f33('695'), look: 'a cream apartment block of about eight storeys with arched balconies at the Sims Avenue end of the lane' })),
  // Lorong 35, west side, Sims Avenue to Geylang Road.
  plot(lane35('454444669', 'west', 'the white and teal block', { id: 'l35-teal', storeys: 6, colours: { wall: '#f2f2ee', frame: '#3aa090', glass: '#3a6a6a' }, frames: [...f35('6380'), ...g35('658')],
    look: 'a white apartment block of about six storeys with teal-framed windows, behind a wall of grey stone with white railings', blocks: [plain('grey stone wall', [.2, 35.6], [0, 1.4], '#6a6c6e', 1.0, .3)] })),
  plot(lane35('454444670', 'west', 'the white block with fins', { id: 'l35-fins', storeys: 6, colours: { wall: '#f2f0ea', frame: '#d8a830', glass: '#3a4a56' }, frames: f35('6380'),
    look: 'a white block of about six storeys fronted by tall white fins, hung with banners over a yellow board', signs: 'The yellow board names the occupant.',
    blocks: [...spread(28.36, 8, .5).map(u => plain('white fin', u, [3.6, 19.4], '#f2f2ee', .4, .3)), plain('blank yellow board', [6.0, 18.0], [3.0, 3.8], '#e8c830', .05, .04)] })),
  plot(lane35('454444671', 'west', 'the cream block', { id: 'l35-cream', storeys: 7, colours: cream, frames: [...f35('6388'), ...g35('724')], look: 'a cream apartment block of about seven storeys behind a fence' })),
  plot(lane35('454444672', 'west', 'the white block with a dark base', { id: 'l35-dark-base', storeys: 6, colours: white, frames: g35('724'),
    look: 'a white block of about six storeys over a dark-faced ground floor with a lettered sign', blocks: [plain('dark base', [.2, 12.2], [0, 3.6], '#3a3c3e', .006, .01)] })),
  plot(lane35('538179734', 'west', 'the cream block near Geylang Road', { id: 'l35-cream-south', storeys: 7, colours: cream, frames: [...f35('6388'), ...g35('724')], look: 'a cream apartment block of about seven storeys behind a fence, north of the Geylang Road row' })),
  // Lorong 35, east side, Sims Avenue to Geylang Road.
  plot(lane35('1162971303', 'east', 'the grey block at Sims Avenue', { id: 'l35-rezi', storeys: 6, colours: { wall: '#8a8c8e', frame: '#3a3c3e', glass: '#2e3a44' }, frames: [...f35('6376'), ...g35('712')],
    look: 'a grey modern apartment block of about six storeys, its front a grid of dark frames over a car park entrance, near Sims Avenue', signs: 'The source way names it Rezi 35.' })),
  plot(lane35('1162971304', 'east', 'the block with a curved front', { id: 'l35-sixteen35', storeys: 6, colours: { wall: '#ecebe6', frame: '#5a5c5e', glass: '#3a4a56' }, frames: [...f35('6380'), ...g35('658')],
    look: 'a white and grey modern apartment block of about six storeys with a curved front of vertical fins and lettering over its entrance, behind a lawn', signs: 'The lettering reads Sixteen35, as the source way names it.',
    blocks: spread(15.95, 7, .3).map(u => plain('vertical fin', u, [3.6, 19.4], '#d8d8d4', .3, .2)) })),
  plot(lane35('454444252', 'east', 'the white block', { id: 'l35-white-north', storeys: 7, colours: white, frames: f35('6380', '6388'), look: 'a white apartment block of about seven storeys' })),
  plot(lane35('1162971302', 'east', 'the white block north of the society', { id: 'l35-white-south', storeys: 7, colours: white, frames: f35('6388'), look: 'a white apartment block of about seven storeys north of the Buddhist society' })),
  plot(lane35('454444253', 'east', 'the Buddhist society', { id: 'l35-society', storeys: 5, colours: { wall: '#f2f0ea', frame: '#3a3c3e', glass: '#3a4a56' }, frames: [...f35('6388'), ...g35('724')],
    look: 'a white building of five storeys with a maroon awning over its ground floor and a white name board by the lane, used as a Buddhist society', signs: 'The name board names a Buddhist society at No. 2 Lorong 35.',
    blocks: [plain('maroon awning', [.4, 22.1], [2.6, 3.0], '#8a2a2a', .8, 1.2), plain('white name board', [14.0, 20.0], [0, 1.6], '#f2f2ee', 1.4, .2)] })),
  plot(lane35('454444254', 'east', 'the eating house at Geylang Road', { id: 'l35-corner', storeys: 3, heldFlat: true, colours: { wall: '#a8704e', frame: '#3a3836', glass: '#2e3438' }, frames: f35('6390', '6392'),
    look: 'a three-storey corner building faced in brown tiles at the corner of Geylang Road, with green awnings over an eating house', signs: 'Its boards read CURRY RICE.',
    blocks: [plain('green awning', [.4, 17.8], [2.6, 3.0], '#2e7a5a', .006, .01)] })),
];
export const lorong33Frame = laneFrame, lorong33Layout = laneLayout, lorong33Upper = laneUpper, lorong33Reviews = laneReviews, lorong33Sides = laneSides;
