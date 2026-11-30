# Lorong 24A

Research and implementation from **30 November 2026**, under open questions 84 and 105. This brief covers `src/lorong-24a-layout.mjs`.

## Scope and method

- **Stretch:** Lorong 24A from Geylang Road to Guillemard Road, both sides, with Geylang Road's south side back to Lorong 24 (Nos. 442-458) and the Guillemard Road corners: 78 outlines.
- **Source:** the Lorong 24 extract, `public/osm-extension-lorong-24.osm` (103.8826-103.8845 E, 1.3100-1.3133 N, retrieved 28 November 2026), which already holds the lane. Geylang Road's carriageway between Lorong 25A and Lorong 26 lay outside every extract, so a narrow one, `public/osm-extension-geylang-east.osm` (103.8834-103.8850 E, 1.3131-1.3140 N, retrieved 30 November 2026), supplies its three westbound ways. The lane's seven ways and the missing pieces of Guillemard Road are taken by id, with the lane, Geylang Road from Lorong 26 to Lorong 25A and Guillemard Road from Lorong 22 to Lorong 26 as walkable corridors.
- **Imagery:** KartaView's drive of 16 May 2023 up the lane (sequence 8344809, frames 2753-2791), along Guillemard Road (2839-2843) and at Geylang Road (2897-2899), with the drive of 19 May 2023 along Geylang Road (sequence 8344969, frames 1165-1167).
- **Modelling:** each terrace house on its own outline with its five-foot way, its colours read along the row in the frames' order, which may run a house out where the frames skip one, and its windows placed by estimate. The west houses' fronts stand within about 2-4 m of the lane's source centreline, so everything on them is held flat against the front. Where an outline's party walls run off square, its five-foot way is inset by what the outline needs. Every other plot is photographed massing, with heights from storey counts carrying about ±2 m (±4 m for five storeys or more).
- **Numbering:** the source numbers the west houses south of the cross lane only at Nos. 36 and 64-68; the eleven between are taken as Nos. 38-58 in order.
- **Naming:** every building is unnamed for now (question 84), its boards drawn blank.

## Status, 30 November 2026

**Complete.** Lorong 26, the next lane east, with Geylang Road's south side from Lorong 24A, is the next walk (open question 110).

## The plots

| Plots | As photographed | Height |
| --- | --- | --- |
| West terrace, Nos. 2-34 | Ornate two-storey shophouses in white, cream, pale blue, pink and aqua, with shutters in white, grey, green, brown, red and pink; Nos. 2-4 lettered The Buddhist Library, No. 24 a Khek community clan association. | About 9 m to the eaves |
| East terrace, Nos. 1-33 | Ornate two-storey shophouses, mostly white and cream, with green, blue, brown and maroon shutters; No. 31 green, No. 33 white and pink. | About 9 m |
| West houses, Nos. 36-68 | Two-storey clan houses: pale aqua (No. 36), white under tiled canopies (Shun Min Association, a Chen clan association), a breeze-block screen (No. 50), orange (No. 52), yellow (Nos. 64-66, the Nanyang Man Clan General Association) and cream (No. 68, a Hong Kong musical association). | About 9 m |
| East link houses, Nos. 35-55 | Newer two-storey link houses in pastel colours behind brick walls and gates. | About 7 m to the eaves |
| No. 59 and the glass block | A maroon building of about six storeys with green lattice panels (the source way is named Singapore Buddhist Federation Building), and a white block of about seven storeys banded in curved blue glass. | About 19.6 m and 22.8 m |
| Geylang Road, Nos. 442-458 | Four-storey shophouses: E'GARDEN HAIR STUDIO, GOLDEN CASTLE, two HAO marts (brown tiles, then green), TASVEE RESTAURANT, 456 BISTRO on the west corner and YONG HE EATING HOUSE on the east. | About 13.2 m |
| Guillemard Road | Three white houses under red tiled canopies west of the lane, and Nos. 323-329 east of it: old two-storey houses under red tiled roofs and a grey four-storey house. | About 6.8-13.2 m |

Use `?review=l24a-1` to `?review=l24a-68`, `?review=l24a-federation`, `?review=l24a-federation-tower`, `?review=gr-442` to `?review=gr-458`, `?review=l24a-guillemard-5072`, `?review=l24a-guillemard-5074`, `?review=l24a-guillemard-5076` and `?review=gm-323` to `?review=gm-329`.
