# Adventure Through Geylang

An evolving, browser-based 3D reconstruction of Geylang, Singapore.

The project documents the character of the neighbourhood through a walkable streetscape: its shophouses, places of worship, clan associations, eating houses, back lanes and the small architectural details that make each stretch recognisable. The current study centres on Lorong 11 and its connections to Geylang Road, Sims Avenue, Lorong 9, Lorong 13, Lorong 14, Lorong 15, Lorong 16, Lorong 17, Lorong 18, Lorong 19 and Lorong 21.

This is now primarily an environment and rendering project. The walking controls are an inspection tool for exploring the model at street level. The repository is intended to be a useful base for visualisations, interactive documentaries, education, architectural studies, installations, games and other creative work.

## What is included

- A metre-scale street layout derived from retained OpenStreetMap data.
- A first-person desktop and mobile viewer built with PlayCanvas, TypeScript and Vite.
- Daylight, blue-hour and night lighting modes.
- Reference-led models of 170 named buildings and landmarks, and photograph-led unnamed exteriors across the study area.
- A mapped pedestrian back lane between Lorong 9 and Lorong 11.
- Source notes, modelling decisions and uncertainty records for reviewed places.
- Automated checks for map scale, footprint assignment, walkable clearance and selected model geometry.

The current named places include Shan Yuan Tang, Masjid Haji Mohd Salleh, Leong Kee (Klang) Bak Kut Teh, Mongkok Dim Sum, Nanyang Dentist and Shaxian Eatery (dated exteriors), Rozel Furniture, JH Hotel, the Nanyang Fan Clan General Association, Ya Ju Hotel, Sheng Siong Supermarket and Anytime Fitness Geylang Central at No. 301 Geylang Road, on Lorong 17 Feng Shang Hair Salon, the General Board of True Jesus Mission, the Yang Clan General Association, the Gyaltsap Tashi Ling Buddhist Society, Bright Star Hotel, the Singapore Chinaware Merchants Association and the Singapore Rattan Industry Association, on Lorong 19 Eminent Frog Porridge & Seafood, The Primero, the Nanyang Chee Clan Association, Chee Hoe Hong, Lei Zang Si, Starlon and Tektron Pacific, He Ping Claypot Rice Restaurant, Kang Ha Pheng Sim Kok, Bougainvilla Apartments, Sims Point and, at its Geylang Road corner, Straits Laundry, Nanyang Hardware and Romance Adult Shop, between Lorong 17 and Lorong 19 Mary Hair Salon and Scarlett Supermarket @ Geylang on Geylang Road and Lefon Sewing Machine & Machinery, the Guangxi and Gaozhou Association with Bali Nasi Lemak, Bikemart SG and Vietsea II on Sims Avenue, on Lorong 21 Cheng Yi Coffee Shop at its Geylang Road corner, the Nyingma Kathok Buddhist Centre, Bei Chen Gong, Tan Ser Seng Herbal Soup and HCSA Community Services, on Lorong 14 Wing Fong Court, Wing Fong Mansions, 樂緣 (HAPPY 31), ibis budget Singapore Pearl (a dated exterior), Central Imperial and The Amazing Inn, at its Geylang Road corner and east to Lorong 16 Little Charcoal Stove, Sea Mu To TCM Wellness, Em Salon Spa with 暹罗指压保健, Valu$, The Green Essential, 傅兴记 with B&S Food Corner, and B&S hardware, on Lorong 16 Chang Jiang G1 Claypot Frog Porridge and B & S Mini Mart at its Geylang Road corner, Hotel 81 Geylang, Then Shen Temple, Crystal Lodge, the Singapore Poh Clan Association, the Singapore Soon Clan Association, Lodge 41, Hotel 81 Palace and 善缘古佛社, on Lorong 18 Le Regal at its Geylang Road corner back to Lorong 16, OYO 102 Budgetone Hotel, Cygon, Club 20, GoFit X Gym Geylang, Hotel 81 (Premier) Star, the Diamond Hotel, the Dabu Hakka Building (rebuilding in 2024) and, at its east corner, Hin Sheng Coffee House and T1 Trading, Fok Wai Kee Hardware, QianJing Crystal, Golden Jade Restaurant, 277 KTV, Eros, RR Motor, the Buddhist Art Centre, Eat First, the Sik Wai Sin frontage, K Hotel 1515, the Lam Clan Association, the Hainan Lim Clan Association building, the Sui Yuan Ju Buddhist Society, the Singapore Chong Min Association, Foo Hui Ging Xiu Centre, Hong Ye Chen Interior Design, K Group, Plus Mobile, Lanna Thai Traditional Massage, JiangSu Jiu Jia, Liu Da Ma BBQ, the Muhammadiyah Islamic College, FSL EW LED Lighting, Bar @ Lorong 13, Chen Hing Trading, the AiSecurityReady shop at No. 2 Lorong 11, Mister Contracts, Eng Lee Huat Hardware, Goodwood Garments, the Tibetan Buddhist Studies Society, Zheng Li Hearty Kitchen, Ting Yu Xuan, Ke Lai Shun Restaurant, Mobile Time, Shi Hao Hotpot BBQ, Geylang Lor 9 Beef Kway Teow, Wat Dhammasatis, Red Dot Running Company, the Guan Keat coffeeshop at No. 38 Lorong 11, Ming Li's Eating House, Lian Seng Weighing Scale Co., Tian Tian Minimart, TakeToys, ChongQingXiaoMian, Monster Ink, Shadow Tattoo (a dated exterior), the Nanyang Lian Clan Association building, Sin Chew Tan's Clan Association, the Teck Keow Association, Hong Sheng Koon, the Singapore Ship-Chandlers Association, the AhlulBayt Educational & Cultural Centre, Hotel 81 Spring, ibis budget Singapore Gold, Red Flag Store (Davco), the Yi Xiu Factory Building, Shi Cheng Temple, the Public Free Clinic Society headquarters, YWAM Singapore, Kim Court, The Diamond, Cico Flooring, Gems Ville, Thirteen BBQ Bar, BUILDERSmart, Teck Hoe Airconditioning Parts, Wunderfolks, Instyle Hair Salon and Yap Sun Hardware (dated exteriors), Hotel 81 Joy and several Lorong 11 associations and community premises. The [reference notes](docs/lorong-11-references.md) and [building queue](docs/lorong-11-building-queue.md) record the full set.

## Run locally

You need a current Node.js installation.

```sh
git clone https://github.com/AshIgnYeo/adventure-through-geylang.git
cd adventure-through-geylang
npm install
npm run dev
```

Open the local address printed by Vite. To view it on a phone, use the printed network address while the phone and computer are connected to the same local network.

For a production build and the geometry checks:

```sh
npm run build
npm test
```

No account, location access or microphone permission is required. The completed build makes no live mapping requests.

## Explore the render

- **Desktop:** click the scene to capture the mouse, look around as in a first-person game, and use WASD to walk. Press Escape to release the mouse and open the menu.
- **Keyboard look:** choose keyboard controls in the menu, then use the arrow keys to look and WASD to walk.
- **Phone or tablet:** landscape orientation is recommended. Use the left joystick to walk and drag on the right to look.
- **Menu:** choose the time of day, control mode, touch controls and walking speed (1-15 m/s), jump to the Geylang Road end of any walkable lorong, or return to the starting position.

Review URLs can open directly opposite a model. For example:

```text
/?review=shan-yuan-tang
/?review=leong-kee
/?review=haji-mohd-salleh-mosque
/?review=mongkok-dim-sum
/?review=nanyang-dentist
/?review=shaxian-eatery
/?review=rozel-furniture
/?review=gong-he-guan
/?review=jh-hotel
/?review=nanyang-fan-clan
/?review=dnova-hotel
/?review=jxin-hotel
/?review=yaju-hotel
/?review=lex-hotel
/?review=summer-view
/?review=vintage-and-vine
/?review=bengal-kitchen
/?review=bamboo-lounge
/?review=engineering-merchants
/?review=crystal-mansions
/?review=hotel-81-cherry
/?review=master-tailors
/?review=chinese-eating-house-owners
/?review=lor-9-frog-porridge
/?review=amrise-hotel
/?review=thye-seng
/?review=sims-131-133-pair
/?review=fok-wai-kee
/?review=golden-jade
/?review=gr-273
/?review=ktv-277
/?review=eros
/?review=rr-motor
/?review=buddhist-art-centre
/?review=eat-first
/?review=sik-wai-sin
/?review=k-hotel-1515
/?review=lam-clan
/?review=hainan-lim
/?review=sui-yuan-ju
/?review=chong-min
/?review=foo-hui-siaw-lim-pair
/?review=hong-ye-chen
/?review=lorong-13-row
/?review=plus-mobile
/?review=lanna-thai
/?review=jiangsu
/?review=liu-da-ma
/?review=muhammadiyah-college
/?review=fsl-led-lighting
/?review=bar-lorong-13
/?review=chen-hing
/?review=aisecurityready
/?review=mister-contracts
/?review=eng-lee-huat
/?review=goodwood
/?review=tbss
/?review=zheng-li
/?review=ting-yu-xuan
/?review=ke-lai-shun
/?review=gr-257
/?review=instyle
/?review=mobile-time
/?review=shi-hao
/?review=shi-hao-corner
/?review=lor-9-beef-kway-teow
/?review=wat-dhammasatis
/?review=lian-seng
/?review=gr-231
/?review=gr-233-west
/?review=gr-227
/?review=gr-237-annex
/?review=tian-tian
/?review=taketoys
/?review=gr-224
/?review=gr-236
/?review=monster-ink
/?review=shadow-tattoo
/?review=nanyang-lian
/?review=red-dot-running
/?review=sa-106
/?review=yap-sun
/?review=sims-116
/?review=buildersmart-sims
/?review=sa-98
/?review=ibis-budget-gold
/?review=red-flag-davco
/?review=sims-north-pair
/?review=yi-xiu-factory-building
/?review=shi-cheng-temple
/?review=sa-77
/?review=guan-keat
/?review=ming-li
/?review=hotel-81-spring
/?review=sin-chew-tan
/?review=teck-keow
/?review=hong-sheng-koon
/?review=ship-chandlers
/?review=l15-cream
/?review=aecc-jmas
/?review=l15-33
/?review=l15-7
/?review=l15-1
/?review=public-free-clinic-society
/?review=ywam-singapore
/?review=l9-12
/?review=kim-court
/?review=the-diamond
/?review=cico-flooring
/?review=gems-ville
/?review=thirteen-bbq
/?review=buildersmart
/?review=teck-hoe
/?review=l13-15de
/?review=l13-9s
/?review=l13-3
/?review=l13-25
/?review=l13-21-23
/?review=wunderfolks
/?review=l13-28
/?review=l13-24
/?review=l13-20
/?review=l13-18
/?review=l13-16
/?review=l13-12a
/?review=sims-96
/?review=gr-269-corner
/?review=l13-269-north
/?review=l13-shi-hao-north
/?review=temple-back-alley-east
/?review=l11-15
/?review=l11-23
/?review=l11-25
/?review=l11-27
/?review=l11-29a
/?review=l11-33
/?review=l11-16
/?review=l11-18
/?review=l11-22
/?review=l11-28
/?review=l11-30-32
/?review=eminent-frog-porridge
/?review=the-primero
/?review=nanyang-chee
/?review=chee-hoe-hong
/?review=lei-zang-si
/?review=starlon-tektron
/?review=he-ping
/?review=kang-ha-pheng
/?review=bougainvilla
/?review=sims-point
/?review=straits-laundry-331
/?review=mary-hair-salon
/?review=scarlett-supermarket
/?review=lefon-sewing
/?review=guangxi-gaozhou
/?review=bike-mart
/?review=vietsea-ii
/?review=cheng-yi
/?review=l21-5
/?review=nyingma-kathok
/?review=bei-chen-gong
/?review=tan-ser-seng
/?review=sims-178
/?review=hcsa-community-services
/?review=sims-164-168
/?review=wing-fong-court
/?review=wing-fong-mansions
/?review=l14-35
/?review=le-yuan
/?review=l14-27
/?review=ibis-budget-pearl
/?review=central-imperial
/?review=amazing-inn
/?review=little-charcoal-stove
/?review=sea-mu-to
/?review=valu
/?review=green-essential
/?review=gr-298
/?review=fu-xing-ji
/?review=bs-hardware-lorong-16
/?review=chang-jiang-g1
/?review=bs-mini-mart
/?review=l16-6
/?review=hotel-81-geylang
/?review=then-shen-temple
/?review=crystal-lodge
/?review=l16-54
/?review=l16-westerhout-15
/?review=poh-clan
/?review=soon-clan
/?review=lodge-41
/?review=hotel-81-palace
/?review=l16-15
/?review=shan-yuan-gu-fo-she
/?review=le-regal
/?review=budgetone-hotel
/?review=cygon
/?review=gofit
/?review=l18-30
/?review=l18-44b
/?review=l18-55
/?review=hotel-81-star
/?review=diamond-hotel
/?review=dabu-hakka
/?review=hin-sheng
/?review=t1-trading
/?review=sa-183
/?review=sa-185
/?review=sa-187
/?review=sa-189
/?review=sa-191
/?review=sa-193
/?review=sa-195
/?review=sa-197
/?review=sa-199
/?review=sa-201
/?review=sa-203
/?review=sa-205
/?review=sa-147
/?review=sa-149
/?review=sa-151
/?review=sa-153
/?review=sa-155
/?review=sa-157
/?review=sa-159
/?review=sa-135
/?review=sa-137
/?review=sa-139
/?review=sa-141
/?review=sa-143
/?review=sa-145
/?review=sa-165
/?review=sa-167
/?review=sa-169
/?review=sa-177
/?review=sa-105
/?review=l23-35
/?review=gr-352
/?review=gr-354
/?review=gr-356
/?review=gr-358
/?review=gr-360
/?review=gr-362
/?review=gr-364
/?review=l17-43
/?review=l17-51
/?review=l17-46
/?review=l17-50
/?review=l19-74
/?review=l19-76
/?review=l19-72
/?review=l19-77
/?review=l19-62
/?review=l19-fish-village
/?review=shed-682937270
/?review=shed-682937272
/?review=shed-682937274
/?review=l21-51
/?review=l21-48
/?review=l21a-9
/?review=l21a-11a
/?review=l21a-20
/?review=l21a-gatehouse
/?review=l23-37
/?review=l6-5
/?review=l6-20
/?review=sr-royce
/?review=sr-5
/?review=sr-7
/?review=sr-block
/?review=l8-terrace-1
/?review=l8-terrace-2
/?review=l8-terrace-3
/?review=l8-terrace-4
/?review=l8-terrace-5
/?review=l8-temple
/?review=l8-19
/?review=l8-19a
/?review=l8-19a-hotel
/?review=l10-14
/?review=l10-house
/?review=l10-la-mode
/?review=l10-peach
/?review=l12-21
/?review=sr-cream-north
/?review=sr-cream-south
/?review=sr-white-east
/?review=bachok-west
/?review=bachok-middle
/?review=bachok-white
/?review=bachok-east
/?review=l7-5
/?review=l7-yellow
/?review=l7-18
/?review=sa-pink-hall
/?review=sa-white-block
/?review=l20-geylang-corner
/?review=l20-1
/?review=l20-fretwork
/?review=l20-hotel-east
/?review=l20-31
/?review=l20-33
/?review=l20-35
/?review=l20-balconies
/?review=l20-peach
/?review=l20-pink-houses
/?review=l20-flats
/?review=l20-ibis
/?review=l20-hotel-west
/?review=l20-red-roofs
/?review=l20-arched
/?review=l20-westerhout-corner
/?review=l20-54
/?review=l20-56
/?review=l20-58
/?review=l20-60
/?review=l20-62
/?review=l20-62a
/?review=l20-62c
/?review=wh-2
/?review=wh-4
/?review=wh-6
/?review=wh-8
/?review=wh-10
/?review=wh-12
/?review=wh-14
/?review=wh-54
/?review=wh-56
/?review=wh-61
/?review=wh-69
/?review=l18-50
/?review=l18-stub-house
/?review=l14-43
/?review=l14-49
/?review=l14-51
/?review=l14-61
/?review=l14-63
/?review=l14-65
/?review=l14-67
/?review=l14-69
/?review=l14-71
/?review=l14-73
/?review=l16-60
/?review=l16-association
/?review=l16-71
/?review=l12-row-1
/?review=l12-row-2
/?review=l12-row-3
/?review=l12-27
/?review=l12-31
/?review=l12-small-1
/?review=l12-small-2
/?review=l12-37
/?review=gu-45
/?review=gu-47
/?review=gu-49
/?review=gu-51
/?review=l23-coffee-shop
/?review=l23-white-block
/?review=l23-tcm
/?review=l23-orange-frames
/?review=l23-yellow-house
/?review=l23-white-modern
/?review=l23-tai-wah-a
/?review=l23-tai-wah-b
/?review=l23-red-vents
/?review=l23-light-blue
/?review=l23-restaurant
/?review=l23-geylang-corner
/?review=l23-long-block
/?review=l23-shed
/?review=l23-food-centre
/?review=l23-gr-ktv
/?review=l23-gr-dumpling
/?review=l23-46
/?review=l23-48
/?review=l23-thai-pore
/?review=l23-hall-shed
/?review=l22-karma-kagyud
/?review=l22-36
/?review=l22-34
/?review=l22-grey-shop
/?review=l22-white-house
/?review=l22-timber-house
/?review=l22-peach-block
/?review=l22-shrine-house
/?review=l22-grey-tower
/?review=l22-long-house
/?review=gu-175
/?review=gu-177
/?review=gu-179
/?review=gu-181
/?review=gu-84
/?review=gu-86
/?review=gu-88
/?review=gu-90
/?review=gu-92
/?review=gu-94
/?review=l4-white-row
/?review=l4-green-house
/?review=l4-teal-block
/?review=l4-walk-up
/?review=l4-red-frames
/?review=l4-south-house
/?review=l6-gabled-pair
/?review=l6-44
/?review=l6-salmon-row
/?review=l6-white-modern
/?review=l6-cream-terrace
/?review=l6-blue-house
/?review=l6-condo
/?review=l6-blue-awning
/?review=l6-cat-cafe
/?review=l6-torie-ville
/?review=l6-69
/?review=l8-green-frames
/?review=l8-38
/?review=l8-teo-ann
/?review=l8-old-row
/?review=l8-bungalow
/?review=l8-aston
/?review=l8-grey-walk-up
/?review=l8-white-terrace
/?review=l8-swann
/?review=l8-louvred-block
/?review=l8-pastel-houses
/?review=l8-balcony-house
/?review=l8-61
/?review=l8-familie
/?review=l8-clan-house
/?review=al-corner
/?review=al-tiled-house
/?review=al-blue-awning
/?review=al-union
/?review=al-full-wellness
/?review=al-brown-house
/?review=al-ornate-pair
/?review=al-m35
/?review=al-durian
/?review=al-kh-plaza
/?review=al-api
/?review=al-union-trove
/?review=l22e-404
/?review=l22e-1
/?review=l22e-11
/?review=l22e-15
/?review=l22e-19
/?review=l22e-21
/?review=l22e-25
/?review=l22e-27
/?review=l22e-29
/?review=l22e-31
/?review=l22e-33
/?review=l22e-35
/?review=l22e-37
/?review=l22e-39
/?review=l22e-41
/?review=l22e-charcoal
/?review=l22e-213
/?review=l25-gr-447
/?review=l25-gr-row
/?review=l25-association
/?review=l25-temple-gate
/?review=l25-temple
/?review=l25-welfare
/?review=l25-centra-south
/?review=l25-centra
/?review=l25-church
/?review=l25-supermarket
/?review=l25-green-block
/?review=l25-skewer
/?review=l25-6
/?review=l25-8
/?review=l25-10
/?review=l25-12
/?review=l25-14
/?review=l25-16
/?review=l25-18
/?review=l25-20
/?review=l25-22
/?review=l25-24
/?review=l25-26
/?review=l25-brick-block
/?review=l25-no-38
/?review=l25-sims-250
/?review=l25a-ecm
/?review=l25a-temple-row
/?review=l25a-pink
/?review=l25a-clan
/?review=l25a-church-tower
/?review=l25a-church
/?review=l25a-270
/?review=l25a-amitabha
/?review=l25a-centra-suites
/?review=l25a-apartments
/?review=l25a-site
/?review=l24-lai-ming
/?review=l24-4
/?review=l24-6
/?review=l24-8
/?review=l24-10
/?review=l24-12
/?review=suka-1
/?review=suka-2
/?review=suka-3
/?review=suka-4
/?review=suka-5
/?review=suka-6
/?review=suka-7
/?review=suka-8
/?review=suka-9
/?review=suka-10
/?review=suka-11
/?review=suka-12
/?review=suka-13
/?review=suka-14
/?review=suka-15
/?review=suka-16
/?review=suka-17
/?review=suka-18
/?review=suka-19
/?review=suka-20
/?review=molek-2
/?review=molek-4
/?review=molek-6
/?review=molek-8
/?review=molek-10
/?review=molek-12
/?review=molek-14
/?review=molek-16
/?review=l24-440
/?review=l24-east-block
/?review=l24-buddhist-society
/?review=l24-station-shop
/?review=l24a-1
/?review=l24a-2
/?review=l24a-3
/?review=l24a-4
/?review=l24a-5
/?review=l24a-6
/?review=l24a-7
/?review=l24a-8
/?review=l24a-9
/?review=l24a-10
/?review=l24a-11
/?review=l24a-12
/?review=l24a-13
/?review=l24a-14
/?review=l24a-15
/?review=l24a-16
/?review=l24a-17
/?review=l24a-18
/?review=l24a-19
/?review=l24a-20
/?review=l24a-21
/?review=l24a-22
/?review=l24a-23
/?review=l24a-24
/?review=l24a-25
/?review=l24a-26
/?review=l24a-27
/?review=l24a-28
/?review=l24a-29
/?review=l24a-30
/?review=l24a-31
/?review=l24a-32
/?review=l24a-33
/?review=l24a-34
/?review=l24a-35
/?review=l24a-36
/?review=l24a-37
/?review=l24a-38
/?review=l24a-39
/?review=l24a-40
/?review=l24a-41
/?review=l24a-42
/?review=l24a-43
/?review=l24a-44
/?review=l24a-45
/?review=l24a-46
/?review=l24a-47
/?review=l24a-48
/?review=l24a-49
/?review=l24a-50
/?review=l24a-51
/?review=l24a-52
/?review=l24a-53
/?review=l24a-54
/?review=l24a-55
/?review=l24a-56
/?review=l24a-58
/?review=l24a-64
/?review=l24a-66
/?review=l24a-68
/?review=l24a-federation
/?review=l24a-federation-tower
/?review=gr-442
/?review=gr-444
/?review=gr-446
/?review=gr-448
/?review=gr-450
/?review=gr-452
/?review=gr-454
/?review=gr-456
/?review=gr-458
/?review=l24a-guillemard-5072
/?review=l24a-guillemard-5074
/?review=l24a-guillemard-5076
/?review=gm-323
/?review=gm-325
/?review=gm-327
/?review=gm-329
/?review=l26-guillemard-view
/?review=l26-30
/?review=l26-28
/?review=l26-temple-garden
/?review=l26-guilin-court
/?review=l26-8
/?review=l26-6
/?review=l26-4
/?review=l26-2
/?review=l26-488
/?review=l26-31
/?review=l26-temple-houses
/?review=l26-grey-block
/?review=l26-9
/?review=l26-5b
/?review=l26-5
/?review=l26-5a
/?review=l26-old-block
/?review=gr-460
/?review=gr-462
/?review=gr-464
/?review=gr-466
/?review=gr-468
/?review=gr-470
/?review=gr-472
/?review=gr-474
/?review=gr-476
/?review=gr-478
/?review=gr-480
/?review=gr-482
/?review=gr-484
/?review=gr-486
/?review=gr-510
/?review=l28-10
/?review=l28-row-1
/?review=l28-row-2
/?review=l28-row-3
/?review=l28-row-4
/?review=l28-row-5
/?review=l28-row-6
/?review=l28-row-7
/?review=l28-row-8
/?review=l28-28
/?review=l28-34
/?review=l28-36
/?review=l28-38
/?review=l28-50
/?review=l28-54
/?review=l28-333
/?review=l28-335
/?review=l28-corner-east
/?review=l28-1
/?review=l28-edenz-suites
/?review=l28-29
/?review=l28-29a
/?review=l28-29b
/?review=l28-31
/?review=l28-31a
/?review=l28-guillemard-edge
/?review=l28-343
/?review=l30-36
/?review=l30-34
/?review=l30-32
/?review=l30-30
/?review=l30-28
/?review=l30-20
/?review=l30-33
/?review=l30-viento
/?review=l30-houses-south
/?review=l30-gated-block
/?review=l30-23
/?review=l30-21
/?review=l30-19
/?review=l30-17
/?review=l30-15
/?review=l30-11
/?review=l30-9
/?review=l30-7
/?review=l30-screened-block
/?review=l30-corner
/?review=gn-temple-row
/?review=gn-salmon
/?review=gn-cream-pair
/?review=gn-row-27a
/?review=gn-row-29
/?review=gn-glass
/?review=gn-arched
/?review=gn-29-corner
/?review=gn-yinchuan
/?review=gn-583
/?review=gn-gate-house
/?review=gn-row-31
/?review=gs-arcade-1
/?review=gs-arcade-2
/?review=gs-arcade-3
/?review=gs-arcade-4
/?review=gs-arcade-5
/?review=gs-arcade-6
/?review=l27-centren
/?review=l27-metro-loft
/?review=l27-excellence
/?review=l27-poh-tiong-kiong
/?review=l27-pink-hall
/?review=l27-dharma-centre
/?review=l27-porch-house
/?review=l27-association
/?review=l27-monastery
/?review=l27-brown-block
/?review=l27-alcove
/?review=l27-orange-house
/?review=l27-orange-centre
/?review=l27-smart-suites
/?review=l27a-condo
/?review=l27a-orange-association
/?review=l27a-27
/?review=l27a-29
/?review=l27a-31
/?review=l27a-33
/?review=l27a-35
/?review=l27a-sims-fruit
/?review=l27a-sims-328
/?review=l27a-6
/?review=l27a-8
/?review=l27a-10
/?review=l27a-20
/?review=l27a-26
/?review=l27a-28
/?review=l27a-sims-lodge
/?review=l29-buddhist-institute
/?review=l29-glass-pavilion
/?review=l29-pink-block
/?review=l29-clan-association
/?review=l29-soon-thian-keing
/?review=l29-athena
/?review=l29-grey-grid
/?review=l29-white-rear
/?review=l29-low-house
/?review=l29-sims-house
/?review=l29-sims-450
/?review=l29-torieview
/?review=l29-thong-kheng
/?review=l29-20
/?review=l29-24
/?review=l31-kwan-imm-see
/?review=l31-camellia
/?review=l31-cosy-lodge
/?review=l31-edelweiss
/?review=l31-sims-460
/?review=l31-sims-468
/?review=l31-mansion-28
/?review=l31-18
/?review=l31-grey-tower
/?review=gn-31-33-row
/?review=gn-33-35-row
/?review=gn-35-association
/?review=gr-1
/?review=gr-2
/?review=gr-3
/?review=gr-4
/?review=gr-5
/?review=gr-6
/?review=gr-7
/?review=gr-8
/?review=gr-9
/?review=gr-10
/?review=gr-11
/?review=gr-12
/?review=gr-13
/?review=gr-14
/?review=gr-15
/?review=gr-16
/?review=gr-17
/?review=gr-18
/?review=gr-19
/?review=gr-20
/?review=gr-21
/?review=gr-22
/?review=gr-23
/?review=gr-24
/?review=l33-1
/?review=l33-3
/?review=l33-5
/?review=l33-7
/?review=l33-9
/?review=l33-11
/?review=l33-15
/?review=l33-21
/?review=l33-25
/?review=l33-31
/?review=l33-35
/?review=l33-8
/?review=l33-16
/?review=l33-26
/?review=l33-30
/?review=l33-34
/?review=l33-38
/?review=l35-teal
/?review=l35-fins
/?review=l35-cream
/?review=l35-dark-base
/?review=l35-cream-south
/?review=l35-rezi
/?review=l35-sixteen35
/?review=l35-white-north
/?review=l35-white-south
/?review=l35-society
/?review=l35-corner
/?review=sims-472
/?review=sims-474
/?review=sims-476
/?review=sims-478
/?review=sims-480
/?review=sims-482
/?review=sims-484
/?review=sims-486
/?review=sims-488A
/?review=sims-488
/?review=sims-490
/?review=sims-492
/?review=sims-494
/?review=sims-496
/?review=sims-498
/?review=sims-500
/?review=sims-502
/?review=sims-504
/?review=sims-506
/?review=sims-508
/?review=sims-510
/?review=sims-512
/?review=l32-6
/?review=l32-terrace-1
/?review=l32-terrace-2
/?review=l32-terrace-3
/?review=l32-terrace-4
/?review=l32-terrace-5
/?review=l32-terrace-6
/?review=l32-terrace-7
/?review=l32-14
/?review=l32-20
/?review=l32-scaffold
/?review=l32-ness
/?review=l32-rezi
/?review=l32-brick-wall
/?review=l32-leshan
/?review=l32-bluwel
/?review=l32-old-house
/?review=l32-39
/?review=l32-45
/?review=l32-51
/?review=l34-50
/?review=l34-34
/?review=l34-three-storey
/?review=l34-cream-block
/?review=l34-prewar-6
/?review=l34-prewar-7
/?review=l34-prewar-8
/?review=l34-prewar-9
/?review=l34-prewar-10
/?review=l34-prewar-11
/?review=l34-prewar-12
/?review=l34-prewar-13
/?review=l34-guillemard-corner
/?review=l34-51
/?review=l34-45
/?review=l34-small-house
/?review=l34-grey-block
/?review=l34-35
/?review=l34-33
/?review=l34-31
/?review=l34-29
/?review=l34-house-1
/?review=l34-house-2
/?review=l34-house-3
/?review=l34-house-4
/?review=l34-house-5
/?review=l34-house-6
/?review=l34-house-7
/?review=l34-house-8
/?review=l34-house-9
/?review=l34-house-10
/?review=l34-lodge
/?review=gu-359
/?review=gu-361
/?review=gu-363
/?review=gu-365
/?review=gu-367
/?review=gu-369
/?review=gu-371
/?review=gu-shophouse-1
/?review=gu-shophouse-2
/?review=gu-shophouse-3
/?review=gu-shophouse-4
/?review=gu-shophouse-5
/?review=gu-shophouse-6
/?review=gu-shophouse-7
/?review=gu-lorong-34-corner
/?review=l36-old-1
/?review=l36-old-2
/?review=l36-old-3
/?review=l36-old-4
/?review=l36-old-5
/?review=l36-old-6
/?review=l36-old-7
/?review=l36-old-8
/?review=l36-26
/?review=l36-30
/?review=l36-46
/?review=l36-48
/?review=l36-50
/?review=l36-52
/?review=l36-54
/?review=l36-56
/?review=l36-58
/?review=l36-60
/?review=l36-62
/?review=l36-64
/?review=l36-east-1
/?review=l36-east-2
/?review=l36-east-3
/?review=l36-east-4
/?review=l36-east-5
/?review=l36-east-6
/?review=l36-modern
/?review=l36-seow-teck-san
/?review=gu-34-36-1
/?review=gu-34-36-2
/?review=gu-34-36-3
/?review=gu-34-36-4
/?review=gu-34-36-5
/?review=gu-34-36-6
/?review=gs-638
/?review=gs-cheers
/?review=gs-642
/?review=gs-644
/?review=gs-646
/?review=gs-648
/?review=gs-650
/?review=gs-652
/?review=gs-654
/?review=gs-656
/?review=gs-658
/?review=gs-660
/?review=gs-662
/?review=gs-664
/?review=gs-666
/?review=gs-668
/?review=gs-670
/?review=gn-teambuild
/?review=gn-37-corner
/?review=gn-blue
/?review=gn-red-front
/?review=l38-water-edge
/?review=l40-24
/?review=l40-22
/?review=l40-20
/?review=l40-18
/?review=l40-16
/?review=l40-8
/?review=l40-6
/?review=l40-4
/?review=l40-2
/?review=l40-east-1
/?review=l40-east-2
/?review=l40-east-3
/?review=l40-east-4
/?review=l40-east-5
/?review=l40-east-6
/?review=l40-east-7
/?review=l40-east-8
/?review=l40-east-9
/?review=l40-east-10
/?review=l40-east-11
/?review=l40-east-12
/?review=l40-50
/?review=l40-53
/?review=l40-51
/?review=l40-73
/?review=gs-672
/?review=gs-674
/?review=gs-676
/?review=gs-678
/?review=gs-680
/?review=gs-682
/?review=gs-684
/?review=gs-686
/?review=gs-688
/?review=gs-690
/?review=gs-692
/?review=gs-694
/?review=gs-696
/?review=gs-698
/?review=gs-700
/?review=gs-702
/?review=gs-704
/?review=gs-706
/?review=gs-708
/?review=gs-710
/?review=gs-712
/?review=gs-714
/?review=gn-39-west
/?review=gn-39-41
/?review=gs-716
/?review=gs-718
/?review=gs-720
/?review=gs-722
/?review=gs-724
/?review=gs-726
/?review=gs-728
/?review=gs-730
/?review=gs-732
/?review=gs-734
/?review=gs-736
/?review=gn-41-east
/?review=gn-hock-kee
```

These are inspection starts, rather than navigation or tracking features.

## Geographic and visual fidelity

The original OpenStreetMap extract is retained at `public/osm-source.osm`. A dated extension, `public/osm-extension.osm` (`103.8758,1.3095,103.8822,1.3155`, retrieved on 22 November 2026), reaches the lanes east and south of it (open question 81): wherever the retained extract holds an element its version is kept, and ways found only in the extension are taken in by id. A second, narrow extension, `public/osm-extension-east.osm` (`103.8822,1.3095,103.8832,1.3135`, retrieved on 28 November 2026), is read after it for Lorong 22's east side (open question 104), and a third, `public/osm-extension-lorong-25.osm` (`103.8822,1.3131,103.8834,1.3158`, retrieved the same day), for Lorongs 25 and 25A (open questions 105 and 107), and a fourth, `public/osm-extension-lorong-24.osm` (`103.8826,1.3100,103.8845,1.3133`, retrieved the same day), for Lorong 24 with Jalan Suka and Jalan Molek, which also serves Lorong 24A, and a fifth, `public/osm-extension-geylang-east.osm` (`103.8834,1.3131,103.8850,1.3140`, retrieved 30 November 2026), for Geylang Road's carriageway past Lorong 24A, and a sixth, `public/osm-extension-lorong-26.osm` (`103.8845,1.3100,103.8856,1.3134`, retrieved the same day), for Lorong 26's east side, and a seventh, `public/osm-extension-lorong-28.osm` (`103.8854,1.3105,103.8866,1.3140`, retrieved the same day), for Lorong 28's east side, which also serves Lorong 30, and an eighth, `public/osm-extension-geylang-north.osm` (`103.8832,1.3135,103.8872,1.3150`, retrieved 2 December 2026), for Geylang Road's north side from Lorong 25A to Lorong 32, which also serves Lorongs 27 and 27A, and a ninth, `public/osm-extension-lorong-27.osm` (`103.8832,1.3148,103.8852,1.3162`, retrieved the same day), for those lanes' north ends at Sims Avenue, and a tenth, `public/osm-extension-lorong-29.osm` (`103.8852,1.3148,103.8874,1.3166`, retrieved the same day), for Lorongs 29 and 31 to Sims Avenue, and an eleventh, `public/osm-extension-geylang-33.osm` (`103.8868,1.3130,103.8892,1.3150`, retrieved the same day), for Geylang Road from Lorong 31 to Lorong 36, which also serves Lorongs 33 and 35, and a twelfth, `public/osm-extension-lorong-35.osm` (`103.8872,1.3148,103.8892,1.3168`, retrieved the same day), for those lanes' north ends at Sims Avenue, and a thirteenth, `public/osm-extension-lorong-32.osm` (`103.8864,1.3104,103.8882,1.3132`, retrieved the same day), for Lorongs 32 and 34 to Guillemard Road, and a fourteenth, `public/osm-extension-lorong-36.osm` (`103.8878,1.3110,103.8896,1.3143`, retrieved the same day), for Lorong 36, and a fifteenth, `public/osm-extension-geylang-40.osm` (`103.8884,1.3136,103.8908,1.3154`, retrieved the same day), for Geylang Road from Lorong 35 to Lorong 42, which also serves Lorongs 38 and 40, and a sixteenth, `public/osm-extension-lorong-40.osm` (`103.8886,1.3120,103.8910,1.3138`, retrieved the same day), for those lanes' south parts, and a seventeenth, `public/osm-extension-geylang-44.osm` (`103.8900,1.3138,103.8925,1.3158`, retrieved the same day), for Geylang Road from Lorong 42 to Lorong 41. The preparation script produces `public/map.json`, preserving geographic coordinates, way identifiers, one-way tags and source building footprints. Projection and rendering use metres, without compressing the streets. The metre conversion is tested against an independent haversine calculation.

The source extract covers `103.8758,1.3110,103.8812,1.3155` and was retrieved on 28 September 2026. It contains 569 main road ways (Lorong 15, then Lorongs 9, 10 and 12, were added to the derived road set on 10 October 2026, Lorong 17 with its Geylang Road and Sims Avenue links on 12 October, Lorong 19 with its links back to Lorong 17 and Lorong Bachok's mouth the same day, Lorong 21 with its links back to Lorong 19 and Lorong Bachok's east mouth on 13 October, and Lorong 14 with Talma Road's east mouth, Lorong 16 and Lorong 18 with Westerhout Road's mouth and a Geylang Road link on 17 October, the mouths of Lorongs 17, 19, 21 and 21A north of Sims Avenue on 14 November, Geylang Road's two ways past Nos. 352-364 and Lorong 17's four ways and Lorongs 19 and 21's twelve ways and Lorong 21A's three north of Sims Avenue Sims Avenue's way past Lorong 21A, and the ways of Lorongs 6, 8 and 12 and the service road south of the rectangle the same day, and Lorong Bachok's two middle ways, Lorong 7's three ways and Sims Avenue's way west of the rectangle the same day, and Lorong 20's thirteen ways with the pieces of Geylang Road, Guillemard Road and Westerhout Road at its ends from the extension on 22 November, Westerhout Road's three remaining ways, the south ends of Lorongs 14 and 16 with Guillemard Road between them, Lorong 12's south end with Guillemard Road on to Lorong 14, Lorong 23 with Geylang Road from Lorong 20, Lorong 22's four ways, Lorong 23's four ways north of Sims Avenue, Guillemard Road's five ways between Lorongs 16 and 20, Lorong 18's stub to Guillemard Road, and Guillemard Road's way west of Lorong 12 the same day, the ways of Lorongs 4, 6 and 8 south to Guillemard Road on 28 November, Aljunied Road's four ways, and Lorong 22's east carriageway from a second, narrow extension the same day, and Lorong 25's thirteen ways with the stretches of Geylang Road and Sims Avenue joining it to Aljunied Road from a third, and Lorong 25A's fifteen ways from the same extract, and Lorong 24's ten ways with Jalan Suka, Jalan Molek and Guillemard Road's two carriageways at its end from a fourth, and Lorong 24A's seven ways with Guillemard Road's pieces east of Lorong 24 and Geylang Road's three ways past it from a fifth on 30 November, and Lorong 26's eleven ways with Guillemard Road's two carriageways on to Lorong 28 from a sixth the same day, and Lorong 28's fourteen ways with Geylang Road from Lorong 30 to Lorong 26 and Guillemard Road's carriageways at its end from a seventh, and Lorong 30's seven ways with Geylang Road from Lorong 32 and Guillemard Road on to Lorong 30 from the same extract, and Geylang Road's two ways east of Lorong 32 from an eighth on 2 December, and Lorong 27's eleven ways, Lorong 27A's thirteen, the link between them and Sims Avenue's four ways from Lorong 25A to Lorong 27A from the eighth and a ninth the same day, and Lorong 29's three ways, Lorong 31's twelve and Sims Avenue's six ways past Lorong 31 from a tenth the same day, and Geylang Road's five ways on to Lorong 36 with the mouths of Lorongs 32 to 36 from an eleventh the same day, and Lorong 33's twelve ways, Lorong 35's eleven and Sims Avenue's seven ways past Lorong 35 from the eleventh and a twelfth the same day, and Lorong 32's nine ways with Guillemard Road's five ways at its end from a thirteenth the same day, and Lorong 34's ten ways from the same extract, and Lorong 36's nine ways with four of Guillemard Road's from a fourteenth the same day, and Geylang Road's six ways on to Lorong 42 with four lane mouths from a fifteenth the same day, and Lorong 40's ten ways, its branch's two, Lorong 38's four and the back lane east of Lorong 40 from the fifteenth and a sixteenth the same day, and Geylang Road's four ways on to Lorong 41 with the mouths of Lorongs 39 and 41 from a seventeenth the same day, and two more of Geylang Road's ways east of Lorong 41 from the same extract), 1194 building outlines, two alley or footway ways and one Lorong 9 access-context way. The study bounds were widened on 10 October (open question 26), to 103.87597–103.87859 E and 1.31150–1.31425 N, to take in the boundary blocks. Lorong 17 (open question 35) is taken by its own ways rather than by widening the rectangle again: its eleven new buildings and its road ways are listed by id, and the lane and its two junctions are walkable corridors (`corridors` in `map.json`). Lorong 19 (open question 42) is taken the same way: its fifteen buildings and the Geylang Road and Sims Avenue houses back to Lorong 17 (open question 43), with the lane and the Geylang Road and Sims Avenue links from Lorong 17's junctions as corridors. Under open questions 44–46 its buildings stand on authored footprints on their photographed positions. Lorong 21 (open question 47) is taken the same way: its buildings with the corners at both ends, and the Sims Avenue houses back to Lorong 19, with the lane and the Geylang Road and Sims Avenue links from Lorong 19's junctions as corridors. Its buildings stand on their source footprints for now; moving them onto their photographed positions is open questions 48–50. Lorong 14 (open question 51) is taken the same way, south from Geylang Road to the extract's edge, with its east corner block and the Geylang Road row east to Lorong 16 (Nos. 284–308); the lane is a corridor (its mouth is inside the Geylang Road corridors), and so is the forecourt of Nos. 302–308, which stand back beyond the Geylang Road corridor. Its buildings stand on their source footprints for now; the lane runs on past the extract to Guillemard Road (open question 52), and moving buildings onto their photographed positions is open questions 53 and 55–57. Lorong 16 (open question 61) is taken the same way, from Geylang Road to the extract's southern edge: its buildings with the west corner on Geylang Road (Nos. 310–314) and the terrace at the head of Westerhout Road, with the lane as a corridor whose junction lies on the Geylang Road corridor from Lorong 19 to Lorong 21. Its buildings also stand on their source footprints; the footprint and extract questions are open questions 62–68. Lorong 18 (open question 71), south of Geylang Road, is taken the same way: its buildings from Geylang Road to Westerhout Road with the corners at both ends, and the Geylang Road block back to Lorong 16 (Le Regal), with the lane from the Geylang Road centreline to the Westerhout Road centreline as a corridor and Geylang Road carried on from the Lorong 21 link to about 18 m past Lorong 18's junction. Westerhout Road's mouth and the stub south of it are road surface outside the corridor. Its buildings stand on their source footprints; moving the west side onto its photographed line is open question 73. The north side of Sims Avenue from No. 135 to No. 205 (open question 83) is taken the same way, with the mouths of the four lanes north of it kept as road and the Sims Avenue corridors carried west past No. 135 and east to Lorong 21A. It is measured from KartaView's May 2023 panoramas while Street View cannot be reached (open question 84), and its buildings are unnamed until listings can be checked. Geylang Road's south side from No. 352 to No. 364 (open question 86), held for Lorong 20 under question 71, is taken the same way and measured from the same drives, and so is Lorong 17 north of Sims Avenue (open question 87), whose four set-back industrial plots are photographed massing, Lorongs 19 and 21 north of the avenue with the road between them (open question 88), and Lorong 21A north of it (open question 89). South of the rectangle, Lorongs 6, 8, 10 and 12 and the service road between Lorongs 4 and 6 are taken the same way (open question 92), with Lorongs 6 and 8 added to the road set whole. Lorong Bachok's north row between Lorongs 19 and 21 is laid as photographed: eleven houses over its twelve outlines (open question 93). At the extract's west edge, Lorong 7's remaining plots and two north of Sims Avenue beside it are taken as massing (open question 94). From the dated extension, Lorong 20 is walked from Geylang Road to Guillemard Road (open question 81), Westerhout Road from Lorong 16 to Lorong 20 (open question 72), Lorongs 14 and 16 to Guillemard Road (open questions 52 and 62), Lorong 12's east side to Guillemard Road (open question 96), Lorong 23 from Geylang Road to Sims Avenue (open question 97), Lorong 22's west side (open question 98), Guillemard Road between Lorongs 16 and 20 (open question 100), Lorongs 4, 6 and 8 south to Guillemard Road (open question 101), Aljunied Road between Geylang Road and Lorong 23 (open question 102), Lorong 22's east side (open question 104), Lorong 25 from Geylang Road to Sims Avenue (open question 105), Lorong 25A (open question 107), Lorong 24 with Jalan Suka and Jalan Molek, Lorong 24A, Lorong 26 with Geylang Road's south side from Lorong 24A, Lorong 28, Lorong 30, and Geylang Road's north side from Lorong 25A to Lorong 32 with the south side from Lorong 30 to Lorong 32 (open question 113), Lorongs 27 and 27A from Geylang Road to Sims Avenue (open question 114), Lorongs 29 and 31 from Geylang Road to Sims Avenue (open question 115), both sides of Geylang Road from Lorongs 31 and 32 to Lorongs 35 and 36 (open question 116), Lorongs 33 and 35 from Geylang Road to Sims Avenue (open question 117), Sims Avenue's south side from No. 472 to No. 512 (open question 118), Lorong 32 from Geylang Road to Guillemard Road (open question 119), Lorong 34 from Guillemard Road to Geylang Road (open question 120), Guillemard Road's north side from Lorong 32 to Lorong 34 (open question 121), Lorong 36 with Guillemard Road on to it (open question 122), Geylang Road from Lorongs 35 and 36 to Lorongs 37 and 42 (open question 123), Lorongs 38 and 40 south of Geylang Road (open question 124), Geylang Road from Lorong 42 to No. 714 and Lorong 41 (open question 125), and Geylang Road's Nos. 716-736 with the north side east of Lorong 41 (open question 126).

This is a researched reconstruction, rather than a survey-grade digital twin. Footprints usually come from the map data, while heights, road widths, pavements, awnings, furniture and obscured architectural details may be estimated. Shan Yuan Tang uses an explicitly documented authored footprint because it is absent from the retained source map. Mongkok Dim Sum occupies an estimated corner portion of a larger mapped block. Private interiors are not reconstructed.

Named landmarks are matched deliberately to addresses, mapped features and visual references. The documentation distinguishes current sources from historical photographs, estimates from observations, and whole-building identities from upper-floor or partial-block premises. Unverified buildings are not assigned real names. Across the study area they are rebuilt from dated photographs as unnamed exteriors, with blank boards. Every footprint in the map now has a photographed exterior or photographed massing.

Detailed provenance is available in:

- [Lorong 11 reference notes](docs/lorong-11-references.md)
- [Building research queue](docs/lorong-11-building-queue.md)
- [Open questions](docs/open-questions.md)
- [Shan Yuan Tang design brief](docs/shan-yuan-tang-design-brief.md)
- [Temple-side back lane brief](docs/temple-back-alley-design-brief.md)
- [Mongkok Dim Sum design brief](docs/mongkok-dim-sum-design-brief.md)
- [Geylang Lor 9 Fresh Frog Porridge design brief](docs/lor-9-frog-porridge-design-brief.md)
- [Amrise Hotel design brief](docs/amrise-hotel-design-brief.md)
- [Thye Seng Hardware design brief](docs/thye-seng-design-brief.md)
- [Buddhist Art Centre design brief](docs/buddhist-art-centre-design-brief.md)
- [Eat First design brief](docs/eat-first-design-brief.md)
- [K Hotel 1515 design brief](docs/k-hotel-design-brief.md)
- [Sik Wai Sin frontage design brief](docs/sik-wai-sin-design-brief.md)
- [RR Motor design brief](docs/rr-motor-design-brief.md)
- [Golden Jade Restaurant design brief](docs/golden-jade-design-brief.md)
- [277 KTV design brief](docs/ktv-277-design-brief.md)
- [Eros Adult Shop design brief](docs/eros-design-brief.md)
- [Lam Clan Association design brief](docs/lam-clan-design-brief.md)
- [Hainan Lim Clan Association building design brief](docs/hainan-lim-design-brief.md)
- [Sui Yuan Ju Buddhist Society design brief](docs/sui-yuan-ju-design-brief.md)
- [Chong Min Association and Yun Teck Sian Tng design brief](docs/chong-min-design-brief.md)
- [Foo Hui Ging Xiu Centre and Siaw Lim Hood Sun Thong design brief](docs/foo-hui-design-brief.md)
- [Normal Stainless Steel and QianJing Crystal design brief](docs/sims-north-design-brief.md)
- [Fok Wai Kee Hardware design brief](docs/fok-wai-kee-design-brief.md)
- [Hong Ye Chen Interior Design design brief](docs/hong-ye-chen-design-brief.md)
- [K Group design brief](docs/k-group-design-brief.md)
- [Plus Mobile design brief](docs/plus-mobile-design-brief.md)
- [Lanna Thai Traditional Massage design brief](docs/lanna-thai-design-brief.md)
- [JiangSu Jiu Jia design brief](docs/jiangsu-design-brief.md)
- [Liu Da Ma BBQ design brief](docs/liu-da-ma-design-brief.md)
- [Muhammadiyah Islamic College design brief](docs/muhammadiyah-design-brief.md)
- [FSL EW LED Lighting design brief](docs/fsl-design-brief.md)
- [Bar @ Lorong 13 design brief](docs/bar-lorong-13-design-brief.md)
- [Chen Hing Trading design brief](docs/chen-hing-design-brief.md)
- [AiSecurityReady, No. 2 Lorong 11 design brief](docs/aisecurity-design-brief.md)
- [Mister Contracts design brief](docs/mister-contracts-design-brief.md)
- [Eng Lee Huat Hardware design brief](docs/eng-lee-huat-design-brief.md)
- [Goodwood Garments design brief](docs/goodwood-design-brief.md)
- [Tibetan Buddhist Studies Society design brief](docs/tbss-design-brief.md)
- [Zheng Li Hearty Kitchen design brief](docs/zheng-li-design-brief.md)
- [Geylang Road Nos. 255–267 design brief](docs/geylang-row-design-brief.md)
- [Geylang Lor 9 Beef Kway Teow design brief](docs/beef-kway-teow-design-brief.md)
- [Wat Dhammasatis design brief](docs/wat-dhammasatis-design-brief.md)
- [Red Dot Running Company design brief](docs/red-dot-design-brief.md)
- [Guan Keat coffeeshop design brief](docs/guan-keat-design-brief.md)
- [Ming Li's Eating House design brief](docs/ming-li-design-brief.md)
- [Hotel 81 Spring design brief](docs/hotel-81-spring-design-brief.md)
- [Public Free Clinic Society design brief](docs/pfcs-design-brief.md)
- [Cico Flooring design brief](docs/cico-design-brief.md)
- [Gems Ville design brief](docs/gems-ville-design-brief.md)
- [Lorong 13 street module design brief](docs/lorong-13-design-brief.md)
- [Lorong 11 street module brief](docs/lorong-11-street-brief.md)
- [Sims Avenue south row infill brief](docs/sims-south-brief.md)
- [ibis budget Singapore Gold design brief](docs/ibis-gold-brief.md)
- [Sims Avenue north side brief](docs/sims-north-row-brief.md)
- [Lorong 9 brief](docs/lorong-9-brief.md)
- [Geylang Road north side, west of the Lorong 9 corner](docs/geylang-north-brief.md)
- [Geylang Road south side, Nos. 218–250](docs/geylang-south-brief.md)
- [Lorong 15 brief](docs/lorong-15-brief.md)
- [Lorong 17 brief](docs/lorong-17-brief.md)
- [Lorong 19 brief](docs/lorong-19-brief.md)
- [Lorong 21 brief](docs/lorong-21-brief.md)
- [Lorong 14 brief](docs/lorong-14-brief.md)
- [Lorong 16 brief](docs/lorong-16-brief.md)
- [Lorong 18 brief](docs/lorong-18-brief.md)
- [Sims Avenue north side brief](docs/sims-avenue-north-brief.md)
- [Geylang Road Nos. 352-364 brief](docs/geylang-352-brief.md)
- [Lorong 17 north of Sims Avenue brief](docs/lorong-17-north-brief.md)
- [Lorongs 19 and 21 north of Sims Avenue brief](docs/lorong-19-21-north-brief.md)
- [Lorong 21A north of Sims Avenue brief](docs/lorong-21a-north-brief.md)
- [Lorongs 6, 8, 10 and 12 south of the study rectangle brief](docs/lorong-6-12-south-brief.md)
- [Lorong Bachok brief](docs/lorong-bachok-brief.md)
- [Lorong 7 brief](docs/lorong-7-brief.md)
- [Lorong 20 brief](docs/lorong-20-brief.md)
- [Westerhout Road brief](docs/westerhout-road-brief.md)
- [Lorongs 14 and 16 south brief](docs/lorong-14-16-south-brief.md)
- [Lorong 12 south brief](docs/lorong-12-south-brief.md)
- [Lorong 23 brief](docs/lorong-23-brief.md)
- [Lorong 22 brief](docs/lorong-22-brief.md)
- [Guillemard Road brief](docs/guillemard-road-brief.md)
- [Lorongs 4, 6 and 8 south brief](docs/south-lanes-brief.md)
- [Aljunied Road brief](docs/aljunied-road-brief.md)
- [Lorong 22 east side brief](docs/lorong-22-east-brief.md)
- [Lorong 25 brief](docs/lorong-25-brief.md)
- [Lorong 25A brief](docs/lorong-25a-brief.md)
- [Lorong 24 brief](docs/lorong-24-brief.md)
- [Lorong 24A brief](docs/lorong-24a-brief.md)
- [Lorong 26 brief](docs/lorong-26-brief.md)
- [Lorong 28 brief](docs/lorong-28-brief.md)
- [Lorong 30 brief](docs/lorong-30-brief.md)
- [Geylang Road north, Lorong 25A to Lorong 32, brief](docs/geylang-north-25a-32-brief.md)
- [Lorongs 27 and 27A brief](docs/lorong-27-brief.md)
- [Lorongs 29 and 31 brief](docs/lorong-29-brief.md)
- [Geylang Road, Lorongs 31 and 32 to Lorongs 35 and 36, brief](docs/geylang-31-36-brief.md)
- [Lorongs 33 and 35 brief](docs/lorong-33-brief.md)
- [Sims Avenue, south side, Nos. 472-512, brief](docs/sims-472-512-brief.md)
- [Lorong 32 brief](docs/lorong-32-brief.md)
- [Lorong 34 brief](docs/lorong-34-brief.md)
- [Guillemard Road, north side, Lorong 32 to Lorong 34, brief](docs/guillemard-32-34-brief.md)
- [Lorong 36 brief](docs/lorong-36-brief.md)
- [Geylang Road, Lorongs 35 and 36 to Lorongs 37 and 42, brief](docs/geylang-36-42-brief.md)
- [Lorongs 38 and 40 brief](docs/lorong-38-40-brief.md)
- [Geylang Road, Lorong 42 to No. 714 and Lorong 41, brief](docs/geylang-42-44-brief.md)
- [Geylang Road, Nos. 716-736 and east of Lorong 41, brief](docs/geylang-716-736-brief.md)

## Project structure

```text
public/              retained map data, derived map data and texture atlases
scripts/             map preparation tools
src/                 viewer, world generation and landmark models
tests/               geographic and model-assignment checks
docs/                research, provenance and modelling limitations
```

Most landmark detail is built from code-native geometry so it can be adjusted without external modelling software. A small number of façades use original reconstruction texture atlases. Reference photographs are linked in the documentation and are not distributed as project assets.

## Extending the streetscape

A useful addition begins with evidence, rather than geometry. Confirm the place name and address, match it to a source footprint where possible, inspect dated exterior references, and record uncertainty before modelling. Preserve the geographic scale and source coordinates. Keep inferred details conservative, especially when a building contains several premises or the available photograph does not show the full elevation.

New work should include its provenance notes and the narrowest useful geometry checks. A new builder module is listed in `src/builder-owners.mjs`, from which `npm run registry` writes the building lookup the viewer uses. `npm run tiles` then writes `public/tiles.json`, the index the viewer streams the map with: it builds every building headlessly in Node and records each one's tile, the review spawns, extra collision outlines and the massing shown for tiles not yet built. `npm run dev` and `npm run build` run both first, and `npm test` fails if either committed file is out of date. A builder that draws an outline the map lacks calls `world.addFootprint` rather than pushing to `world.footprints`. Run `npm test` and `npm run build`, then inspect the model from street level before committing it.

## Reuse and licensing

The project's original code and project-original assets are available under the [MIT Licence](LICENSE). They may be used, copied, modified and distributed, including for commercial work, subject to the licence terms.

The retained OpenStreetMap extract and derived map data are separately covered by the [Open Database Licence 1.0](LICENSE-DATA.md). Third-party packages retain their own licences. Linked reference photographs and external source material are not part of the distributed asset set.

## Status

The Lorong 11 study is usable as a walkable desktop render and remains under active refinement. Surrounding streets are context rather than a complete model of Geylang. Current priorities are expanding the mapped area, improving façade fidelity and documenting each addition carefully.

The earlier multiplayer game concept is on hold. Its absence from the current roadmap keeps the repository focused on the streetscape itself and leaves downstream uses open.
