// Which builder module models which buildings. `scripts/build-registry.mjs` reads this list and writes
// `src/builder-registry.ts`, the id lookup the viewer uses. The viewer never imports this file, so the layouts it
// reads are bundled only with their own builders, which load on demand.
//
// Each entry names a module in src/, the builder it exports and the building ids that builder accepts. A building
// claimed by two entries goes to the first, as the old if-chain in world.ts did; the registry test refuses that case.
// After adding a builder module or a building, run `npm run registry` (dev and build run it for you).
import { aiSecurity } from './aisecurity-layout.mjs';
import { barLorong13 } from './bar-lorong-13-layout.mjs';
import { beefKwayTeow } from './beef-kway-teow-layout.mjs';
import { buddhistArtCentre } from './buddhist-art-centre-layout.mjs';
import { chenHing } from './chen-hing-layout.mjs';
import { chongMin } from './chong-min-layout.mjs';
import { cico } from './cico-layout.mjs';
import { eatFirst } from './eat-first-layout.mjs';
import { engLeeHuat } from './eng-lee-huat-layout.mjs';
import { eros } from './eros-layout.mjs';
import { fokWaiKee } from './fok-wai-kee-layout.mjs';
import { fooHui, siawLim } from './foo-hui-layout.mjs';
import { frogPorridge } from './frog-porridge-layout.mjs';
import { fsl } from './fsl-layout.mjs';
import { gemsVille } from './gems-ville-layout.mjs';
import { geylangNorth } from './geylang-north-layout.mjs';
import { geylangRow } from './geylang-row-layout.mjs';
import { geylangSouth } from './geylang-south-layout.mjs';
import { goldenJade, no273 } from './golden-jade-layout.mjs';
import { goodwood } from './goodwood-layout.mjs';
import { guanKeat } from './guan-keat-layout.mjs';
import { hainanLim } from './hainan-lim-layout.mjs';
import { hongYeChen } from './hong-ye-chen-layout.mjs';
import { hotel81Spring } from './hotel-81-spring-layout.mjs';
import { ibisGold } from './ibis-gold-layout.mjs';
import { jiangsu } from './jiangsu-layout.mjs';
import { kGroup } from './k-group-layout.mjs';
import { kHotel } from './k-hotel-layout.mjs';
import { ktv277 } from './ktv-277-layout.mjs';
import { lamClan } from './lam-clan-layout.mjs';
import { lannaThai } from './lanna-thai-layout.mjs';
import { liuDaMa } from './liu-da-ma-layout.mjs';
import { lorong11 } from './lorong-11-layout.mjs';
import { lorong13 } from './lorong-13-layout.mjs';
import { lorong14 } from './lorong-14-layout.mjs';
import { lorong15 } from './lorong-15-layout.mjs';
import { lorong16, geylangRow16, westerhout16, sites16, backLane16 } from './lorong-16-layout.mjs';
import { lorong17 } from './lorong-17-layout.mjs';
import { lorong18 } from './lorong-18-layout.mjs';
import { lorong19, geylangRow19, simsRow19 } from './lorong-19-layout.mjs';
import { lorong21, simsRow21 } from './lorong-21-layout.mjs';
import { lorong9, constructionSites } from './lorong-9-layout.mjs';
import { mingLi } from './ming-li-layout.mjs';
import { misterContracts } from './mister-contracts-layout.mjs';
import { muhammadiyah } from './muhammadiyah-layout.mjs';
import { pfcs } from './pfcs-layout.mjs';
import { plusMobile } from './plus-mobile-layout.mjs';
import { redDot } from './red-dot-layout.mjs';
import { ringA } from './ring-a-layout.mjs';
import { ringB } from './ring-b-layout.mjs';
import { ringC } from './ring-c-layout.mjs';
import { ringEast } from './ring-east-layout.mjs';
import { ringSouth } from './ring-south-layout.mjs';
import { ringWest } from './ring-west-layout.mjs';
import { rrMotor } from './rr-motor-layout.mjs';
import { sikWaiSin } from './sik-wai-sin-layout.mjs';
import { normalStainless, qianjing } from './sims-north-layout.mjs';
import { simsNorthRow, yiXiu } from './sims-north-row-layout.mjs';
import { simsSouth } from './sims-south-layout.mjs';
import { simsAvenueNorth } from './sims-avenue-north-layout.mjs';
import { geylang352 } from './geylang-352-layout.mjs';
import { lorong17North } from './lorong-17-north-layout.mjs';
import { lorong1921North } from './lorong-19-21-north-layout.mjs';
import { lorong21aNorth } from './lorong-21a-north-layout.mjs';
import { lorong612South } from './lorong-6-12-south-layout.mjs';
import { lorongBachok } from './lorong-bachok-layout.mjs';
import { lorong7 } from './lorong-7-layout.mjs';
import { lorong20 } from './lorong-20-layout.mjs';
import { westerhoutRoad } from './westerhout-road-layout.mjs';
import { lorong1416South } from './lorong-14-16-south-layout.mjs';
import { lorong12South } from './lorong-12-south-layout.mjs';
import { lorong23 } from './lorong-23-layout.mjs';
import { lorong22 } from './lorong-22-layout.mjs';
import { guillemardRoad } from './guillemard-road-layout.mjs';
import { southLanes } from './south-lanes-layout.mjs';
import { aljuniedRoad } from './aljunied-road-layout.mjs';
import { lorong22East } from './lorong-22-east-layout.mjs';
import { lorong25 } from './lorong-25-layout.mjs';
import { lorong25a } from './lorong-25a-layout.mjs';
import { lorong24 } from './lorong-24-layout.mjs';
import { lorong24a } from './lorong-24a-layout.mjs';
import { lorong26 } from './lorong-26-layout.mjs';
import { lorong28 } from './lorong-28-layout.mjs';
import { lorong30 } from './lorong-30-layout.mjs';
import { geylangNorth25a32 } from './geylang-north-25a-32-layout.mjs';
import { lorong27 } from './lorong-27-layout.mjs';
import { lorong29 } from './lorong-29-layout.mjs';
import { geylang3136 } from './geylang-31-36-layout.mjs';
import { lorong33 } from './lorong-33-layout.mjs';
import { sims472 } from './sims-472-512-layout.mjs';
import { lorong32 } from './lorong-32-layout.mjs';
import { lorong34 } from './lorong-34-layout.mjs';
import { guillemard3234 } from './guillemard-32-34-layout.mjs';
import { lorong36 } from './lorong-36-layout.mjs';
import { geylang3642 } from './geylang-36-42-layout.mjs';
import { lorong3840 } from './lorong-38-40-layout.mjs';
import { geylang4244 } from './geylang-42-44-layout.mjs';
import { geylang716 } from './geylang-716-736-layout.mjs';
import { suiYuanJu } from './sui-yuan-ju-layout.mjs';
import { tbss } from './tbss-layout.mjs';
import { watDhammasatis } from './wat-dhammasatis-layout.mjs';
import { zhengLi } from './zheng-li-layout.mjs';

/** Every building id of a list of places, in order. */
const of = (...places) => places.flat().flatMap(p => p.buildingIds);

export const builderOwners = [
  { module: 'frog-porridge', build: 'buildFrogPorridge', ids: of(frogPorridge) },
  { module: 'buddhist-art-centre', build: 'buildBuddhistArtCentre', ids: of(buddhistArtCentre) },
  { module: 'eat-first', build: 'buildEatFirst', ids: of(eatFirst) },
  { module: 'k-hotel', build: 'buildKHotel', ids: of(kHotel) },
  { module: 'sik-wai-sin', build: 'buildSikWaiSin', ids: of(sikWaiSin) },
  { module: 'rr-motor', build: 'buildRrMotor', ids: of(rrMotor) },
  { module: 'golden-jade', build: 'buildGoldenJade', ids: of(no273, goldenJade) },
  { module: 'ktv-277', build: 'buildKtv277', ids: of(ktv277) },
  { module: 'eros', build: 'buildEros', ids: of(eros) },
  { module: 'plus-mobile', build: 'buildPlusMobile', ids: of(plusMobile) },
  { module: 'lanna-thai', build: 'buildLannaThai', ids: of(lannaThai) },
  { module: 'jiangsu', build: 'buildJiangsu', ids: of(jiangsu) },
  { module: 'liu-da-ma', build: 'buildLiuDaMa', ids: of(liuDaMa) },
  { module: 'muhammadiyah', build: 'buildMuhammadiyah', ids: of(muhammadiyah) },
  { module: 'fsl', build: 'buildFsl', ids: of(fsl) },
  { module: 'bar-lorong-13', build: 'buildBarLorong13', ids: of(barLorong13) },
  { module: 'chen-hing', build: 'buildChenHing', ids: of(chenHing) },
  { module: 'aisecurity', build: 'buildAiSecurity', ids: of(aiSecurity) },
  { module: 'mister-contracts', build: 'buildMisterContracts', ids: of(misterContracts) },
  { module: 'eng-lee-huat', build: 'buildEngLeeHuat', ids: of(engLeeHuat) },
  { module: 'goodwood', build: 'buildGoodwood', ids: of(goodwood) },
  { module: 'tbss', build: 'buildTbss', ids: of(tbss) },
  { module: 'zheng-li', build: 'buildZhengLi', ids: of(zhengLi) },
  { module: 'geylang-row', build: 'buildGeylangRow', ids: of(geylangRow) },
  { module: 'beef-kway-teow', build: 'buildBeefKwayTeow', ids: of(beefKwayTeow) },
  { module: 'wat-dhammasatis', build: 'buildWatDhammasatis', ids: of(watDhammasatis) },
  { module: 'red-dot', build: 'buildRedDot', ids: of(redDot) },
  { module: 'guan-keat', build: 'buildGuanKeat', ids: of(guanKeat) },
  { module: 'ming-li', build: 'buildMingLi', ids: of(mingLi) },
  { module: 'hotel-81-spring', build: 'buildHotel81Spring', ids: of(hotel81Spring) },
  { module: 'pfcs', build: 'buildPfcs', ids: of(pfcs) },
  { module: 'cico', build: 'buildCico', ids: of(cico) },
  { module: 'gems-ville', build: 'buildGemsVille', ids: of(gemsVille) },
  { module: 'lorong-13', build: 'buildLorong13', ids: of(lorong13) },
  { module: 'lorong-11', build: 'buildLorong11', ids: of(lorong11) },
  { module: 'sims-south', build: 'buildSimsSouth', ids: of(simsSouth) },
  { module: 'geylang-north', build: 'buildGeylangNorth', ids: of(geylangNorth) },
  { module: 'geylang-south', build: 'buildGeylangSouth', ids: of(geylangSouth) },
  { module: 'lorong-15', build: 'buildLorong15', ids: of(lorong15) },
  { module: 'ibis-gold', build: 'buildIbisGold', ids: of(ibisGold) },
  { module: 'sims-north-row', build: 'buildSimsNorthRow', ids: of(yiXiu, simsNorthRow) },
  { module: 'lorong-9', build: 'buildLorong9', ids: of(constructionSites, lorong9) },
  { module: 'lorong-17', build: 'buildLorong17', ids: of(lorong17) },
  { module: 'lorong-19', build: 'buildLorong19', ids: of(lorong19, geylangRow19, simsRow19) },
  { module: 'lorong-21', build: 'buildLorong21', ids: of(lorong21, simsRow21) },
  { module: 'lorong-14', build: 'buildLorong14', ids: of(lorong14) },
  { module: 'lorong-16', build: 'buildLorong16', ids: of(sites16, lorong16, geylangRow16, westerhout16, backLane16) },
  { module: 'lorong-18', build: 'buildLorong18', ids: of(lorong18) },
  { module: 'ring-east', build: 'buildRingEast', ids: of(ringEast) },
  { module: 'ring-west', build: 'buildRingWest', ids: of(ringWest, ringSouth) },
  { module: 'ring-c', build: 'buildRingC', ids: of(ringC) },
  { module: 'ring-a', build: 'buildRingA', ids: of(ringA) },
  { module: 'ring-b', build: 'buildRingB', ids: of(ringB) },
  { module: 'lam-clan', build: 'buildLamClan', ids: of(lamClan) },
  { module: 'hainan-lim', build: 'buildHainanLim', ids: of(hainanLim) },
  { module: 'sui-yuan-ju', build: 'buildSuiYuanJu', ids: of(suiYuanJu) },
  { module: 'chong-min', build: 'buildChongMin', ids: of(chongMin) },
  { module: 'foo-hui', build: 'buildFooHuiSiawLim', ids: of(fooHui, siawLim) },
  { module: 'sims-north', build: 'buildSimsNorthPair', ids: of(normalStainless, qianjing) },
  { module: 'fok-wai-kee', build: 'buildFokWaiKee', ids: of(fokWaiKee) },
  { module: 'hong-ye-chen', build: 'buildHongYeChen', ids: of(hongYeChen) },
  { module: 'k-group', build: 'buildKGroup', ids: of(kGroup) },
  { module: 'sims-avenue-north', build: 'buildSimsAvenueNorth', ids: of(simsAvenueNorth) },
  { module: 'geylang-352', build: 'buildGeylang352', ids: of(geylang352) },
  { module: 'lorong-17-north', build: 'buildLorong17North', ids: of(lorong17North) },
  { module: 'lorong-19-21-north', build: 'buildLorong1921North', ids: of(lorong1921North) },
  { module: 'lorong-21a-north', build: 'buildLorong21aNorth', ids: of(lorong21aNorth) },
  { module: 'lorong-6-12-south', build: 'buildLorong612South', ids: of(lorong612South) },
  { module: 'lorong-bachok', build: 'buildLorongBachok', ids: of(lorongBachok) },
  { module: 'lorong-7', build: 'buildLorong7', ids: of(lorong7) },
  { module: 'lorong-20', build: 'buildLorong20', ids: of(lorong20) },
  { module: 'westerhout-road', build: 'buildWesterhoutRoad', ids: of(westerhoutRoad) },
  { module: 'lorong-14-16-south', build: 'buildLorong1416South', ids: of(lorong1416South) },
  { module: 'lorong-12-south', build: 'buildLorong12South', ids: of(lorong12South) },
  { module: 'lorong-23', build: 'buildLorong23', ids: of(lorong23) },
  { module: 'lorong-22', build: 'buildLorong22', ids: of(lorong22) },
  { module: 'guillemard-road', build: 'buildGuillemardRoad', ids: of(guillemardRoad) },
  { module: 'south-lanes', build: 'buildSouthLanes', ids: of(southLanes) },
  { module: 'aljunied-road', build: 'buildAljuniedRoad', ids: of(aljuniedRoad) },
  { module: 'lorong-22-east', build: 'buildLorong22East', ids: of(lorong22East) },
  { module: 'lorong-25', build: 'buildLorong25', ids: of(lorong25) },
  { module: 'lorong-25a', build: 'buildLorong25a', ids: of(lorong25a) },
  { module: 'lorong-24', build: 'buildLorong24', ids: of(lorong24) },
  { module: 'lorong-24a', build: 'buildLorong24a', ids: of(lorong24a) },
  { module: 'lorong-26', build: 'buildLorong26', ids: of(lorong26) },
  { module: 'lorong-28', build: 'buildLorong28', ids: of(lorong28) },
  { module: 'lorong-30', build: 'buildLorong30', ids: of(lorong30) },
  { module: 'geylang-north-25a-32', build: 'buildGeylangNorth25a32', ids: of(geylangNorth25a32) },
  { module: 'lorong-27', build: 'buildLorong27', ids: of(lorong27) },
  { module: 'lorong-29', build: 'buildLorong29', ids: of(lorong29) },
  { module: 'geylang-31-36', build: 'buildGeylang3136', ids: of(geylang3136) },
  { module: 'lorong-33', build: 'buildLorong33', ids: of(lorong33) },
  { module: 'sims-472-512', build: 'buildSims472', ids: of(sims472) },
  { module: 'lorong-32', build: 'buildLorong32', ids: of(lorong32) },
  { module: 'lorong-34', build: 'buildLorong34', ids: of(lorong34) },
  { module: 'guillemard-32-34', build: 'buildGuillemard3234', ids: of(guillemard3234) },
  { module: 'lorong-36', build: 'buildLorong36', ids: of(lorong36) },
  { module: 'geylang-36-42', build: 'buildGeylang3642', ids: of(geylang3642) },
  { module: 'lorong-38-40', build: 'buildLorong3840', ids: of(lorong3840) },
  { module: 'geylang-42-44', build: 'buildGeylang4244', ids: of(geylang4244) },
  { module: 'geylang-716-736', build: 'buildGeylang716', ids: of(geylang716) },
];

/** Building id to the first entry that claims it, and every id claimed by more than one module. */
export function builderIndex(owners = builderOwners) {
  const byId = new Map(), shared = new Map();
  for (const owner of owners) for (const id of new Set(owner.ids)) {
    if (!byId.has(id)) { byId.set(id, owner.module); continue; }
    if (byId.get(id) !== owner.module) shared.set(id, [...(shared.get(id) ?? [byId.get(id)]), owner.module]);
  }
  return { byId, shared };
}
