# Lorongs 27 and 27A

Research and implementation from **2 December 2026**, under open questions 84 and 114. This brief covers `src/lorong-27-layout.mjs`.

## Scope and method

- **Stretch:** Lorong 27 and Lorong 27A from Geylang Road to Sims Avenue, both sides, with the two shophouses on Sims Avenue between them and the blocks at the lanes' Sims Avenue ends: 32 outlines. The Geylang Road corners were walked with Geylang Road's north side.
- **Sources:** the Geylang Road north extract, `public/osm-extension-geylang-north.osm`, and a narrow extract of the lanes' north ends, `public/osm-extension-lorong-27.osm` (103.8832-103.8852 E, 1.3148-1.3162 N, retrieved 2 December 2026). Both lanes, the link road between them near Geylang Road and Sims Avenue from Lorong 25A to Lorong 27A are taken by id as walkable corridors.
- **Imagery:** KartaView's drive of 16 May 2023 north up Lorong 27 and east along Sims Avenue (sequence 8344809, frames 1800-1836), and its drive of 23 May 2023 south down Lorong 27A (sequence 8346441, frames 5776-5800).
- **Modelling:** photographed massing on the source outlines, matched to the frames by position along each lane, with openings placed by estimate and heights from storey counts carrying about ±2 m (±4 m for five storeys or more). Two rear blocks that stand behind others, away from the lanes, have no review start.
- **Left for Lorong 29:** six outlines east of Lorong 27A's east side stand nearer Lorong 29, Soon Thian Keing (Tua Konsi) among them, so they wait for that walk. Three outlines north of Sims Avenue are outside the stretch.
- **Naming:** every building is unnamed for now (question 84), its boards drawn blank. The temples, the monastery and the associations are named only as their source ways name them.

## Status, 2 December 2026

**Complete.**

## The plots

| Plot | Way | As photographed | Height |
| --- | --- | --- | --- |
| No. 1 Lorong 27 | 454274532 | White and charcoal, about eight storeys, balconies screened by red and orange slats (The Centren). | About 26 m |
| No. 5 Lorong 27 | 454274531 | White, about eight storeys, tall glazed bays (Metro Loft). | About 26 m |
| No. 7 Lorong 27 | 454274534 | Beige, about seven storeys, brown-framed balconies (Excellence Mansions). | About 22.8 m |
| The temple at No. 19 | 454274529 | A small Chinese temple, red and white under a green glazed roof (Poh Tiong Kiong Temple). | About 7.6 m to the ridge |
| The pink hall | 454274517 | Pink, single storey, a white balustrade. | About 4.2 m |
| The Buddhist centre | 454274520 | Single storey under a red tiled roof. | About 3.6 m |
| The house with a porch | 454274524 | Cream, two storeys, an open porch on columns. | About 7.2 m |
| The clan association | 454274522 | Cream, three storeys, a vertical board and a red awning. | About 10 m |
| The monastery | 454274528 | A temple under orange glazed roofs with a yellow three-storey hall behind (Nan Hai Fei Lai Guan Yin Monastery). | About 10 m, 12 m to the ridge |
| The brown block | 454274526 | Brown tiles, about five storeys, behind a tarpaulin-roofed yard. | About 16.4 m |
| No. 10 Lorong 27 and its rear block | 454438291, 454438290 | Pale grey, about eight storeys, teal-tinted windows (The Alcove). | About 26 m |
| The orange house | 1223288139 | Orange, two storeys, arched windows under green awnings. | About 7.6 m |
| The orange centre | 454254118 | Orange, three storeys, red awnings (Citariya Centre). | About 10 m |
| No. 302 Sims Avenue | 475904849 | White and grey, about seven storeys, on columns (Smart Suites). | About 22.8 m |
| The ochre condominium and its rear block | 1223288137, 454438292 | Ochre and white, about nine storeys, a gated entrance under a pergola. | About 29.2 m |
| No. 25 Lorong 27A | 454254117 | Orange-red, four storeys, behind a forecourt (Tiang Lim Association). | About 13.2 m |
| Nos. 27-35 Lorong 27A | 1223288141-1223288145 | Single-storey houses under red tiled roofs, the last a shop at Sims Avenue. | About 3.8-4 m |
| The Sims Avenue shophouses | 454254116, 454254115 | White, two storeys, awnings over a fruit stall and an eating house. | About 7.6 m |
| No. 6 Lorong 27A | 454274727 | Cream and peach, about six storeys, framed in white. | About 19.6 m |
| No. 8 Lorong 27A | 742102342 | Grey and white, about six storeys, teal pilasters. | About 19.6 m |
| No. 10 Lorong 27A | 454254108 | Cream and white, about five storeys, teal trim. | About 16.4 m |
| No. 20 Lorong 27A | 454254109 | White, four storeys, a carved canopy between stone columns. | About 13.2 m |
| No. 26 Lorong 27A | 454254102 | Pale stone, four storeys, a gold signboard and stone lions. | About 13.2 m |
| No. 28 Lorong 27A | 454254103 | White, four storeys, a red tiled canopy. | About 13.2 m |
| The block at Sims Avenue and Lorong 27A | 454254112 | Beige, about five storeys, maroon balustrades. | About 16.4 m |

Use `?review=l27-centren`, `?review=l27-metro-loft`, `?review=l27-excellence`, `?review=l27-poh-tiong-kiong`, `?review=l27-pink-hall`, `?review=l27-dharma-centre`, `?review=l27-porch-house`, `?review=l27-association`, `?review=l27-monastery`, `?review=l27-brown-block`, `?review=l27-alcove`, `?review=l27-orange-house`, `?review=l27-orange-centre`, `?review=l27-smart-suites`, `?review=l27a-condo`, `?review=l27a-orange-association`, `?review=l27a-27`, `?review=l27a-29`, `?review=l27a-31`, `?review=l27a-33`, `?review=l27a-35`, `?review=l27a-sims-fruit`, `?review=l27a-sims-328`, `?review=l27a-6`, `?review=l27a-8`, `?review=l27a-10`, `?review=l27a-20`, `?review=l27a-26`, `?review=l27a-28` and `?review=l27a-sims-lodge`.
