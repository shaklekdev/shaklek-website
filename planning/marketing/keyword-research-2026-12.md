# Keyword research — December 2026

Collected 2026-12-06. **Every keyword below was observed, not invented.** Each is
tagged with where it came from. **No search volumes are given: there is no
Keyword Planner access yet, so every term's volume is UNVERIFIED** and must be
checked in Google Ads Keyword Planner (location: UAE, languages: English +
Arabic) before any budget goes on it. Autocomplete proves a query is typed by
*someone*, not that enough people type it.

## Method and its limits

| Source | What it is | Limits |
|---|---|---|
| **AC** | Google autocomplete, `suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=ae&q=<seed>`; Arabic with `hl=ar&gl=ae`. ~190 requests, 1s apart, none blocked. Request IP geolocated to AE. | Tested `gl` on "abaya": `ae` returns "abaya mall mirdif / ajman / dubai", `us` and `gb` do not, so the UAE localisation is real. But many UAE suggestions still carry "uk", "pakistan", "india" (UAE's expat mix, or global bleed: can't tell which). Order of suggestions ≈ popularity, not a volume. |
| **WS** | Web search on the top narrow terms, plus the competitors' own pages (WebFetch). | The search tool is **US-located**, so it shows what ranks *globally*, not the UAE SERP. Real UAE rankings unverified: check in a UAE browser (incognito) or Search Console once data exists. |
| **Site** | `website/src/data/blog.ts`, `website/src/app/design/[slug]/page.tsx` | — |

Notation: `AC: <seed>` = the keyword appeared as a suggestion for that seed.
`AC-ar` = Arabic autocomplete. `WS: <url>` = seen on that page.

## What already exists on our side

- Journal (do not duplicate): `what-to-wear-under-an-open-abaya`,
  `how-much-does-an-abaya-cost-in-dubai`, `what-to-wear-dubai-summer-fabric`,
  `nobody-is-a-medium`.
- Product page title = `item.name` only (e.g. "Open Abaya"). Description =
  `{name}. {descriptor}. Made to order in your measurements, from AED {price}. Choose the colour, cut and length…`
  **The title carries no "linen", no "Dubai/UAE", no "women's"** — the three
  modifiers that appear in nearly every narrow autocomplete below. That is a
  finding, not a change made.

---

## Per product

Primary = narrow, someone already shopping for it. Wide = problem/occasion
queries where made-to-measure answers the need.

### Oversized Shirt (AED 549)
| Type | Keyword | Source |
|---|---|---|
| Primary | oversized linen shirt women | AC: oversized linen shirt women |
| Primary | linen shirt women oversized / white linen shirt womens oversized | AC: linen shirt women ; AC: white linen shirt women |
| Primary | linen shirts dubai / linen top dubai | AC: linen blouse dubai |
| Primary | linen shirts uae | AC: linen clothes uae |
| Primary | قميص كتان نسائي (طويل / ابيض) | AC-ar: قميص كتان نسائي |
| Wide | how to wear a white linen shirt ladies | AC: linen shirt women dubai |
| Wide | oversized linen shirt women plus size | AC: oversized linen shirt women |
| Wide | breathable shirts for hot weather women | AC: breathable clothes for hot weather |

### Peplum Blouse (AED 549)
| Type | Keyword | Source |
|---|---|---|
| Primary | peplum blouses for women | AC: peplum blouse |
| Primary | peplum blouse long sleeve | AC: peplum blouse |
| Primary | linen blouse dubai (seed itself returned suggestions, i.e. typed) | AC: linen blouse dubai |
| Wide | modest workwear tops | AC: modest workwear |
| Wide | shirts for hot weather women | AC: clothes for hot weather women |

Note: "peplum blouse" autocomplete is dominated by **saree / lehenga** (South
Asian blouse) intent. Use only with "linen" or "women" and add the negatives below.
No linen-specific peplum suggestion was observed.

### Wrap Top (AED 549)
| Type | Keyword | Source |
|---|---|---|
| Primary | wrap linen top women | AC: wrap top linen |
| Primary | wrap top linen long sleeve | AC: wrap top linen |
| Primary | wrap blouse linen / white wrap top linen | AC: wrap top linen |
| Primary | wrap top linen set | AC: wrap top linen |
| Wide | modest linen top | AC: modest linen |
| Wide | modest summer outfits women | AC: modest summer outfits |

### Tie-Waist Shirt (AED 549)
| Type | Keyword | Source |
|---|---|---|
| Primary | tie waist shirt women | AC: tie waist shirt |
| Primary | tie waist shirt white / long sleeve | AC: tie waist shirt |
| Primary | tie waist shirt co ord | AC: tie waist shirt |
| Wide | work clothes for hot weather women | AC: clothes for hot weather women |
| Wide | modest workwear women | AC: modest workwear |

Note: "tie waist shirt **dress**" leads this seed — that is a different product.

### Relaxed (wide-leg) Trousers (AED 619)
| Type | Keyword | Source |
|---|---|---|
| Primary | wide leg linen trousers women | AC: wide leg linen trousers |
| Primary | linen pants women dubai | AC: linen trousers women dubai |
| Primary | wide leg linen pants women (petite / tall / plus size) | AC: wide leg linen pants women |
| Primary | بنطلون كتان نسائي واسع | AC-ar: بنطلون كتان نسائي |
| Wide | wide leg linen trousers petite / linen trousers petite length | AC: wide leg linen trousers ; AC: linen trousers petite |
| Wide | long linen pants for tall women | AC: long trousers for tall women |
| Wide | can you wear linen pants to work | AC: linen trousers women dubai |
| Wide | breathable pants for hot weather women | AC: breathable clothes for hot weather |

Competitors seen ranking (WS: "linen trousers women dubai"): Mango AE, Massimo
Dutti AE, Zara Home AE, Centrepoint, Splash, Namshi (H&M), Bloomingdale's AE.
All mass retail; none made-to-measure.

### Cuffed Trousers (AED 619)
| Type | Keyword | Source |
|---|---|---|
| Primary | cuffed trousers womens | AC: cuffed trousers women |
| Primary | cuffed pants women / cuff pants women | AC: cuffed trousers women |
| Primary | cuffed trousers womens petite | AC: cuffed trousers women |
| Wide | trousers too long / pants too long how to fix | AC: trousers too long ; AC: pants too long |
| Wide | how to hem trousers without cutting | AC: how to hem trousers |

### Pleated Trousers (AED 619)
| Type | Keyword | Source |
|---|---|---|
| Primary | pleated trousers women | AC (seed returned suggestions) |
| Primary | pleated trousers women petite | AC: pleated trousers women |
| Primary | pleated trousers women outfit | AC: pleated trousers women |
| Wide | can you wear linen pants to work / how to wear linen pants to work | AC: linen pants women uae |
| Wide | office wear for women in uae | AC: office wear women dubai |

Competitor: Mango AE "Linen-blend pleated trousers" (WS).

### Cargo Trousers (AED 619)
| Type | Keyword | Source |
|---|---|---|
| Primary | linen cargo trousers womens | AC: linen cargo pants women |
| Primary | linen cargo pants women white / black | AC: linen cargo pants women |
| Primary | linen cargo pants women's with pockets | AC: linen cargo pants women |
| Primary | cargo pants women dubai | AC: cargo trousers women dubai |
| Wide | linen cargo pants women petite | AC: linen cargo pants women |
| Wide | cargo pants length | AC: cargo trousers women dubai |

### Slip Dress (AED 849)
| Type | Keyword | Source |
|---|---|---|
| Primary | linen slip dress (maxi / midi) | AC: linen slip dress |
| Primary | linen slip dress white / black | AC: linen slip dress |
| Primary | linen dresses dubai / white linen dress dubai / pure linen dresses dubai | AC: linen dress dubai ; AC: linen clothing dubai |
| Primary | linen abaya slip dress / linen under abaya dress | AC: linen abaya d / s / u |
| Wide | linen under abaya | AC: linen abaya u (overlaps existing article `what-to-wear-under-an-open-abaya`) |
| Wide | breathable dresses for hot weather | AC: breathable clothes for hot weather |

### Buttoned Dress (AED 849)
| Type | Keyword | Source |
|---|---|---|
| Primary | button down linen dress (with sleeves / midi / maxi) | AC: button down linen dress |
| Primary | linen shirt dress women (long sleeve / midi) | AC: linen shirt dress women |
| Primary | long sleeve linen dress maxi | AC: long sleeve linen dress |
| Primary | فستان كتان طويل / فستان كتان محجبات | AC-ar: فستان كتان |
| Wide | modest linen dress with sleeves / modest linen maxi dress | AC: modest linen dress ; AC: modest linen |
| Wide | linen shirt dress women petite | AC: linen shirt dress women |
| Wide | modest dresses uae / modest dresses dubai | AC: modest clothing uae ; AC: modest clothing dubai |

### Open Abaya (AED 999, with shayla)
| Type | Keyword | Source |
|---|---|---|
| Primary | linen abaya dubai | AC: linen abaya (1st suggestion) ; WS ranks: musedubai.com, basicabaya.com blog, centrepointstores.com |
| Primary | linen abaya open / linen open abaya (white / beige / set) | AC: linen abaya ; AC: linen abaya o |
| Primary | linen abaya uae / linen abaya abu dhabi | AC: linen abaya u / a |
| Primary | open abaya for women / open abaya set | AC: open abaya |
| Primary | عباية كتان / عبايات كتان صيفية | AC-ar: عباية كتان ; عبايات كتان |
| Primary | linen abaya with hijab | AC: linen abaya h / w |
| Wide | linen abaya for summer / summer abaya open | AC: linen abaya ; AC: summer abaya |
| Wide | best abaya material for hot weather / breathable abaya | AC: abaya for hot weather ; AC: breathable abaya |
| Wide | عباية صيفية باردة (cool summer abaya) | AC-ar: عباية صيفية |
| Wide | petite open abaya / tall linen abaya / plus size abaya dubai | AC: petite abaya ; AC: linen abaya t ; AC: plus size abaya |

### Buttoned Abaya (AED 999, with shayla)
| Type | Keyword | Source |
|---|---|---|
| Primary | linen abaya with buttons | AC: linen abaya w |
| Primary | button abaya for women / button front abaya | AC: button abaya |
| Primary | open abaya with buttons | AC: open abaya |
| Primary | linen closed abaya with pockets / linen abaya with pockets | AC: linen abaya c / w |
| Primary | عباية بأزرار / عباية بازرار امامية | AC-ar: عباية بأزرار |
| Wide | abaya for working women / professional abaya for work / smart abaya for work | AC: abaya for work |
| Wide | عباية دوام رسمية / عباية دوام عملية (formal / practical work abaya) | AC-ar: عباية دوام |
| Wide | workwear modest abaya for women | AC: modest workwear |

### Brand-level / made-to-measure (all products)
| Keyword | Source |
|---|---|
| custom made abaya dubai | AC: custom abaya dubai ; AC: tailor made abaya dubai |
| made to order abaya | AC: made to measure abaya |
| custom made clothes dubai / tailor made clothes dubai / custom made dresses dubai | AC: custom made clothes dubai |
| custom dress tailor dubai / dress maker dubai | AC: dress tailor dubai |
| custom made trousers women / custom tailored trousers women / made to order pants women | AC: custom trousers women ; AC: made to measure trousers women |
| linen clothing dubai / linen clothes women dubai / linen clothing store dubai | AC: linen clothing dubai |
| linen wear dubai / linen outfits dubai | AC: linen dress dubai |
| modest clothing brands uae / modest wear dubai | AC: modest clothing uae ; dubai |
| sustainable clothing brands dubai / organic clothing dubai | AC: sustainable clothing dubai |
| ملابس كتان نسائي / ملابس كتان طبيعي / ملابس كتان ١٠٠ | AC-ar: ملابس كتان |
| home alteration service dubai | AC: home tailor service dubai |
| أفضل خياط نسائي في دبي (best women's tailor in Dubai) | AC-ar: خياط نسائي دبي |

---

## Wide themes: "didn't know made-to-measure was an option" (journal candidates)

None of these duplicates an existing article. Each is a cluster of observed
queries; the article answers the question and shows made-to-measure as the
permanent fix.

| # | Theme | Observed queries | Source |
|---|---|---|---|
| 1 | **Trousers too long (petite)** | trousers too long quick fix · pants too long how to fix · pants too long what to do · pants too long how to hem · linen trousers petite length · cuffed trousers womens petite | AC: trousers too long ; pants too long ; linen trousers petite |
| 2 | **Trousers too short / tall women** | trousers for tall women · long linen pants for tall women · extra long trousers for tall women · tall linen abaya | AC: trousers for tall women ; long trousers for tall women ; linen abaya t |
| 3 | **Crotch / rise wrong** | trousers too long crotch · pants too long in the crotch | AC: trousers too long ; pants too long |
| 4 | **Abaya for the heat** | best abaya material for hot weather · abaya for hot summer · breathable abaya for summer · lightweight breathable abaya · عباية صيفية باردة | AC: abaya for hot weather ; breathable abaya ; AC-ar |
| 5 | **Abaya for work** | abaya for working women · professional abaya for work · smart abaya for work · عباية دوام رسمية | AC: abaya for work ; AC-ar: عباية دوام |
| 6 | **Linen to the office** | can you wear linen pants to work · how to wear linen pants to work · work clothes for hot weather women · office wear for women in uae · dubai office dress code | AC: linen trousers women dubai ; clothes for hot weather women ; office wear women dubai |
| 7 | **Why don't clothes fit me** | why don't any clothes fit me · clothes that fit my body type · clothes that fit pear shaped body · why do clothes fit me weird | AC: why don't clothes fit me ; clothes that fit (partly covered by `nobody-is-a-medium` — extend, don't duplicate) |
| 8 | **Modest summer outfits** | modest summer outfits casual / hijab / plus size · modest linen outfits for women · modest linen co ord sets | AC: modest summer outfits ; modest linen |
| 9 | **Petite / plus-size abaya** | petite abaya · petite open abaya · plus size abaya dubai · linen abaya plus size | AC: petite abaya ; plus size abaya ; linen abaya p |
| 10 | **What to wear to work in Dubai (women)** | what do women wear to work in dubai · how to dress as a woman in dubai | AC: what to wear to work in dubai ; dubai summer outfits women (close to existing summer-fabric article — angle on work, not fabric) |

WS check on theme 4 ("best abaya material for hot weather"): ranked pages are
retailer blogs (eastessence.com, basicabaya.com, kabayarefashion.com,
yallaworldx.com, amanis.co.uk). No UAE made-to-measure brand among them.

---

## Negatives for Google Ads (observed in autocomplete around our seeds)

| Negative | Why (observed suggestion) |
|---|---|
| men, mens, male, رجالي | "linen shirts dubai men", "عباية كتان رجالي" |
| kids, girls, baby, doll, bitty baby, build a bear, american girl | "linen abaya for kids", "clothes that fit bitty baby" |
| saree, lehenga, pakistan, india, myntra, meesho | "peplum blouse with saree", "linen abaya pakistan" |
| uk, australia, canada, nz, usa | country variants in nearly every seed |
| zara, h&m, m&s, uniqlo, next, primark, shein, temu, amazon, aliexpress, etsy | retailer-named suggestions |
| cheap, sale, wholesale, under 100 | "cheap abaya online uae under 100", "linen abaya wholesale" |
| pattern, fabric, material (if not paired with "abaya"), sewing | "linen slip dress pattern", "linen abaya fabric" |
| how to hem, hemming tape, wonderweb, hair tie, hack, diy, meme, gif, reddit | "pants too long hair tie", "trousers too long hack tiktok" |
| curtains, napkins, sheets, duvet, tablecloth, bedding, shades, closet, hotel linen | "custom linen curtains", "burgundy linen napkins", "linen shop dubai" (homeware) |
| salary, job, jobs, manufacturing companies, manufacturers | "tailor salary in dubai", "dubai clothing manufacturing companies" |
| suit, suits (in made-to-measure campaigns) | "custom suits dubai", "made to measure shirts dubai" (men's tailoring) |
| hajj, umrah, prayer | "linen abaya for umrah", "breathable abaya for hajj" (different occasion; review before adding — could be a later campaign) |
| meaning, what is | "linen pants meaning", "what is abaya" |
| bridal, wedding, evening, gown | "custom made wedding dress dubai", "plus size evening dresses dubai" |
| desert safari, dubai run | "what to wear in dubai desert safari" |

---

## Competitors: titles and words they use

| Brand | Observed title / headline | Words they lean on | Source |
|---|---|---|---|
| **SoulSimple** | "SoulSimple Linen Clothing Brand in Dubai – SoulSimple.ae" | linen, Dubai, made to order, "ready in 5-7 working days", linen sets | WebFetch soulsimple.ae |
| **Sustainably U** | "Sustainably U \| Slow Luxury Womenswear Made in Dubai" | Italian linen, made in Dubai/UAE, slow luxury, workwear, abayas + over shirts, lifetime repair | WebFetch sustainablyu.com |
| **CAS Abaya** | "Abaya Store Online in Dubai UAE – CAS Abaya" | shop by fabric (incl. Linen), Home Service, custom measurements upload, 10-12 business days | WebFetch casbasics.com ; WS casbasics.com product pages |
| **Hanayen** | "Best Abaya Designs in Dubai \| Women's Abayas UAE \| Abayas Dubai Online" | abaya, sheila, "Leading Online Abaya Shop in Dubai", modest women's clothing | WebFetch hanayen.com |
| **Basic Abaya** (blog) | "Linen Abayas: Features, Latest Trend, and Where to Buy" | linen abaya dress, linen summer abaya Dubai, breathable, question H3s | WebFetch basicabaya.com blog |
| Muse Dubai | product pages "… Linen Abaya" ranking for "linen abaya dubai" | linen abaya | WS |
| Mango / Massimo Dutti AE | category "Women's Linen Clothing" | linen, 100% linen | WS |

**Pattern:** every competitor title puts **product + linen + Dubai/UAE** in the
`<title>`. Ours puts only the product name. Made-to-measure is a *claim* on
competitor pages (CAS, SoulSimple) but not in any title observed.

---

## Could not verify

- **Search volumes, CPCs, competition** — none. Keyword Planner required.
- **Linatelier** and **TAL** — not found. `linatelier.com` is a French furniture
  site (L'INATELIER). Need the exact domain or Instagram handle from the founder.
- **Actual UAE SERP order** — the web-search tool is US-located. The competitor
  list above is what ranks in that index, not necessarily in the UAE.
- Meta descriptions of competitor pages — not exposed by the fetch tool; titles
  only. Direct `curl` hit a bot check ("Verifying your connection…") on most.
- Arabic seeds with few results (ملابس صيفية محتشمة, خياطة عبايات دبي) returned
  nothing — low use *in autocomplete*, not proof of zero searches.
- Whether "uk / pakistan / india" suggestions under `gl=ae` reflect UAE
  residents or global bleed.

## Skirt (added 2026-12-09, for the Zip Skirt)

AC, hl=en gl=ae, 13 seeds. Volumes UNVERIFIED as above.
- `linen skirt` → linen skirt midi, linen skirt maxi, linen skirts for women, linen skirt set
- `linen skirt dubai` → only itself (no UAE-specific tail)
- `linen skirt women` → … midi, maxi, long, white, black, knee length
- `linen midi skirt` / `linen maxi skirt` → … for women, white, black, set
- `front slit skirt` → … for women, midi, long, outfit; `skirt with slit` → … in front
- `front zip skirt` → zip front skirt women's, front zip midi skirt; `zip skirt` → … for women, midi, long
- `column skirt` → column skirt midi, column skirt maxi
- `midi skirt dubai`, `maxi skirt dubai` → mostly dresses; `long skirt dubai` appears
Narrow first: "linen midi skirt", "linen maxi skirt", "linen skirt" + women; differentiator words people type: "front slit", "front zip", "column".
