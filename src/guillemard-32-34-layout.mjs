// Guillemard Road's north side from Lorong 32 to Lorong 34, from the Lorong 32 extract of 2 December 2026 and KartaView's
// drive of 19 May 2023 east along Guillemard Road (sequence 8344969, frames 1562-1574). West of a service lane it is a
// row of two-storey terrace houses under red tiled roofs, set back behind front gardens; east of the lane it is a curved
// white corner building and a row of cream two-storey shophouses with grilled upper floors, ending in a curved corner
// shophouse at Lorong 34. Every plot is photographed massing on its source outline, matched to the frames by its
// position along the road, with openings placed by estimate. Heights follow storey counts and carry about ±2 m. Every
// building is unnamed for now, its boards drawn blank. See docs/guillemard-32-34-brief.md.
import { way, laneFrame, laneLayout, laneUpper, laneReviews, laneSides } from './lane-house-layout.mjs';
import { kv } from './sims-avenue-north-layout.mjs';
import { plain, r2 } from './lorong-25-layout.mjs';

const ROAD = 'Guillemard Road', SEQ = '8344969';
const note = ' It is seen in KartaView\'s drive of 19 May 2023 along Guillemard Road (open question 84), which shows no party walls to place a frame by, so it is modelled as photographed massing on its source outline: colours, storeys, roofs and main features as photographed, with openings placed by estimate.';
// Each outline's front edge, its width and the front's distance from Guillemard Road's centreline, measured from the outlines.
const EDGE = { '395019673': [3, 6.7, 19.2], '395019657': [1, 6.63, 20.1], '395019672': [1, 6.88, 21.7], '395019652': [2, 6.93, 20.5], '395019659': [0, 7.69, 22.3], '395019654': [0, 7.18, 21.1],
  '395025748': [1, 5.5, 8.3], '395025760': [0, 5.0, 8.3], '395025764': [1, 6.41, 8.4], '395025752': [0, 5.72, 8.4], '395025754': [1, 6.09, 8.4], '395025769': [0, 5.1, 8.5],
  '395025755': [1, 7.37, 8.5], '395025757': [0, 9.24, 8.6], '395025761': [1, 7.11, 8.6] };

const plot = ({ w, number, slug, storeys = 2, height, wall, frame = '#3a3836', look, signs, frames, roof, windows, blocks = [] }) => {
  const [front, W, d] = EDGE[w], h = height ?? r2(storeys * 3.2 + 1.0);
  return {
    id: `gu-${slug ?? number}`, buildingIds: [w], kind: 'unnamed', unnamed: true, frontEdge: front, reviewRoad: ROAD, review: { distance: r2(d + 2.5), pitch: 10 },
    shellInset: .3, upperInset: .15, ceiling: .2, fiveFootWay: .02, height: h, roof: roof ?? { type: 'flat', colour: '#9a9c98' },
    colours: { wall, trim: wall, frame, glass: '#2e3438', back: '#3a3836', floor: '#a8a296', pier: wall },
    name: `${typeof number === 'number' ? `No. ${number} Guillemard Road` : `Guillemard Road, north side, ${number}`} (May 2023 massing, occupant not identified)`,
    address: typeof number === 'number' ? `${number} Guillemard Road (the source tag)` : 'North side of Guillemard Road between Lorong 32 and Lorong 34',
    evidence: `KartaView panoramas of May 2023 show ${look} on the north side of Guillemard Road between Lorongs 32 and 34.${signs ? ' ' + signs : ''} Listings could not be checked (open question 84), so no name is given${signs ? ' and the lettering is not drawn' : ''}. Its height follows its ${storeys} storeys and carries about ±2 m.` + note,
    sources: [way(w), ...frames.map(f => kv(SEQ, f))],
    windows: windows ?? [{ u: [.6, r2(W - .6)], h: [4.6, 6.4], panes: W > 6 ? 3 : 2, out: .02 }], blocks,
  };
};
const W = w => EDGE[w][1];
const tiled = h => ({ type: 'gable', ridge: r2(h + 2.4), ridgeDepth: .5, overhang: .6, colour: '#a8483e' });
const terrace = (w, number, wall, frames) => plot({ w, number, height: 7.4, wall, roof: tiled(7.4), frames,
  look: 'a two-storey terrace house under a red tiled roof, its upper floor faced in cream and brown, set back behind a front garden and gate, one of a row west of the service lane',
  blocks: [plain('red tiled eave', [.1, r2(W(w) - .1)], [3.2, 3.5], '#a8483e', .5, 1.0), plain('front garden wall', [.1, r2(W(w) - .1)], [0, 1.2], '#a8583e', 4.0, .2)] });
// A cream two-storey shophouse with a grilled upper floor over a shop.
const shop = (w, number, frames, extra = [], look = 'a cream two-storey shophouse with grilled upper windows over a shop') => plot({ w, number, slug: number.replace(/\s+/g, '-'), height: 7.8, wall: '#ece4cc', frames, look,
  windows: [{ u: [.4, r2(W(w) - .4)], h: [4.4, 6.4], panes: 3, out: .02 }], blocks: [plain('window grilles', [.43, r2(W(w) - .43)], [4.43, 6.37], '#e8e4d8', .04, .006), plain('shopfront', [.4, r2(W(w) - .4)], [0, 3.0], '#3a3836', .006, .01), ...extra] });
const awning = (w, colour) => plain('awning', [.3, r2(W(w) - .3)], [2.6, 3.0], colour, .9, 1.4);

export const guillemard3234 = [
  // West of the service lane, west to east.
  ...[['395019673', 359, '#ece4cc'], ['395019657', 361, '#ece0c8'], ['395019652', 365, '#ece4cc'], ['395019659', 367, '#ece0c8'], ['395019654', 369, '#ece4cc']].map(([w, n, wall]) => terrace(w, n, wall, ['1564', '1566'])),
  plot({ w: '395019672', number: 363, storeys: 3, wall: '#ece4cc', roof: tiled(10.4), frames: ['1564'], look: 'a three-storey terrace house under a red tiled roof set back behind a front garden, among the two-storey houses west of the service lane',
    blocks: [plain('front garden wall', [.1, 6.78], [0, 1.2], '#a8583e', 4.0, .2)] }),
  // East of the service lane, west to east.
  plot({ w: '395025748', number: 371, storeys: 3, wall: '#f2f2ee', frames: ['1566'], look: 'a white three-storey corner building east of the service lane, its corner curved, with a balconied upper floor over a shop',
    blocks: [plain('balcony railing', [.2, 5.3], [7.0, 8.0], '#3a3c3e', .6, .1), plain('shopfront', [.4, 5.1], [0, 3.0], '#3a3836', .006, .01)] }),
  shop('395025760', 'shophouse 1', ['1566', '1569']),
  shop('395025764', 'shophouse 2', ['1569'], [awning('395025764', '#3a5aa8')], 'a cream two-storey shophouse with grilled upper windows over an interiors shop under a blue awning'),
  shop('395025752', 'shophouse 3', ['1569'], [awning('395025752', '#c0303a')], 'a cream two-storey shophouse with grilled upper windows over a trading company under a red awning'),
  shop('395025754', 'shophouse 4', ['1569', '1571'], [awning('395025754', '#c0303a')], 'a cream two-storey shophouse with grilled upper windows over a trading company under a red awning'),
  shop('395025769', 'shophouse 5', ['1571']),
  shop('395025755', 'shophouse 6', ['1571'], [plain('blank board', [.4, 6.9], [3.1, 3.7], '#e8c830', .05, .04)]),
  shop('395025757', 'shophouse 7', ['1571', '1574'], [plain('red canopy', [1.0, 5.0], [2.6, 3.0], '#c0303a', .9, 1.4)]),
  plot({ w: '395025761', number: 'the curved corner shophouse at Lorong 34', slug: 'lorong-34-corner', wall: '#ece4cc', frames: ['1574'], height: 7.8,
    look: 'a cream two-storey shophouse at the west corner of Lorong 34, its corner curved under a large food board, over a shop under a blue awning', signs: 'Its awning names a gas supplier.',
    blocks: [plain('food board', [.3, 6.8], [5.0, 6.6], '#c0303a', .1, .1), awning('395025761', '#2a4a9a')] }),
];
export const guillemard3234Frame = laneFrame, guillemard3234Layout = laneLayout, guillemard3234Upper = laneUpper, guillemard3234Reviews = laneReviews, guillemard3234Sides = laneSides;
