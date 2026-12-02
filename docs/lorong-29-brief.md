# Lorongs 29 and 31

Research and implementation from **2 December 2026**, under open questions 84 and 115. This brief covers `src/lorong-29-layout.mjs`.

## Scope and method

- **Stretch:** Lorong 29 and Lorong 31 from Geylang Road to Sims Avenue, both sides, with the Sims Avenue frontage between Lorong 27A's back lane and the block east of Lorong 31: 28 outlines. The Geylang Road corners were walked with Geylang Road's north side.
- **Sources:** the Geylang Road north extract, `public/osm-extension-geylang-north.osm`, and a narrow extract of the lanes' north ends, `public/osm-extension-lorong-29.osm` (103.8852-103.8874 E, 1.3148-1.3166 N, retrieved 2 December 2026). Lorong 29 (one-way northward), Lorong 31 (one-way southward) and Sims Avenue from Lorong 27A to past Lorong 31 are taken by id as walkable corridors.
- **Imagery:** KartaView's drive of 16 May 2023 (sequence 8344809), which runs east along Sims Avenue (frames 1840-1854), south down Lorong 31 (frames 1856-1878) and north up Lorong 29 (frames 1898-1922).
- **Modelling:** photographed massing on the source outlines, matched to the frames by position along each lane, with openings placed by estimate and heights from storey counts carrying about ±2 m (±4 m for five storeys or more). Four outlines standing behind others, out of sight of both streets, have no review start and take their height and colour from their neighbours.
- **Geylang Road correction:** the drive shows the west corner of Lorong 31 on Geylang Road as a yellow two-storey shophouse with brown shutters, so the east end of the Geylang Road row (way 454438277) now ends in that bay, and its three-storey block stops short of it.
- **Left for Geylang Road:** the 85 m row at Lorong 31's east corner (way 454438276) fronts Geylang Road, and only its corner is seen from the lane, so it waits for a Geylang Road walk east of Lorong 31.
- **Not in the source:** a cream apartment block of about five storeys behind a red-brick fence, on Lorong 31's east side between No. 460 Sims Avenue and Mansion 28, has no outline, so that stretch stands empty. The lot between Cosy Lodge and The Edelweiss Residences was a fenced lawn in May 2023.
- **Naming:** every building is unnamed for now (question 84), its boards drawn blank. The temples, associations and apartment blocks are named only as their source ways or signs name them.

## Status, 2 December 2026

**Complete.**

## The plots

| Plot | Way | As photographed | Height |
| --- | --- | --- | --- |
| The Buddhist institute | 454274725 | Yellow, five storeys, blue-framed windows. | About 16.4 m |
| The block with a glass pavilion | 454274723 | White and grey, about six storeys, a glazed pavilion behind a carved wall. | About 19.6 m |
| The pink block | 454274722 | Pink and red, about six storeys. | About 19.6 m |
| The clan association | 454254107 | Brown stone, about six storeys. | About 19.6 m |
| The temple | 454254106 | Red-columned gateway under orange and green glazed roofs (Soon Thian Keing). | About 9.6 m to the ridge |
| The white and teal block | 454254105 | White, about six storeys, teal frames (Athena Ville). | About 19.6 m |
| The grey block | 454254104 | Grey, about six storeys, a grid of dark frames. | About 19.6 m |
| The white block set back | 454254110 | White, about five storeys. | About 16.4 m |
| The low white building | 454254099 | White, two storeys, a red board. | About 7.2 m |
| The low buildings behind No. 450 | 454254100, 454254101 | Out of sight; taken as two storeys. | About 7.2 m |
| The cream house on Sims Avenue | 454254111 | Cream, three storeys, red tiled roof. | About 10 m |
| No. 450 Sims Avenue | 454274737 | Cream, four storeys, arched windows over motor shops. | About 13.2 m |
| No. 8 Lorong 29 and its rear blocks | 454274735, 1223449170, 1223449169 | White, about six storeys (Torieview Mansions). | About 19.6 m |
| No. 14 Lorong 29 | 454274757 | A temple compound under green glazed roofs (Thong Kheng Charitable). | About 9.6 m to the ridge |
| No. 20 Lorong 29 | 454274756 | White, three storeys, an arched parapet, behind works hoardings. | About 10 m |
| No. 24 Lorong 29 | 454274754 | White, five storeys (Leow Sih Association). | About 16.4 m |
| No. 39 Lorong 31 | 454274747 | A single-storey hall under a dark tiled roof in a garden (Kwan Imm See Temple). | About 6.8 m to the ridge |
| The white and teal block on Lorong 31 | 454274749 | White, about six storeys, teal frames (Camellia Lodge). | About 19.6 m |
| No. 29 Lorong 31 | 454274752 | White and grey, about seven storeys, a teal glass bay (Cosy Lodge). | About 22.8 m |
| No. 11 Lorong 31 | 393126266 | White, about eight storeys, behind a garden (The Edelweiss Residences). | About 26 m |
| No. 460 Sims Avenue | 454442985 | Grey, four storeys, glass balconies. | About 13.2 m |
| No. 468 Sims Avenue | 454442986 | Grey, five storeys (Suites @ Sims). | About 16.4 m |
| No. 28 Lorong 31 | 1565036955 | Cream, peach and white, about eight storeys (Mansion 28). | About 26 m |
| No. 18 Lorong 31 | 454438274 | A single-storey structure under tarpaulins behind a breeze-block wall. | About 4 m |
| The grey block on Lorong 31 | 454438273 | Grey, about eight storeys, behind a garden under works. | About 26 m |

Use `?review=l29-buddhist-institute`, `?review=l29-glass-pavilion`, `?review=l29-pink-block`, `?review=l29-clan-association`, `?review=l29-soon-thian-keing`, `?review=l29-athena`, `?review=l29-grey-grid`, `?review=l29-white-rear`, `?review=l29-low-house`, `?review=l29-sims-house`, `?review=l29-sims-450`, `?review=l29-torieview`, `?review=l29-thong-kheng`, `?review=l29-20`, `?review=l29-24`, `?review=l31-kwan-imm-see`, `?review=l31-camellia`, `?review=l31-cosy-lodge`, `?review=l31-edelweiss`, `?review=l31-sims-460`, `?review=l31-sims-468`, `?review=l31-mansion-28`, `?review=l31-18` and `?review=l31-grey-tower`.
