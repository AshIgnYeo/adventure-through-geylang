import fs from 'node:fs';
const xml = fs.readFileSync(new URL('../public/osm-source.osm', import.meta.url), 'utf8');
const attrs = text => Object.fromEntries([...text.matchAll(/([\w:]+)="([^"]*)"/g)].map(m => [m[1], m[2]]));
// The dated extensions (open question 81, with 52 and 62; and question 104): downloads reaching beyond the retained
// extract, read in order. Wherever an earlier file holds an element, its version is kept, so the retained extract always
// wins; a way found only in an extension is taken in by id, never by name or by the rectangle.
//   osm-extension.osm       103.8758-103.8822 E, 1.3095-1.3155 N, retrieved 22 November 2026
//   osm-extension-east.osm  103.8822-103.8832 E, 1.3095-1.3135 N, retrieved 28 November 2026 (Lorong 22's east side)
//   osm-extension-lorong-25.osm  103.8822-103.8834 E, 1.3131-1.3158 N, retrieved 28 November 2026 (Lorong 25)
//   osm-extension-lorong-24.osm  103.8826-103.8845 E, 1.3100-1.3133 N, retrieved 28 November 2026 (Lorong 24)
//   osm-extension-geylang-east.osm  103.8834-103.8850 E, 1.3131-1.3140 N, retrieved 30 November 2026 (Geylang Road to Lorong 26)
//   osm-extension-lorong-26.osm  103.8845-103.8856 E, 1.3100-1.3134 N, retrieved 30 November 2026 (Lorong 26)
//   osm-extension-lorong-28.osm  103.8854-103.8866 E, 1.3105-1.3140 N, retrieved 30 November 2026 (Lorong 28)
//   osm-extension-geylang-north.osm  103.8832-103.8872 E, 1.3135-1.3150 N, retrieved 2 December 2026 (Geylang Road's north side)
//   osm-extension-lorong-27.osm  103.8832-103.8852 E, 1.3148-1.3162 N, retrieved 2 December 2026 (Lorongs 27 and 27A to Sims Avenue)
//   osm-extension-lorong-29.osm  103.8852-103.8874 E, 1.3148-1.3166 N, retrieved 2 December 2026 (Lorongs 29 and 31 to Sims Avenue)
//   osm-extension-geylang-33.osm  103.8868-103.8892 E, 1.3130-1.3150 N, retrieved 2 December 2026 (Geylang Road, Lorong 31 to Lorong 36)
//   osm-extension-lorong-35.osm  103.8872-103.8892 E, 1.3148-1.3168 N, retrieved 2 December 2026 (Lorongs 33 and 35 to Sims Avenue)
//   osm-extension-lorong-32.osm  103.8864-103.8882 E, 1.3104-1.3132 N, retrieved 2 December 2026 (Lorongs 32 and 34 to Guillemard Road)
//   osm-extension-lorong-36.osm  103.8878-103.8896 E, 1.3110-1.3143 N, retrieved 2 December 2026 (Lorong 36 to Guillemard Road)
//   osm-extension-geylang-40.osm  103.8884-103.8908 E, 1.3136-1.3154 N, retrieved 2 December 2026 (Geylang Road, Lorong 35 to Lorong 42)
//   osm-extension-lorong-40.osm  103.8886-103.8910 E, 1.3120-1.3138 N, retrieved 2 December 2026 (Lorongs 38 and 40)
//   osm-extension-geylang-44.osm  103.8900-103.8925 E, 1.3138-1.3158 N, retrieved 2 December 2026 (Geylang Road, Lorong 42 to No. 714)
const extensionFiles = ['osm-extension.osm', 'osm-extension-east.osm', 'osm-extension-lorong-25.osm', 'osm-extension-lorong-24.osm', 'osm-extension-geylang-east.osm', 'osm-extension-lorong-26.osm', 'osm-extension-lorong-28.osm', 'osm-extension-geylang-north.osm', 'osm-extension-lorong-27.osm', 'osm-extension-lorong-29.osm', 'osm-extension-geylang-33.osm', 'osm-extension-lorong-35.osm', 'osm-extension-lorong-32.osm', 'osm-extension-lorong-36.osm', 'osm-extension-geylang-40.osm', 'osm-extension-lorong-40.osm', 'osm-extension-geylang-44.osm'].map(f => fs.readFileSync(new URL('../public/' + f, import.meta.url), 'utf8'));
const nodes = new Map([...xml.matchAll(/<node\b[^>]*>/g)].map(([s]) => { const a=attrs(s); return [a.id, [+a.lon, +a.lat]]; }));
for (const extensionXml of extensionFiles) for (const [s] of extensionXml.matchAll(/<node\b[^>]*>/g)) { const a=attrs(s); if (!nodes.has(a.id)) nodes.set(a.id, [+a.lon, +a.lat]); }
const wayId = text => attrs(text.slice(0, text.indexOf('>'))).id;
const retainedWays = [...xml.matchAll(/<way\b[^>]*>[\s\S]*?<\/way>/g)].map(([text]) => ({ text, extension: false }));
const seenIds = new Set(retainedWays.map(w => wayId(w.text)));
const extensionWays = extensionFiles.flatMap(extensionXml => [...extensionXml.matchAll(/<way\b[^>]*>[\s\S]*?<\/way>/g)].map(([text]) => ({ text, extension: true })))
  .filter(w => { const id = wayId(w.text); if (seenIds.has(id)) return false; seenIds.add(id); return true; });
// Lorong 15 was added on 10 October 2026 (open question 10), and Lorongs 9, 10 and 12 the same day (open question 24).
const names = ['Lorong 9 Geylang', 'Lorong 10 Geylang', 'Lorong 11 Geylang', 'Lorong 12 Geylang', 'Lorong 13 Geylang', 'Lorong 15 Geylang', 'Geylang Road', 'Sims Avenue'];
// Widened on 10 October 2026 (open question 26) to contain the five boundary blocks west, east and south.
const bounds = [103.87597, 1.31150, 103.87859, 1.31425];
const inside = ([lon,lat]) => lon>=bounds[0] && lon<=bounds[2] && lat>=bounds[1] && lat<=bounds[3];
// Lorong 17 between Geylang Road and Sims Avenue (open question 35, 12 October 2026): the lane's own buildings and
// road ways are taken by id rather than by widening the rectangle, which would also take in the backs of Lorong 19.
const lorong17 = {
  buildings: ['454254236', '454254237', '454254238', '454254240', '454254249', '454254250', '454254251', '454254252', '454254253', '454254307', '454254308'],
  // The lane from Geylang Road to Sims Avenue, in order, then the Geylang Road and Sims Avenue links to its junctions.
  lane: ['23513619', '666814499', '666814498', '632264504', '666814496', '1116853508', '666814497'],
  links: ['632255677', '660070909', '727628958', '75512569'],
};
// Lorong 19 between Geylang Road and Sims Avenue (open question 42, 12 October 2026), taken the same way: the lane's
// buildings with the corners at both ends, and the Geylang Road and Sims Avenue houses between Lorong 17 and Lorong 19
// that line the links (open question 43; Sims Avenue Nos. 136-144 stand on authored footprints, since No. 134's
// outline, moved under open question 39, overlaps No. 136's source outline). Lorong Bachok's mouth is kept as road.
const lorong19 = {
  buildings: [
    '454254263', '454254248', '476113985', '454254241', '476113983', '476113984', '454254239', '454254309', '454254310',
    '454254168', '454254246', '1223524381', '454254247', '454254314', '454254339',
    '454254254', '454254256', '454254258', '454254260', '454254262',
    '682928736', '682928738', '682928739', '682928741', '682928744',
  ],
  // The lane's ways run south, so they are listed from Sims Avenue to Geylang Road; the corridor reverses them.
  lane: ['23513604', '476106528', '666818478', '476106525', '666818477', '666818476', '476106529'],
  links: ['666814409', '475136317', '659861350', '659861351'],
  bachok: ['23513607'],
};
// Lorong 21 between Geylang Road and Sims Avenue (open question 47, 13 October 2026), taken as Lorong 19 was: the lane's
// buildings with the corners at both ends and at Lorong Bachok, and the Sims Avenue houses back to Lorong 19 (No. 150
// to No. 176), as question 43 did for Lorong 19. On Geylang Road the corner block runs back to Lorong 19's east corner.
// Lorong Bachok's east mouth is kept as road; the Bachok row and the part north of Sims Avenue wait.
const lorong21 = {
  buildings: [
    '454254167', '1223524387', '1223524388', '1223524384', '1223524383', '1223524382', '1223524385', '1223524386', '454254329', '454254330',
    '454254164', '454254165', '454254160', '454254144',
    '454254331', '454254332', '454254333', '454254334', '454254335', '454254336', '454254337', '454254338',
  ],
  // The lane's ways run north, from Geylang Road to Sims Avenue.
  lane: [
    '666022183', '666022182', '666022172', '666022181', '666022180', '666022179', '666022178', '666022177', '666022176', '666022175',
    '666022171', '23513608', '745691412', '666022173', '666022174', '666022170', '666022169', '666022168', '666022167', '666022166',
  ],
  // Geylang Road runs west and Sims Avenue east: from 17 m east of Lorong 21's junction to Lorong 19's, and on from
  // Lorong 19's junction past Lorong 21's.
  geylangRoad: ['660071012', '74719099', '666814636', '660071013', '660071015', '660071014', '475136316', '666814637', '660070911'],
  simsAvenue: ['632842878', '632842876', '632842880'],
  bachok: ['666807847'],
};
// Lorong 14 from Geylang Road to the south edge of the extract (open question 51, 17 October 2026), taken as Lorong 21
// was: the lane's buildings, with the east corner block on Geylang Road and the Geylang Road row east to Lorong 16 (No.
// 292 to No. 308). The west corner on Geylang Road is a green with no building. Talma Road's east mouth is kept as road;
// the Talma Road row waits. The lane runs on south beyond the extract (open question 52).
const lorong14 = {
  buildings: [
    '121872892', '764372595',
    '454274618', '454274615', '454274614', '454274611', '454274608', '764372579', '764372578', '454274677', '764372577', '476141643',
    '454254175', '454254174', '454254173', '454254172',
    '454254171', '454254170', '454254169', '764372576', '475173286', '764372575', '764372574', '764372572', '764372573',
  ],
  // The lane's ways run south, from Geylang Road to the extract's edge.
  lane: ['23513328', '632264920', '666824710', '666824711', '666824717', '666824709', '666824712', '666824713', '666824714', '666824715', '666824716', '666037192', '762862447'],
  talma: ['644896804'],
};
// Lorong 16 from Geylang Road to the south end of the extract (open question 61, 17 October 2026), taken as Lorong 21 was:
// the lane's buildings, with the west corner on Geylang Road (Nos. 310-314) and the south-east corner at the head of
// Westerhout Road. Its junction lies on the Geylang Road link from Lorong 19 to Lorong 21, so no new link is needed.
const lorong16 = {
  buildings: [
    '764372570', '764372571', '764372569', '763764689', '763764687', '763764688', '763764676', '764372580', '763764654',
    '763764666', '763764665', '763764664', '763764667', '763764668', '454274647', '763764669', '763764670', '763764671',
    '763764673', '763764672', '763764674', '763764675', '121872890', '763764678', '763764679', '763764680', '763764681',
    '763764682', '763764686', '763764685', '763764684', '763764683',
  ],
  // The lane's ways run north, so they are listed from the south end to Geylang Road; the corridor reverses them.
  lane: ['632249196', '666011790', '666011791', '776937485', '23513325'],
};
// Lorong 18 between Geylang Road and Westerhout Road (open question 71, 17 October 2026), taken as Lorong 21 was: the
// lane's buildings with the corners at both ends of both sides. On Geylang Road the west corner block (way 541941365)
// runs back to Lorong 16's east corner and is taken whole. Westerhout Road's mouth is kept as road; the stub south of it,
// the Westerhout Road row and Geylang Road east of No. 350 wait.
const lorong18 = {
  buildings: [
    '541941365',
    '454274650', '454274632', '764372568', '764372567', '764372566', '454274634', '764372565', '454274635', '454274637',
    '454274639', '454274640', '764372564', '764372563', '454274642', '764372562', '454274643', '764372561', '454274645',
    '454438314', '764372560', '764372559', '1470917582', '764372541', '121872891', '764372540',
  ],
  // The lane's ways run north, so they are listed from the edge of the extract, south of Westerhout Road, to Geylang Road;
  // the corridor reverses them.
  lane: ['632503609', '23513324', '644899356', '666034824', '666034825', '776909653', '644898814', '639994433'],
  // Geylang Road runs west: on from 17 m east of Lorong 21's junction, past Lorong 18's.
  geylangRoad: ['660071186', '666816964'],
  westerhout: ['23513327', '644902167'],
};
// The north side of Sims Avenue from No. 135 to No. 205 (open question 83, 14 November 2026), taken as Lorong 21 was: its
// 29 buildings by id, west of Lorong 17 (Nos. 135-145), between Lorong 17 and Lorong 19 (Nos. 147-159), between Lorong
// 19 and Lorong 21 (Nos. 165-177) and between Lorong 21 and Lorong 21A (Nos. 183-205). The mouths of the four lanes
// north of the avenue are kept as road; the lanes themselves and the Buddhist Congress Center at Lorong 23 wait.
const simsNorth = {
  buildings: [
    '439168677', '439168816', '439168799', '439168674', '439168825', '439168849',
    '475918110', '475918111', '682928772', '682928771', '682928770', '682928769', '682928768',
    '682928722', '682937224', '454254365', '454254366',
    '454254353', '454254354', '454254355', '454254356', '454254357', '454254358', '454254359', '454254360', '454254361',
    '454254362', '454254363', '454254364',
    // No. 105, Chancerlodge Complex, set back behind Nos. 107-133 (open question 90).
    '439168666',
    // The Lorong 23 corner, east of Lorong 21A (open question 91).
    '541941379',
  ],
  // Sims Avenue on east of Lorong 21A, past the Lorong 23 corner (open question 91).
  avenueEast: ['475337630'],
  // Lorong 17, Lorong 19, Lorong 21 and Lorong 21A, each from the Sims Avenue centreline north to its first node.
  mouths: ['708456471', '666807374', '666807857', '666579841'],
};
// Geylang Road's south side from No. 352 to No. 364 (open question 86, 14 November 2026): the seven houses east of Lorong
// 18's east corner, held for Lorong 20 under question 71, taken by id with Geylang Road's two ways past them. No. 364 is
// Lorong 20's west corner; Lorong 20 itself lies outside the extract (open question 81).
const geylang352 = {
  buildings: ['764372558', '764372556', '764372557', '764372554', '764372555', '764372553', '764372552'],
  // Geylang Road runs west: from Lorong 20's junction to Lorong 18's.
  geylangRoad: ['632265797', '660071185'],
};
// Lorong 17 north of Sims Avenue (open question 87, 14 November 2026): its four set-back industrial plots and the lane's
// ways, from the mouth already taken with the avenue's north side to past the extract's north edge.
const lorong17North = {
  buildings: ['439168851', '439168795', '454254369', '454254368'],
  // The lane's ways run south, from beyond the extract's north edge to the avenue; 708456472 is the southbound twin of 708456470.
  lane: ['475948499', '632832138', '708456470', '708456472'],
};
// Lorongs 19 and 21 north of Sims Avenue, with the road joining them (open question 88, 14 November 2026): eleven
// buildings and the lanes' ways by id. The road between them is named Lorong 19 Geylang in the source.
const lorong1921North = {
  buildings: ['682937276', '541941370', '541941369', '452646019', '682937270', '682937272', '682937274', '454254367', '541941368', '454254350', '454254352'],
  // Lorong 19 north to south, the joining road west to east, and Lorong 21 south to north.
  lorong19: ['23513617', '666806810', '666806808', '1138183052', '643388132', '666807375'],
  joining: ['23514474'],
  lorong21: ['23513610', '666807856', '666807858', '632842877', '666807859'],
};
// Lorong 21A north of Sims Avenue (open question 89, 14 November 2026): its five plots and its ways beyond the mouth, which
// came in with the avenue's north side.
const lorong21aNorth = {
  buildings: ['541941378', '541941377', '454254347', '682937220', '454254349'],
  lane: ['465490349', '666579842', '666579843'],
};
// Lorongs 6, 8, 10 and 12 south of the study rectangle, with the service road between Lorongs 4 and 6 (open question 92,
// 14 November 2026): twenty plots and the lanes' ways by id. Lorongs 6 and 8 were never in the road set, so they are taken in
// whole; the service road's ways have no name in the source and are taken in as "Service road".
const southWest = {
  buildings: [
    '454274481', '454254191', '1223129486', '454254199', '454254198', '1236158086',
    '454274470', '454274479', '454274473', '454274475', '454274477', '454274466', '1223401724', '454438336', '121873782',
    '454438333', '454438325', '454438324', '454438322', '454438317',
    // The service road's south end, from the dated extension (22 November 2026).
    '454254197', '454254195', '454254192',
  ],
  lorong6: ['666008222', '666007653', '666007652', '666007655', '666007651', '23513334'],
  lorong8: ['666008581', '23513331', '666008556'],
  lorong12: ['666011233', '666010666'],
  service: ['782605023', '111737898', '927016604'],
};
// Lorong Bachok between Lorongs 19 and 21 (open question 93, 14 November 2026): the twelve outlines of its north row and
// the lane's two middle ways, joining the mouths taken with Lorongs 19 and 21. The two blocks south of it (ways 454254245
// and 454254242) stand 35-75 m back behind a car park and wait for a walk that can photograph them.
const bachok = {
  buildings: [
    '454254315', '454254316', '454254318', '454254320', '454254321', '454254322', '454254323', '454254324', '454254325', '454254326',
    '454254327', '454254328',
  ],
  lane: ['666807846', '762269508'],
};
// Lorong 7 at the extract's west edge (open question 94, 14 November 2026): the plots on both sides not yet in the map,
// the lane's three ways, and Sims Avenue's way west of the study rectangle, which the two plots north of it face.
const lorong7 = {
  buildings: ['453797931', '453797933', '1223603462', '1223603463', '439168657'],
  lane: ['666812086', '634186084', '666812085'],
  sims: ['633797716'],
};
// Lorong 20 from Geylang Road to Guillemard Road (open question 81, 22 November 2026), from the dated extension: the
// outlines on both sides that face the lane, with the Geylang Road corner east of it and the last houses before
// Guillemard Road; the lane's thirteen ways, and the pieces of Geylang Road, Guillemard Road and Westerhout Road at its
// ends. The Westerhout Road row west of the lane waits for its own pass (question 72), and the block's Lorong 22 side for
// Lorong 22.
const lorong20 = {
  west: ['121873024', '454274591', '454274594', '454274588', '764372538', '764372525', '454274547', '764372526', '764372524', '764372523', '764372522', '764372521'],
  east: ['454438313', '763764650', '454274568', '454274563', '454274565', '454274559', '454274557', '454274586', '454274554', '454274551', '454274550'],
  north: ['666036614', '666036613', '666564288', '666035384', '666564289', '666035381', '666035382', '666035383'],
  south: ['666020495', '666020494', '666020493', '666020492', '23513323'],
  ends: ['660071500', '476106531', '787017477', '666020389'],
};
// Westerhout Road from Lorong 16 to Lorong 20 (open question 72, 22 November 2026): the row on its south side between
// Lorongs 16 and 18 and the houses either side of it between Lorongs 18 and 20, with its two ways not yet in the map.
// Lorong 18's stub south of the road waits.
const westerhout = {
  buildings: ['121873029', '764372536', '764372535', '764372533', '764372534', '764372531', '764372532', '764372527', '454274544', '454438307', '764372539'],
  ways: ['644902168', '784675505', '666020390'],
  // Lorong 18's stub south of the road to Guillemard Road, and the two plots on its west side.
  stub: ['632503609', '632503610'],
  stubWest: ['454274629', '454274623'],
};
// Lorongs 14 and 16 south to Guillemard Road (open questions 52 and 62, 22 November 2026), from the dated extension:
// Lorong 14's east side from No. 43 to No. 73, Lorong 16's three plots south of the old edge, both lanes' southern ways
// and Guillemard Road's north carriageway between them.
const south1416 = {
  lorong14East: ['763764653', '763764651', '763764652', '763764656', '763764657', '763764658', '763764659', '763764660', '763764661', '763764662'],
  lorong16: ['763764655', '763764663', '454274626'],
  lorong14Ways: ['666036810', '666036811', '666036809', '666036812', '476106530', '666036808'],
  lorong16Ways: ['666011794', '666011793', '666011792'],
  guillemard: ['397624469', '474665416'],
};
// Lorong 12 south to Guillemard Road (open question 96, 22 November 2026), from the dated extension: the east side's
// plots facing the lane south of No. 21, the lane's twelve southern ways and Guillemard Road's way from Lorong 12 to
// Lorong 14. The yards behind the east side and the Guillemard Road houses west of the lane's mouth wait.
const lorong12South = {
  buildings: ['454438316', '764372594', '764372593', '764372592', '764372591', '764372589', '764372588', '764372587'],
  ways: ['632263346', '666011231', '666011232', '666011238', '666011237', '666011240', '666011239', '666011242', '666011241', '666011236', '666011235', '666011234'],
  guillemard: ['632462706'],
  // Nos. 45-51 Guillemard Road, the row at the lane's west corner, and the road's way west of the lane.
  corner: ['764372581', '764372582', '764372583', '764372584'],
  guillemardWest: ['23513315'],
};
// Lorong 23 from Geylang Road to Sims Avenue (open question 97, 22 November 2026), from the dated extension: the plots
// facing the lane on both sides, the lane's six ways and Geylang Road's ways from Lorong 20 to Lorong 23.
const lorong23 = {
  east: ['454254159', '454254157', '454254151', '454254152', '454254145', '454254146', '454254147', '454254148', '454254149', '454254150', '454254139', '454254141'],
  west: ['454254163', '454254143', '454254140'],
  geylangSouth: ['454438312', '454438311'],
  // The long shed east of the Singapore Badminton Hall, whose east end and south face are seen from the lane (question 95).
  shed: ['454254161'],
  north: ['454254343', '454254342', '454254348'],
  lane: ['666018279', '666018280', '666018281', '666018282', '666018283', '666018284', '666018285', '666018286', '666018287', '666018288', '666018289', '666808817', '666808818', '643388517', '646646035'],
  geylangRoad: ['666036825', '666036826', '660071499'],
};
// Lorong 22's west side (open question 98, 22 November 2026), from the dated extension: the plots set back along the
// lane between Guillemard Road and Geylang Road, and the lane's four ways along the extension's east edge.
const lorong22 = {
  west: ['474904365', '454438305', '454438306', '454274583', '454274580', '454274578', '454274575', '454438308', '454438309', '454438310'],
  lane: ['23513304', '476106533', '654854651', '632507412'],
};
// Guillemard Road between Lorongs 16 and 20 (open question 100, 22 November 2026), from the dated extension: Nos. 175-181
// on the north side, Nos. 84-94 on the south side, and both carriageways between the two lanes.
const guillemard = {
  north: ['454274537', '764372530', '764372529', '764372528'],
  south: ['1257881438', '1257881439', '1257881440', '1257881443', '1257881442', '1257881441'],
  eastbound: ['632463701', '474677983'],
  westbound: ['474665413', '633039477', '474665414'],
};
// Lorongs 4, 6 and 8 south to Guillemard Road (open question 101, 28 November 2026), from the dated extension: Lorong 4's
// east side (its west side lies outside both extracts), both sides of Lorongs 6 and 8 south of question 92's stretch, the
// lanes' ways, and the service road from Lorong 4 to Lorong 6. Each lane's ways are listed south to north.
const southLanes = {
  lorong4East: ['454254196', '454254194', '454254190', '454274447', '454274444', '454274442'],
  lorong6West: ['454254193', '454254189', '454254188', '454254187', '454254186', '454254185'],
  lorong6East: ['454274464', '454274450', '454274453', '454254180'],
  lorong8West: ['454274469', '541941374', '454274461', '454274459', '454274457', '454274454', '454254176', '454254177', '454254178', '454254179'],
  lorong8East: ['454438341', '454438342', '454438343', '121873724', '454438346', '454438345'],
  lorong4: ['666007012', '644415666', '666007197', '666007196', '666007431', '666007426', '666007429', '632831383'],
  lorong6: ['666005317', '666005316', '666005314', '666007654', '666008221'],
  lorong8: ['666008792', '666008790', '666008791'],
  service: ['391004830', '546908817'],
};
// Aljunied Road between Geylang Road and the Lorong 23 coffee shop (open question 102, 28 November 2026), from the dated
// extension: the shophouses on its west side behind Lorong 23's east side, the blocks on its east side, and both
// carriageways.
const aljunied = {
  west: ['454254142', '454438286', '454438285', '454438284', '454254153', '454254154', '454254155', '454254156', '454254158'],
  east: ['454274707', '454274704', '454274694'],
  northbound: ['33297701', '479300516'],
  southbound: ['74666359', '474872960'],
};
// Lorong 22's east side (open question 104, 28 November 2026), from the east extension: the plots facing the lane from
// the Geylang Road corner to the Guillemard Road corner, and the lane's southbound carriageway.
const lorong22East = {
  east: ['395804076', '395804073', '395805493', '395805492', '395805496', '395805499', '395805498', '395805495', '395805500', '820421309', '395805490', '820421310', '820421311', '820421312', '395805494', '474914006', '820421313'],
  lane: ['46340464', '633014335', '474874910', '538747196'],
};
// Lorong 25 from Geylang Road to Sims Avenue (open question 105, 28 November 2026), from its own narrow extract: the
// plots facing the lane on both sides and the Geylang Road row between Aljunied Road and the lane, with the lane's ways
// drawn northward from Geylang Road and the stretches of Geylang Road and Sims Avenue that join it to Aljunied Road.
const lorong25 = {
  west: ['454254125', '454254123', '454254129', '454254128', '454254127', '454254126', '454274700', '454274699', '454274697', '454274695'],
  east: ['454254122', '454254130', '1225192332', '1225192334', '1225192333', '1225192331', '1225192330', '1225192329', '1225192327', '1225192328', '1225192326', '1225192325', '1225192324', '454254133', '454254136', '475904848'],
  lane: ['632827532', '666038424', '666038423', '666038422', '666038421', '666038416', '666038420', '666038419', '666038415', '23513305', '666038418', '666038414', '666038417'],
  geylangRoad: ['475134296', '632266059', '475134298', '74750872'],
  sims: ['74666360', '762304517', '762304518'],
};
// Lorong 25A from Sims Avenue to Geylang Road (open question 107, 28 November 2026), from the Lorong 25 extract: the
// plots facing the lane on both sides, with the lane's ways drawn southward from Sims Avenue.
const lorong25a = {
  west: ['454254134', '454254137', '454254138', '454438289', '454254132', '454254131'],
  east: ['454274514', '454254120', '454254121', '454274536', '454438304'],
  lane: ['23513307', '666040302', '666040301', '666040300', '666040299', '666040298', '666040297', '666040296', '666040295', '666040294', '632828644', '666040293', '666040292', '666040291', '666040290'],
};
// Lorong 24 from Geylang Road to Guillemard Road, with Jalan Suka and Jalan Molek (28 November 2026), from its own narrow
// extract. The side streets' houses were already held by the east extension, which never took them in. The lane's ways
// are drawn southward from Geylang Road, with the two carriageways of Guillemard Road at its south end.
const lorong24 = {
  west: ['395805491', '394866855', '394866860', '394866865', '394866868', '394866857'],
  sukaNorth: ['820421343', '820421344', '820421345', '820421346', '820421347', '820421348', '820421349', '820421350', '820421351', '394866856'],
  sukaSouth: ['820421334', '820421335', '820421336', '820421337', '820421338', '820421339', '820421340', '820421341', '820421342', '394866874'],
  molek: ['820421327', '820421328', '820421329', '820421330', '820421331', '820421332', '820421333', '394866863'],
  east: ['395026245', '394866873', '394866866', '394858958'],
  lane: ['666561162', '666561161', '666561159', '666561160', '666561158', '23513310', '666561156', '666561157', '632829881', '632829880'],
  suka: ['23513312'], molekWay: ['23513313'],
  guillemard: ['474494406', '474494407', '474663080', '474662863'],
};
// Lorong 24A from Geylang Road to Guillemard Road (28 November 2026), from the Lorong 24 extract: its two long terraces,
// the Geylang Road row back to Lorong 24 and the Guillemard Road corners, with the lane's ways drawn northward from
// Guillemard Road and the pieces of Guillemard Road east of Lorong 24.
const lorong24a = {
  west: ['394850582', '394850571', '394850573', '394850575', '394850576', '394850583', '394850585', '394850586', '394850572', '394850581', '394850579', '394850577', '394850584', '394850580', '394850574', '820421352', '394850578',
    '394865120', '394865117', '394865122', '394865108', '394865109', '394865111', '394865119', '394865110', '394865116', '394865114', '394865118', '394865113', '394865115', '394865121', '394865112'],
  east: ['394832293', '394832281', '394832296', '394832285', '394832290', '394832301', '394832283', '394832295', '394832298', '394832284', '394832288', '394832300', '394832282', '394832294', '394832297', '394832286', '394832291',
    '394862771', '394862774', '394862776', '394862778', '394862780', '394862782', '394862784', '394862786', '394862788', '394862790', '394862792', '394866036', '394866035'],
  geylangRoad: ['395026239', '395026246', '395026248', '395026254', '395026257', '395026241', '395026258', '395026261', '395026240'],
  guillemard: ['394855074', '394855076', '394855072', '394852572', '394852571', '394852569', '394852574'],
  lane: ['538747197', '23513314', '649059110', '632084625', '666559823', '666559830', '666559827'],
  guillemardWays: ['632829883', '476106535', '474494408', '639996743'],
  // Geylang Road's westbound ways from Lorong 26 back to Lorong 25A, from the Geylang Road extract.
  geylangWays: ['666582864', '666582863', '660072247'],
};
// Lorong 26 from Guillemard Road to Geylang Road (30 November 2026): its west side and Geylang Road's south side from
// Lorong 24A, held by the Lorong 24 extract, and its east side from its own narrow extract. The lane's ways are drawn
// northward from Guillemard Road, with Guillemard Road's two carriageways on east of it.
const lorong26 = {
  west: ['395026247', '394867803', '394832287', '394867805', '394867807', '393447555', '390832524', '390829569', '390829568', '390829567'],
  east: ['394942324', '391004833', '394832292', '394832289', '390554814', '390823949', '390823952', '390823951'],
  geylangRoad: ['395026267', '395026243', '395026266', '395026263', '395026259', '395026256', '395026244', '395026253', '395026255', '395026265', '395026252', '395026250', '395026262', '395026260'],
  lane: ['666568176', '23513320', '666568184', '666568183', '666568182', '666568181', '666568180', '666568179', '666568185', '745651682', '666568177'],
  guillemardWays: ['474494623', '539776581'],
};
// Lorong 28 from Geylang Road to Guillemard Road (30 November 2026): its west side from the Lorong 26 extract and its
// east side from its own narrow extract. The lane is one-way southward, so its ways are drawn from Geylang Road, with
// Geylang Road on from Lorong 26 past Lorong 28 and Guillemard Road's two carriageways at its south end.
const lorong28 = {
  west: ['394943218', '763161974', '394943219', '394943220', '394943221', '1157959770', '394943222', '394943223', '394943224', '394943225', '394942327', '394942326', '394942323', '394942329', '1224772279', '985371996', '1224749022', '1224749021'],
  east: ['394942320', '394942321', '394942325', '394946102', '394946103', '394946106', '394946099', '394946108', '1224772284', '394938192'],
  lane: ['636811493', '666594703', '666594699', '745651683', '666594702', '666594700', '666594701', '666593953', '666594194', '666593950', '666593951', '639990456', '666593952', '23513318'],
  geylangWays: ['666581371', '660072243', '633326086'],
  guillemardWays: ['474495069', '474677980', '474662867', '474662865'],
};
// Lorong 30 from Guillemard Road to Geylang Road (30 November 2026), from the Lorong 28 extract, which holds the whole
// lane. Its ways are drawn northward from Guillemard Road.
const lorong30 = {
  west: ['394946104', '394946100', '394946105', '394946101', '394942330', '394942328'],
  east: ['679016717', '395019666', '395019658', '395019651', '395019665', '395019670', '395019653', '395019660', '395019655', '763161973', '395019668', '395019669', '395019649', '395021661'],
  lane: ['23513319', '745405198', '666592622', '666592621', '666592620', '632264762', '666592623'],
  // Geylang Road from Lorong 32 to Lorong 30, and Guillemard Road on from Lorong 28 to Lorong 30.
  ways: ['660072237', '474677979', '639990455'],
};
// Geylang Road's north side from Lorong 25A to Lorong 32 (2 December 2026), from its own narrow extract, with the south
// side between Lorong 30 and Lorong 32, and Geylang Road's ways east of Lorong 32.
const geylangNorth = {
  north: ['454438303', '454274720', '454274718', '454274717', '454274715', '454274713', '454274712', '454274710', '454274730', '454274728', '454274733', '454438277'],
  south: ['395021697', '395021698', '395021680', '395021660', '395021744', '395021687'],
  ways: ['632262732', '632262730'],
};
// Lorongs 27 and 27A from Geylang Road to Sims Avenue (2 December 2026), from the Geylang Road north extract and a
// narrow one of the lanes' north ends. Lorong 27's ways are drawn northward from Geylang Road; Lorong 27A's run
// southward from its north end, short of Sims Avenue, to Geylang Road. A link joins the lanes near Geylang Road.
const lorong27 = {
  west: ['454274532', '454274531', '454274534', '454274529', '454274517', '454274520', '454274524', '454274522', '454274528', '454274526'],
  east: ['454438291', '454438290', '1223288139', '454254118', '475904849'],
  west27a: ['454438292', '1223288137', '454254117', '454254116', '454254115', '1223288141', '1223288142', '1223288143', '1223288144', '1223288145'],
  east27a: ['454274727', '742102342', '454254108', '454254109', '454254102', '454254103', '454254112'],
  lane: ['23513308', '666826356', '666826360', '666826365', '666826009', '666826004', '666826005', '666826006', '666826007', '632085893', '666826008'],
  lane27a: ['23513316', '666574542', '666574540', '666574541', '666574539', '666574538', '666574537', '666574536', '666574532', '632055623', '666574533', '666574535', '666574534'],
  link: ['465490351'],
  sims: ['666805283', '475339253', '475339254', '666804273'],
};
// Lorongs 29 and 31 from Geylang Road to Sims Avenue (2 December 2026), from the Geylang Road north extract and a
// narrow one of the lanes' north ends. Lorong 29 is one-way northward and its ways are drawn from Geylang Road;
// Lorong 31 is one-way southward and its ways are drawn from Sims Avenue. Sims Avenue runs on east past Lorong 31.
// The Geylang Road row at Lorong 31's east corner (way 454438276) is left for a Geylang Road walk east of the lane.
const lorong29 = {
  west: ['454274725', '454274723', '454274722', '454254107', '454254106', '454254105', '454254104', '454254110', '454254111', '454254101', '454254100', '454254099', '454274737'],
  middle: ['1223449170', '454274735', '1223449169', '454274757', '454274756', '454274754', '393126266', '454274752', '454274749', '454274747'],
  east31: ['454438273', '454438274', '1565036955', '454442985', '454442986'],
  lane: ['877454996', '23513309', '745001210'],
  lane31: ['23516068', '666019720', '666019719', '666019718', '632859608', '666834781', '666834780', '632865271', '666834779', '666834778', '632859609', '666834777'],
  sims: ['762303214', '762303213', '666019157', '747788802', '666019721', '747788801'],
};
// Geylang Road from Lorongs 31 and 32 east to Lorongs 35 and 36 (2 December 2026), both sides, from its own narrow
// extract, with Geylang Road's ways drawn westward and the mouths of Lorongs 32 to 36 as road surface.
const geylang3236 = {
  north: ['454438276', '454442997', '454442996'],
  south: ['395021655', '395021676', '395021712', '395021715', '395021682', '395021690', '395021726', '395021694', '395021704', '395021709', '395021740', '395021723', '395021672', '395021657',
    '395021652', '395021658', '395021720', '395021728', '395021667', '395021686', '395021693', '395021663', '395021699', '395021703'],
  ways: ['666579800', '747799100', '632259562', '632864418', '747799099'],
  mouths: ['632262729', '666570145', '632089462', '637482267', '632259560', '666832449'],
};
// Lorongs 33 and 35 from Geylang Road to Sims Avenue (2 December 2026), from the Geylang Road extract east of Lorong 31
// and a narrow one of the lanes' north ends. Lorong 33 is one-way northward and its ways are drawn from Geylang Road;
// Lorong 35 is one-way southward and its ways are drawn from Sims Avenue. Sims Avenue runs on east past Lorong 35.
const lorong33 = {
  west: ['454438275', '683933954', '683933953', '683933952', '683933950', '454442993', '454442992', '454442991', '454442990', '454442987', '683933964'],
  east: ['454442994', '454442995', '683933956', '683933957', '683933959', '683933961', '683933962'],
  west35: ['538179734', '454444672', '454444671', '454444670', '454444669'],
  east35: ['454444254', '454444253', '1162971302', '454444252', '1162971304', '1162971303'],
  lane: ['666844411', '666844410', '666844409', '666844408', '666844407', '666844406', '666844405', '666844404', '46341962', '666844403', '666844402', '666844401'],
  lane35: ['666832446', '666832445', '666832444', '666832443', '666832442', '46341963', '666832676', '666832677', '666832448', '666832447', '633043645'],
  sims: ['747788800', '632599086', '660070240', '660070236', '633596400', '666803844', '660065886'],
};
// Sims Avenue's south side from No. 472 to No. 512, between Lorong 31's east side and Lorong 35 (2 December 2026), from
// the Lorong 35 extract.
const sims472 = {
  west: ['683933990', '683933991', '683933993', '683933994', '683933996', '683933997', '454442984', '454442983'],
  east: ['683933985', '454444239', '683933984', '683933982', '683933980', '683933979', '683933977', '683933976', '683933973', '683933972', '683933970', '683933969', '683933967', '683933987'],
};
// Lorong 32 from Geylang Road to Guillemard Road (2 December 2026), both sides, from the Geylang Road extract east of
// Lorong 31 and a narrow one reaching Guillemard Road. The lane is one-way southward and its ways are drawn from Geylang
// Road; Guillemard Road's eastbound carriageway runs on from Lorong 30 past Lorong 32 towards Lorong 34.
const lorong32 = {
  west: ['395019732', '395019733', '395019734', '395019738', '395019731', '395019737', '395019736', '395019735', '395019656', '395019661', '395019662', '395019664', '395019663', '394938196'],
  east: ['395023359', '395023361', '395024218', '395024217', '395024216', '395023360', '395023363', '395023362', '395023358'],
  lane: ['666569247', '666569249', '666569248', '23516067', '666569250', '666569251', '666569252', '666569253', '666569254'],
  guillemard: ['474662861', '474662862', '476109714', '474662858', '474662859'],
};
// Lorong 34 from Guillemard Road to Geylang Road (2 December 2026), from the Lorong 32 extract and the Geylang Road extract
// east of Lorong 31. The lane is one-way northward and its ways are drawn from Guillemard Road.
const lorong34 = {
  west: ['395023055', '395023048', '395023066', '395023052', '395023069', '395023043', '395023041', '395023062', '395023064', '395023056', '395025598', '395025597'],
  east: ['395023063', '395023060', '395023054', '395023050', '395023039', '395023058', '395023036', '395023061', '395023051', '395023033', '395023059',
    '395025767', '395025734', '395025746', '395025736', '395025756', '395025740', '395025753', '395025751', '395025759'],
  lane: ['23516069', '632882766', '666570139', '666570141', '728837247', '666570143', '632089463', '666570142', '666570140', '666570144'],
};
// Guillemard Road's north side from Lorong 32 to Lorong 34 (2 December 2026), from the Lorong 32 extract: terrace houses
// west of a service lane and two-storey shophouses east of it.
const guillemard3234 = {
  row: ['395019673', '395019657', '395019672', '395019652', '395019659', '395019654', '395025748', '395025760', '395025764', '395025752', '395025754', '395025769', '395025755', '395025757', '395025761'],
};
// Lorong 36 from Geylang Road to Guillemard Road (2 December 2026), both sides, with Guillemard Road's north side from
// Lorong 34 to Lorong 36, from its own narrow extract. The lane is one-way southward and its ways are drawn from
// Geylang Road; Guillemard Road's eastbound carriageway runs on from Lorong 34 past Lorong 36.
const lorong36 = {
  west: ['395023057', '395023068', '395023047', '395023042', '395023040', '395023053', '395023038', '395023035', '395025738', '395025758', '395025750', '395025741', '395025743', '395025765', '395025744', '395025745', '395025735', '395025737', '395025747', '395025768'],
  guillemard: ['395025762', '395025742', '395025763', '395025766', '395025739', '395025749'],
  east: ['393002855', '395023045', '395023067', '395023046', '395023049', '395023034', '395023037', '395023065'],
  lane: ['666591222', '666591220', '666591224', '666591221', '666591223', '46340466', '666589607', '738091098', '728837248'],
  roads: ['476109713', '632882765', '314355757', '747788806'],
};
// Geylang Road from Lorongs 35 and 36 east to Lorongs 37 and 42 (2 December 2026), both sides, from its own narrow
// extract, with Geylang Road's ways drawn westward and the mouths of Lorongs 37, 38, 40 and 42 as road surface.
const geylang3642 = {
  south: ['455161375', '475170239', '395021733', '395021669', '395021735', '395021742', '395021654', '395021688', '395021724', '395021692', '395021729', '395021736', '395021702', '395021708', '395021745', '395021713', '395021716'],
  north: ['454444258', '454444259', '454444260', '454444261'],
  ways: ['666578410', '660072233', '633049700', '666579079', '747799101', '666579802'],
  mouths: ['643377942', '666593474', '633049697', '46342760'],
};
// Lorongs 38 and 40 south of Geylang Road (2 December 2026), from the Geylang Road extract east of Lorong 35 and a narrow
// one of their south parts. Lorong 40 is drawn northward from its south end, its branch westward to Lorong 38, and
// Lorong 38 southward from Geylang Road; a short lane runs east from Lorong 40 behind the Geylang Road row.
const lorong3840 = {
  lorong38: ['395023044'],
  branch: ['395021673', '395021738', '395021675', '395021679', '395021650', '395021656', '395021722', '395021678', '395021649'],
  east40: ['395022877', '395022865', '395022876', '395022873', '395022880', '395022878', '395022870', '395022874', '395022872', '395022879', '395022871', '395022869',
    '395022875', '395022867', '395022866', '395022864', '395022868'],
  south40: ['1349744236', '1158605235', '1158605234', '1158605233', '1158605240'],
  lane40: ['122212210', '644674274', '644674275', '644674276', '172065692', '172065693', '666593466', '647087398', '666593468', '666593471'],
  branchWays: ['666590284', '46341959'],
  lane38: ['728837249', '644678235', '666591402', '46341958'],
  backLane: ['933828880'],
};
// Geylang Road from Lorong 42 to No. 714 on the south side, and from the red-fronted building to Lorong 41 on the north
// side (2 December 2026), from its own narrow extract, with Geylang Road's ways drawn westward and the mouths of Lorongs
// 39 and 41 as road surface.
const geylang4244 = {
  south: ['395021707', '395021665', '395021732', '395021737', '395021705', '395021741', '395021746', '395021670', '395021674', '395021710', '395021677', '395021681',
    '395021653', '395021684', '395021691', '395021662', '395021668', '395021701', '395021714', '395021717', '395021685', '395021721'],
  north: ['454444262', '454444289', '454444288'],
  ways: ['747796377', '666578413', '666578411', '747796376'],
  mouths: ['666572659', '666571283'],
};
// Geylang Road from No. 716 to No. 736 on the south side and east of Lorong 41 on the north side (2 December 2026), from
// the Geylang Road extract east of Lorong 42, with Geylang Road's ways drawn westward.
const geylang716 = {
  south: ['395021651', '395021743', '395021706', '395021739', '395021734', '395021666', '395021727', '395021719', '395021700', '395021696', '395021648'],
  north: ['454444285', '454444287', '454444284', '454444286'],
  ways: ['74914974', '16690125'],
};
const wayCoordinates = new Map();
const roads=[], buildings=[], paths=[], contextRoads=[];
for (const { text, extension } of [...retainedWays, ...extensionWays]) {
  const id=attrs(text.slice(0,text.indexOf('>'))).id;
  const tags=Object.fromEntries([...text.matchAll(/<tag k="([^"]+)" v="([^"]*)"/g)].map(m=>[m[1],m[2].replaceAll('&amp;','&')]));
  const coordinates=[...text.matchAll(/<nd ref="(\d+)"/g)].map(m=>nodes.get(m[1]));
  if (coordinates.some(c=>!c)) continue;
  wayCoordinates.set(id, coordinates);
  const extra = [...lorong17.buildings, ...lorong17.lane, ...lorong17.links, ...Object.values(lorong19).flat(), ...Object.values(lorong21).flat(), ...Object.values(lorong14).flat(), ...Object.values(lorong16).flat(), ...Object.values(lorong18).flat(), ...Object.values(simsNorth).flat(), ...Object.values(geylang352).flat(), ...Object.values(lorong17North).flat(), ...Object.values(lorong1921North).flat(), ...Object.values(lorong21aNorth).flat(), ...Object.values(southWest).flat(), ...Object.values(bachok).flat(), ...Object.values(lorong7).flat(), ...Object.values(lorong20).flat(), ...Object.values(westerhout).flat(), ...Object.values(south1416).flat(), ...Object.values(lorong12South).flat(), ...Object.values(lorong23).flat(), ...Object.values(lorong22).flat(), ...Object.values(guillemard).flat(), ...Object.values(southLanes).flat(), ...Object.values(aljunied).flat(), ...Object.values(lorong22East).flat(), ...Object.values(lorong25).flat(), ...Object.values(lorong25a).flat(), ...Object.values(lorong24).flat(), ...Object.values(lorong24a).flat(), ...Object.values(lorong26).flat(), ...Object.values(lorong28).flat(), ...Object.values(lorong30).flat(), ...Object.values(geylangNorth).flat(), ...Object.values(lorong27).flat(), ...Object.values(lorong29).flat(), ...Object.values(geylang3236).flat(), ...Object.values(lorong33).flat(), ...Object.values(sims472).flat(), ...Object.values(lorong32).flat(), ...Object.values(lorong34).flat(), ...Object.values(guillemard3234).flat(), ...Object.values(lorong36).flat(), ...Object.values(geylang3642).flat(), ...Object.values(lorong3840).flat(), ...Object.values(geylang4244).flat(), ...Object.values(geylang716).flat()].includes(id);
  if (!coordinates.some(inside) && !extra) continue;
  if (extension && !extra) continue;
  if(tags.highway && (names.includes(tags.name) || [...lorong17.lane, ...lorong19.lane, ...lorong19.bachok, ...lorong21.lane, ...lorong21.bachok, ...lorong14.lane, ...lorong14.talma, ...lorong16.lane, ...lorong18.lane, ...lorong18.westerhout, ...simsNorth.mouths, ...simsNorth.avenueEast, ...geylang352.geylangRoad, ...lorong17North.lane, ...lorong1921North.lorong19, ...lorong1921North.joining, ...lorong1921North.lorong21, ...lorong21aNorth.lane, ...southWest.lorong6, ...southWest.lorong8, ...southWest.lorong12, ...southWest.service, ...bachok.lane, ...lorong7.lane, ...lorong7.sims, ...lorong20.north, ...lorong20.south, ...lorong20.ends, ...westerhout.ways, ...westerhout.stub, ...south1416.lorong14Ways, ...south1416.lorong16Ways, ...south1416.guillemard, ...lorong12South.ways, ...lorong12South.guillemard, ...lorong12South.guillemardWest, ...lorong23.lane, ...lorong23.geylangRoad, ...lorong22.lane, ...guillemard.eastbound, ...guillemard.westbound, ...southLanes.lorong4, ...southLanes.lorong6, ...southLanes.lorong8, ...southLanes.service, ...aljunied.northbound, ...aljunied.southbound, ...lorong22East.lane, ...lorong25.lane, ...lorong25.geylangRoad, ...lorong25.sims, ...lorong25a.lane, ...lorong24.lane, ...lorong24.suka, ...lorong24.molekWay, ...lorong24.guillemard, ...lorong24a.lane, ...lorong24a.guillemardWays, ...lorong24a.geylangWays, ...lorong26.lane, ...lorong26.guillemardWays, ...lorong28.lane, ...lorong28.geylangWays, ...lorong28.guillemardWays, ...lorong30.lane, ...lorong30.ways, ...geylangNorth.ways, ...lorong27.lane, ...lorong27.lane27a, ...lorong27.link, ...lorong27.sims, ...lorong29.lane, ...lorong29.lane31, ...lorong29.sims, ...geylang3236.ways, ...geylang3236.mouths, ...lorong33.lane, ...lorong33.lane35, ...lorong33.sims, ...lorong32.lane, ...lorong32.guillemard, ...lorong34.lane, ...lorong36.lane, ...lorong36.roads, ...geylang3642.ways, ...geylang3642.mouths, ...lorong3840.lane40, ...lorong3840.branchWays, ...lorong3840.lane38, ...lorong3840.backLane, ...geylang4244.ways, ...geylang4244.mouths, ...geylang716.ways].includes(id))) roads.push({id,name:tags.name??'Service road',oneway:tags.oneway??'unknown',lanes:Number(tags.lanes)||1,coordinates});
  // Q10: retain the alley AND its pedestrian continuation. These do not take
  // part in automatic street-front selection or inherit vehicle lane widths.
  if (['695010162', '1223458240'].includes(id)) paths.push({id,highway:tags.highway,service:tags.service??null,coordinates});
  if (id==='633797717') contextRoads.push({id,name:tags.name,oneway:tags.oneway??'unknown',lanes:Number(tags.lanes)||1,coordinates});
  if(tags.building && coordinates.length>3) buildings.push({id,levels:Number(tags['building:levels'])||null,street:tags['addr:street']??null,number:tags['addr:housenumber']??null,coordinates});
}
// Walkable corridors beyond the rectangle: within `halfWidth` metres of each path. The lane runs from the Geylang Road
// centreline to the Sims Avenue centreline; the two links reach back from its junctions into the rectangle.
const chain = ids => ids.flatMap((id, i) => wayCoordinates.get(id).slice(i ? 1 : 0));
// The point `metres` along a way, interpolated in degrees scaled to local metres.
const along = (coordinates, metres) => {
  const k = Math.cos(coordinates[0][1] * Math.PI / 180);
  for (let i = 1, left = metres; i < coordinates.length; i++) {
    const [a, b] = [coordinates[i - 1], coordinates[i]], length = Math.hypot((b[0] - a[0]) * k, b[1] - a[1]) * 111320;
    if (left <= length) return [a[0] + (b[0] - a[0]) * left / length, a[1] + (b[1] - a[1]) * left / length];
    left -= length;
  }
  return coordinates.at(-1);
};
// The line through two points moved `metres` to its left (looking from the first to the second), in degrees scaled to
// local metres.
const shifted = (a, b, metres) => {
  const k = Math.cos(a[1] * Math.PI / 180), dx = (b[0] - a[0]) * k, dz = b[1] - a[1], length = Math.hypot(dx, dz);
  const o = [-dz / length * metres / k, dx / length * metres].map(v => v / 111320);
  return [a, b].map(p => [p[0] + o[0], p[1] + o[1]]);
};
// The point `metres` before a way's first point, on the line of its first segment: a lane run on past the extract's edge.
const before = (coordinates, metres) => {
  const [a, b] = coordinates, k = Math.cos(a[1] * Math.PI / 180), length = Math.hypot((a[0] - b[0]) * k, a[1] - b[1]) * 111320;
  return [a[0] + (a[0] - b[0]) * metres / length, a[1] + (a[1] - b[1]) * metres / length];
};
const corridors = [
  { name: 'Lorong 17 Geylang', halfWidth: 13, path: chain(lorong17.lane) },
  { name: 'Geylang Road to Lorong 17', halfWidth: 13, path: [...chain(['632255677']).reverse(), wayCoordinates.get('660070909')[0]] },
  { name: 'Sims Avenue at Lorong 17', halfWidth: 12, path: chain(['727628958', '75512569']) },
  // Lorong 19, and the Geylang Road and Sims Avenue links from Lorong 17's junctions, each carried about 16-21 m past
  // Lorong 19's junction to take in the east corners' faces.
  { name: 'Lorong 19 Geylang', halfWidth: 13, path: chain(lorong19.lane).reverse() },
  { name: 'Geylang Road, Lorong 17 to Lorong 19', halfWidth: 13, path: [wayCoordinates.get('660070911')[0], ...chain(['475136317', '666814409', '660070909'])] },
  { name: 'Sims Avenue, Lorong 17 to Lorong 19', halfWidth: 12, path: [...chain(['75512569', '659861350', '659861351']), along(wayCoordinates.get('632842878'), 16)] },
  // Lorong 21, and the Geylang Road and Sims Avenue links from Lorong 19's junctions, carried about 17-18 m past
  // Lorong 21's junction to take in the east corners.
  { name: 'Lorong 21 Geylang', halfWidth: 13, path: chain(lorong21.lane) },
  { name: 'Geylang Road, Lorong 19 to Lorong 21', halfWidth: 13, path: chain(lorong21.geylangRoad) },
  { name: 'Sims Avenue, Lorong 19 to Lorong 21', halfWidth: 12, path: [...chain(['632842878', '632842876']), along(wayCoordinates.get('632842880'), 18)] },
  // Lorong 14, from the Geylang Road centreline (its mouth is inside the Geylang Road corridors) to the extract's edge.
  // Nos. 302-308 Geylang Road stand about 7 m back from No. 300, beyond the Geylang Road corridor, so their forecourt
  // is a corridor of its own, 3 m in front of their faces.
  { name: 'Lorong 14 Geylang', halfWidth: 13, path: chain(lorong14.lane) },
  { name: 'Geylang Road, the forecourt of Nos. 302-308', halfWidth: 6, path: shifted(wayCoordinates.get('764372575')[0], wayCoordinates.get('764372573')[1], 3) },
  // Lorong 16, from the Geylang Road centreline to the end of its last way in the extract.
  { name: 'Lorong 16 Geylang', halfWidth: 13, path: chain(lorong16.lane).reverse() },
  // Lorong 18 from the Geylang Road centreline to the Westerhout Road centreline, and Geylang Road on from the Lorong 21
  // link, carried about 18 m past Lorong 18's junction to take in the east corner.
  { name: 'Lorong 18 Geylang', halfWidth: 13, path: chain(lorong18.lane.slice(1)).reverse() },
  { name: 'Geylang Road, Lorong 21 to Lorong 18', halfWidth: 13, path: [along([...wayCoordinates.get('660071186')].reverse(), 18), ...chain(['666816964'])] },
  // The north side of Sims Avenue: west from Lorong 17's junction past No. 135, and east from the Lorong 21 link to Lorong
  // 21A's junction, about 80 m along the way past Lorong 21.
  { name: 'Sims Avenue, No. 135 to Lorong 17', halfWidth: 12, path: chain(['649794626', '666804804', '475336751', '727628958']) },
  // Geylang Road on from the Lorong 18 link, east past No. 364 to about 4 m short of the extract's last Geylang Road node.
  { name: 'Geylang Road, Lorong 18 to No. 364', halfWidth: 13, path: [along(wayCoordinates.get('632265797'), 4), ...wayCoordinates.get('632265797').slice(1), ...wayCoordinates.get('660071185').slice(1), along([...wayCoordinates.get('660071186')].reverse(), 18)] },
  // Lorong 17 north of Sims Avenue, from the extract's north edge to the avenue's centreline.
  { name: 'Lorong 17 Geylang, north of Sims Avenue', halfWidth: 13, path: [along(wayCoordinates.get('475948499'), 14), ...chain(['475948499', '632832138', '708456470', '708456471']).slice(1)] },
  // Lorong 19 north of Sims Avenue from the extract's north edge to the avenue, the road east to Lorong 21, and Lorong 21
  // from the avenue to about 12 m past the extract's north edge, to take in the front of dMC (No. 51), which straddles it.
  { name: 'Lorong 19 Geylang, north of Sims Avenue', halfWidth: 13, path: chain([...lorong1921North.lorong19, '666807374']) },
  { name: 'Lorong 19 Geylang, the road to Lorong 21', halfWidth: 12, path: chain(lorong1921North.joining) },
  { name: 'Lorong 21 Geylang, north of Sims Avenue', halfWidth: 13, path: [...chain(['666807857', ...lorong1921North.lorong21.slice(0, -1)]), along(wayCoordinates.get('666807859'), 30)] },
  // Lorong 21A from Sims Avenue's centreline to about 12 m past the extract's north edge, to take in its plots' fronts.
  { name: 'Lorong 21A Geylang, north of Sims Avenue', halfWidth: 13, path: [...chain(['666579841', '465490349', '666579842']), along(wayCoordinates.get('666579843'), 38)] },
  // Carried on past Lorong 21A to the Lorong 23 corner, about 25 m along the next way (open question 91).
  // Lorongs 6, 8, 10 and 12 from the extract's south edge north into the study rectangle, and the service road from the
  // extract's edge to Lorong 6 (open question 92).
  // Lorongs 6 and 12 start about 15 and 12 m south of the extract's edge, to take in the fronts of the plots straddling it.
  { name: 'Lorong 6 Geylang, south', halfWidth: 12, path: [along([...wayCoordinates.get('666008221')].reverse(), 15), ...chain(['666008222', '666007653', '666007652', '666007655'])] },
  { name: 'Lorong 8 Geylang, south', halfWidth: 12, path: [along(wayCoordinates.get('666008581'), 10), wayCoordinates.get('666008581').at(-1)] },
  { name: 'Lorong 10 Geylang, south', halfWidth: 12, path: chain(['632263018']) },
  { name: 'Lorong 12 Geylang, south', halfWidth: 12, path: [along(wayCoordinates.get('666011234'), 12), ...chain(['666011233', '666010666', '666010667'])] },
  // It ran from 22 m along its first way, at the old extract edge; since 22 November 2026 it runs to the road's south end.
  // The lane carries on past the source's last node between the blocks at its south end, as photographed, so the corridor runs 12 m further.
  { name: 'Service road between Lorongs 4 and 6', halfWidth: 9, path: [before(wayCoordinates.get('782605023'), 12), ...wayCoordinates.get('782605023'), ...[...wayCoordinates.get('111737898')].reverse().slice(1)] },
  // Lorong Bachok from Lorong 19's junction to Lorong 21's (open question 93).
  { name: 'Lorong Bachok', halfWidth: 10, path: chain(['23513607', '666807846', '762269508', '666807847']) },
  // Lorong 7 runs on north past the extract's edge to Sims Avenue, as its ways point, to reach Winsome Apartments' front.
  { name: 'Lorong 7 Geylang', halfWidth: 10, path: [before(wayCoordinates.get('666812086'), 36), ...chain(lorong7.lane)] },
  { name: 'Sims Avenue, west of the study rectangle', halfWidth: 12, path: chain(lorong7.sims) },
  // The lane's south ways are drawn northward, so they are chained and turned to run on from its north ways.
  { name: 'Lorong 20 Geylang', halfWidth: 10, path: [...chain(lorong20.north), ...chain(lorong20.south).reverse().slice(1)] },
  { name: 'Geylang Road, No. 364 to Lorong 20', halfWidth: 13, path: chain(['660071500']) },
  { name: 'Guillemard Road at Lorong 20', halfWidth: 12, path: chain(['476106531', '787017477']) },
  { name: 'Westerhout Road, Lorong 16 to Lorong 20', halfWidth: 9, path: chain(['644902168', '784675505', '23513327', '644902167', '666020390', '666020389']) },
  { name: 'Lorong 18 Geylang, south of Westerhout Road', halfWidth: 9, path: chain(['632503609', '632503610']) },
  { name: 'Lorong 14 Geylang, south to Guillemard Road', halfWidth: 11, path: chain(['762862447', ...south1416.lorong14Ways]) },
  { name: 'Lorong 16 Geylang, south to Guillemard Road', halfWidth: 11, path: chain([...south1416.lorong16Ways, '632249196']) },
  { name: 'Guillemard Road, Lorong 14 to Lorong 16', halfWidth: 12, path: chain(south1416.guillemard) },
  { name: 'Lorong 12 Geylang, south to Guillemard Road', halfWidth: 11, path: chain(lorong12South.ways) },
  { name: 'Guillemard Road, Lorong 12 to Lorong 14', halfWidth: 12, path: chain(lorong12South.guillemard) },
  { name: 'Guillemard Road, west of Lorong 12', halfWidth: 12, path: chain(lorong12South.guillemardWest) },
  // The lane's ways are drawn northward from Geylang Road; it runs on past Sims Avenue's end to the Thai-Pore Centre.
  { name: 'Lorong 23 Geylang', halfWidth: 10, path: chain(lorong23.lane) },
  // Lorong 22's ways are drawn northward from Guillemard Road.
  { name: 'Lorong 22 Geylang', halfWidth: 10, path: chain(lorong22.lane) },
  { name: 'Guillemard Road, Lorong 16 to Lorong 20', halfWidth: 12, path: chain(guillemard.eastbound) },
  { name: 'Guillemard Road, south side, Lorong 20 to Lorong 16', halfWidth: 10, path: chain(guillemard.westbound) },
  { name: 'Lorong 4 Geylang', halfWidth: 10, path: chain(southLanes.lorong4) },
  { name: 'Lorong 6 Geylang, to Guillemard Road', halfWidth: 10, path: chain(southLanes.lorong6) },
  { name: 'Lorong 8 Geylang, to Guillemard Road', halfWidth: 13, path: chain(southLanes.lorong8) },
  { name: 'Service road between Lorongs 4 and 6, south', halfWidth: 8, path: chain(southLanes.service) },
  { name: 'Aljunied Road, west side', halfWidth: 12, path: chain(aljunied.northbound) },
  { name: 'Aljunied Road, east side', halfWidth: 12, path: chain(aljunied.southbound) },
  { name: 'Lorong 22 Geylang, east carriageway', halfWidth: 11, path: chain(lorong22East.lane) },
  // Lorong 25's ways are drawn northward from Geylang Road; Geylang Road's are drawn westward to Aljunied Road.
  { name: 'Lorong 25 Geylang', halfWidth: 10, path: chain(lorong25.lane) },
  { name: 'Geylang Road, Lorong 25A to Aljunied Road', halfWidth: 13, path: chain(lorong25.geylangRoad) },
  { name: 'Sims Avenue, Aljunied Road to Lorong 25A', halfWidth: 12, path: chain(lorong25.sims) },
  // Lorong 25A's ways are drawn southward from Sims Avenue.
  { name: 'Lorong 25A Geylang', halfWidth: 10, path: chain(lorong25a.lane) },
  // Lorong 24's ways are drawn southward from Geylang Road; Jalan Suka and Jalan Molek westward from the lane.
  { name: 'Lorong 24 Geylang', halfWidth: 10, path: chain(lorong24.lane) },
  { name: 'Jalan Suka', halfWidth: 8, path: chain(lorong24.suka) },
  { name: 'Jalan Molek', halfWidth: 8, path: chain(lorong24.molekWay) },
  // Lorong 24A's ways are drawn northward from Guillemard Road; Geylang Road runs on from Lorong 25A past both lanes.
  { name: 'Lorong 24A Geylang', halfWidth: 9, path: chain(lorong24a.lane) },
  { name: 'Geylang Road, Lorong 26 to Lorong 25A', halfWidth: 13, path: chain(lorong24a.geylangWays) },
  // Guillemard Road's eastbound carriageway from Lorong 22 to Lorong 26; the westbound one runs within its reach.
  { name: 'Guillemard Road, Lorong 22 to Lorong 28', halfWidth: 12, path: chain(['474494406', '474494407', '632829883', '476106535', '474494408', '474494623']) },
  // Lorong 26's ways are drawn northward from Guillemard Road to Geylang Road.
  { name: 'Lorong 26 Geylang', halfWidth: 9, path: chain(lorong26.lane) },
  // Lorong 28 is one-way southward; Geylang Road's ways run westward from Lorong 30 to Lorong 26's mouth.
  { name: 'Lorong 28 Geylang', halfWidth: 9, path: chain(lorong28.lane) },
  { name: 'Geylang Road, Lorong 30 to Lorong 26', halfWidth: 13, path: chain(lorong28.geylangWays) },
  { name: 'Guillemard Road, Lorong 28 to Lorong 30', halfWidth: 12, path: chain(['474495069', '474677980', '639990455', '474677979']) },
  // Lorong 30's ways are drawn northward from Guillemard Road; Geylang Road runs on westward from Lorong 32.
  { name: 'Lorong 30 Geylang', halfWidth: 9, path: chain(lorong30.lane) },
  { name: 'Geylang Road, Lorong 32 to Lorong 30', halfWidth: 13, path: chain(['660072237']) },
  // Geylang Road's north pavement from Lorong 25A to Lorong 32, where the fronts stand back 12-18 m from the centreline.
  { name: 'Geylang Road, north side, Lorong 25A to Lorong 32', halfWidth: 8, path: (c => c.slice(1).flatMap((b, i) => shifted(c[i], b, 9)))([...chain(['660072237', '666581371', '660072243', '633326086', '666582864', '666582863', '660072247'])].reverse()) },
  // Lorong 27 runs northward to Sims Avenue; Lorong 27A southward from its north end to Geylang Road.
  { name: 'Lorong 27 Geylang', halfWidth: 9, path: chain(lorong27.lane) },
  { name: 'Lorong 27A Geylang', halfWidth: 9, path: chain(lorong27.lane27a) },
  { name: 'Lorong 27 to Lorong 27A', halfWidth: 6, path: chain(lorong27.link) },
  { name: 'Sims Avenue, Lorong 25A to Lorong 27A', halfWidth: 12, path: chain(lorong27.sims) },
  // Lorong 29 runs northward to Sims Avenue; Lorong 31 southward from Sims Avenue to Geylang Road.
  { name: 'Lorong 29 Geylang', halfWidth: 9, path: chain(lorong29.lane) },
  { name: 'Lorong 31 Geylang', halfWidth: 9, path: chain(lorong29.lane31) },
  { name: 'Sims Avenue, Lorong 27A to past Lorong 31', halfWidth: 12, path: chain(lorong29.sims) },
  // Geylang Road's ways run westward from Lorong 36 to Lorong 32.
  { name: 'Geylang Road, Lorong 36 to Lorong 32', halfWidth: 13, path: chain([...geylang3236.ways, '632262732', '632262730']) },
  // Lorong 33 runs northward from Geylang Road to Sims Avenue; Lorong 35 southward from Sims Avenue to Geylang Road.
  { name: 'Lorong 33 Geylang', halfWidth: 9, path: chain(['637482267', ...lorong33.lane]) },
  { name: 'Lorong 35 Geylang', halfWidth: 9, path: chain([...lorong33.lane35, '666832449']) },
  { name: 'Sims Avenue, past Lorong 31 to past Lorong 35', halfWidth: 12, path: chain(lorong33.sims) },
  // Lorong 32 runs southward from Geylang Road to Guillemard Road; Guillemard Road's eastbound carriageway runs on past it.
  { name: 'Lorong 32 Geylang', halfWidth: 9, path: chain(['632262729', ...lorong32.lane]) },
  { name: 'Guillemard Road, Lorong 30 to Lorong 34', halfWidth: 12, path: chain(lorong32.guillemard.slice(0, 3)) },
  // Lorong 34 runs northward from Guillemard Road to Geylang Road.
  { name: 'Lorong 34 Geylang', halfWidth: 9, path: chain([...lorong34.lane, '632089462']) },
  // Lorong 36 runs southward from Geylang Road to Guillemard Road; Guillemard Road's eastbound carriageway runs on past it.
  { name: 'Lorong 36 Geylang', halfWidth: 9, path: chain(['632259560', ...lorong36.lane]) },
  { name: 'Guillemard Road, Lorong 34 to Lorong 36', halfWidth: 12, path: chain(lorong36.roads.slice(0, 2)) },
  // Geylang Road's ways run westward from Lorong 42 to Lorong 36.
  { name: 'Geylang Road, Lorong 42 to Lorong 36', halfWidth: 13, path: chain([...geylang3642.ways, '666579800']) },
  // Lorong 40 runs northward to Geylang Road, its branch westward to Lorong 38, and Lorong 38 southward from Geylang Road.
  { name: 'Lorong 40 Geylang', halfWidth: 9, path: chain([...lorong3840.lane40, '666593474']) },
  { name: 'Lorong 40 Geylang, the branch to Lorong 38', halfWidth: 8, path: chain(lorong3840.branchWays) },
  { name: 'Lorong 38 Geylang', halfWidth: 8, path: chain(['643377942', ...lorong3840.lane38]) },
  { name: 'Lorong 40 Geylang, the back lane', halfWidth: 6, path: chain(lorong3840.backLane) },
  // Geylang Road's ways run westward from Lorong 41 to Lorong 42.
  { name: 'Geylang Road, Lorong 41 to Lorong 42', halfWidth: 13, path: chain([...geylang4244.ways, '666578410']) },
  { name: 'Geylang Road, east of Lorong 41', halfWidth: 13, path: chain([...geylang716.ways, '747796377']) },
  { name: 'Geylang Road, Lorong 20 to Lorong 23', halfWidth: 13, path: [...chain(lorong23.geylangRoad.slice(0, 2)).reverse(), ...[...wayCoordinates.get('660071499')].reverse().slice(1)].reverse() },
  { name: 'Sims Avenue, Lorong 21 to Lorong 21A', halfWidth: 12, path: [along(wayCoordinates.get('632842880'), 10), ...wayCoordinates.get('632842880').slice(1), along(wayCoordinates.get('475337630'), 25)] },
];
const map={origin:[103.8773,1.3131],bounds,corridors,source:'https://api.openstreetmap.org/api/0.6/map?bbox=103.8758,1.3110,103.8812,1.3155',retrieved:'2026-09-28',extension:{source:'https://api.openstreetmap.org/api/0.6/map?bbox=103.8758,1.3095,103.8822,1.3155',retrieved:'2026-11-22'},extensionEast:{source:'https://api.openstreetmap.org/api/0.6/map?bbox=103.8822,1.3095,103.8832,1.3135',retrieved:'2026-11-28'},extensionLorong25:{source:'https://api.openstreetmap.org/api/0.6/map?bbox=103.8822,1.3131,103.8834,1.3158',retrieved:'2026-11-28'},extensionLorong24:{source:'https://api.openstreetmap.org/api/0.6/map?bbox=103.8826,1.3100,103.8845,1.3133',retrieved:'2026-11-28'},extensionGeylangEast:{source:'https://api.openstreetmap.org/api/0.6/map?bbox=103.8834,1.3131,103.8850,1.3140',retrieved:'2026-11-30'},extensionLorong26:{source:'https://api.openstreetmap.org/api/0.6/map?bbox=103.8845,1.3100,103.8856,1.3134',retrieved:'2026-11-30'},extensionLorong28:{source:'https://api.openstreetmap.org/api/0.6/map?bbox=103.8854,1.3105,103.8866,1.3140',retrieved:'2026-11-30'},extensionGeylangNorth:{source:'https://api.openstreetmap.org/api/0.6/map?bbox=103.8832,1.3135,103.8872,1.3150',retrieved:'2026-12-02'},extensionLorong27:{source:'https://api.openstreetmap.org/api/0.6/map?bbox=103.8832,1.3148,103.8852,1.3162',retrieved:'2026-12-02'},extensionLorong29:{source:'https://api.openstreetmap.org/api/0.6/map?bbox=103.8852,1.3148,103.8874,1.3166',retrieved:'2026-12-02'},extensionGeylang33:{source:'https://api.openstreetmap.org/api/0.6/map?bbox=103.8868,1.3130,103.8892,1.3150',retrieved:'2026-12-02'},extensionLorong35:{source:'https://api.openstreetmap.org/api/0.6/map?bbox=103.8872,1.3148,103.8892,1.3168',retrieved:'2026-12-02'},extensionLorong32:{source:'https://api.openstreetmap.org/api/0.6/map?bbox=103.8864,1.3104,103.8882,1.3132',retrieved:'2026-12-02'},extensionLorong36:{source:'https://api.openstreetmap.org/api/0.6/map?bbox=103.8878,1.3110,103.8896,1.3143',retrieved:'2026-12-02'},extensionGeylang40:{source:'https://api.openstreetmap.org/api/0.6/map?bbox=103.8884,1.3136,103.8908,1.3154',retrieved:'2026-12-02'},extensionLorong40:{source:'https://api.openstreetmap.org/api/0.6/map?bbox=103.8886,1.3120,103.8910,1.3138',retrieved:'2026-12-02'},extensionGeylang44:{source:'https://api.openstreetmap.org/api/0.6/map?bbox=103.8900,1.3138,103.8925,1.3158',retrieved:'2026-12-02'},licence:'ODbL-1.0',roads,buildings,paths,contextRoads};
fs.writeFileSync(new URL('../public/map.json',import.meta.url),JSON.stringify(map));
console.log(JSON.stringify({roads:roads.length,buildings:buildings.length,lorongs:roads.filter(r=>r.name.startsWith('Lorong')).map(r=>({id:r.id,name:r.name,oneway:r.oneway}))},null,2));
