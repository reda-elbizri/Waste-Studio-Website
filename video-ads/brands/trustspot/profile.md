# Brand profile — TrustSpot

Per `ai-video-ad` Step 0. Overrides the base engine for every TrustSpot build.
Status: **script stage only.** Sections 4–7 are unpinned until a build is greenlit.

## 1. Identity
- **Brand / client name:** TrustSpot
- **Product or service in one line:** Authorized Sika dealer in Kesrwan that also *applies* the material — waterproofing, tiling, PVC and aluminum works.
- **Market / audience:** Lebanon, Kesrwan/Mount Lebanon. Homeowners and building committees with water-ingress problems, plus small contractors buying material. Skews male 30–60, buys on proof, not polish.
- **Language + dialect/register:** Lebanese Arabic, spoken register (not MSA). Plain trade vocabulary — the words a m3allem uses on site. Franco/Latin transliteration is a script artifact for the voice artist only; it never appears on screen.
- **Preview URL:** none supplied.

## 2. Offer / claims source (the ONLY place figures come from)

**Source of record:** the client's three voice notes, 2026-08-28 (transcribed locally). There is no rate card, no site, no brochure. Until one exists, this section *is* the claims source.

**Facts the client actually stated — cleared for screen and narration:**
- Holds the **Sika agency in Kesrwan**
- Sika is a **Swiss, global company that makes construction materials**
- Products carried: **tile adhesive (تلزيق بلاط), waterproofing coating (بويا للعزل), grout (روبة)**, "and the rest of that"
- **They do not only sell — they also carry out the work**
- Services: **waterproofing/insulation, tiling, PVC, aluminum**, "basically everything in construction"
- **Work and materials guaranteed 10 years**
- Located **Sarba, above Sarba square, Kesrwan**
- Phones **70 / 76 / 79 – 10 74 75**; email **Trustspot.lb@gmail.com** (email confirmed on the supplied logo artwork)

**Claims BANNED until the client supplies a source — these were in the v0 draft and have been cut:**
| Cut claim | Why it's banned |
|---|---|
| "Sika since 1910" / "over a hundred years" | Client never said it. A founding date is a verifiable fact about a third party — we do not put one in a client's mouth. |
| "relied on by the biggest projects in the world" | Invented superlative about Sika's customer base. |
| "repair mortars" in the product list | Client listed adhesive, coating and grout. Adding a product line risks advertising something they don't stock. |
| "in writing, not a promise over the phone" | Client said the guarantee is 10 years. They did not say it is issued in writing. Strongest line in the ad, so it needs the strongest sourcing — unlock only on confirmation. |
| Any price, discount, turnaround time, or project count | No source of any kind. |

**Compliance notes:**
- FTC 16 CFR 465 — if a synthetic presenter is ever used, it **presents, never testifies**. No "I used them", no first-person customer experience.
- **The Sika mark is a third party's licensed asset.** TrustSpot may be described as an authorized dealer; the ad must never read as if produced by, or endorsed by, Sika. Exact permitted dealer wording is an open item (§8) and must clear before paid distribution.
- Platform AI-content labelling applies if any shot is generated.

## 3. Language traps (per this dialect/voice)
Seed list. Add a row for every re-roll a word costs.
- **Every figure → spell it out in Arabic words.** Phone digits and "10 years" are written as words in the script (`sab3in, 3ashra, arb3a w sab3in, khamse w sab3in`; `3ashar snin`). Digits get English phonetics from the TTS, and Arabic text + Latin digits reorder silently on screen.
- **`PVC` and `aluminium`** are said as loanwords in Lebanese trade speech — keep them Latin in the script and audition them; loanwords are the usual mispronunciation source.
- **`Sika`** must read *SEE-ka*, not *SIGH-ka*. Check on the first take.
- **`WhatsApp`** — audition it; if the TTS mangles it, the escape is to drop the spoken word and let the on-screen WhatsApp mark carry the CTA.
- **`Kesrwan` / `Sarba`** are proper nouns the model has likely never seen — verify both on take one.
- Keep the register 2nd-person singular masculine (`sa2fak`, `btbi3ak`) — this audience is addressed as one man on a roof, not a plural customer base.

## 4. Chosen model stack
Unpinned — script stage only. To be researched against `references/model-matrix.md` when a build is greenlit. Note in advance: the differentiator scene is **real job-site footage the client shoots**, not generated, so the video-model spend is limited to the problem-pickup shots and any CTA plate.

## 5. Visual house style
- **Look:** documentary/site-real. Hand-held, dusty, real crew, real hands. Explicitly *not* polished lifestyle stock.
- **Rejected:** smiling-family stock, glossy CGI product spins, anything that makes the work look staged. This audience discounts polish.
- **Palette:** Sika red `#D9251C`, Sika yellow `#FFC510`, black, white. Both brands already live here, so no clash.
- **Type:** Arabic in a heavy grotesque (Cairo Black / Almarai ExtraBold / Tajawal Black); Latin in a condensed bold (Barlow Condensed / Archivo Black). Exact string to pin at build time.
- **Actor/voice IDs:** none — VO only, no presenter, for v1.

## 6. Technical pins
- 1080×1920, 30fps, 9:16. Shoot 4K 16:9 with a 9:16 safe frame so a landscape reframe needs no reshoot.
- **Safe zones:** Meta covers top ~14% / bottom ~35%. **The end-card contact block must sit in the middle band** — it is the single most screenshotted frame in the film.
- Loudness −14 LUFS, peak ≤ −1 dBTP.
- Render tool: TBD at build time.
- Naming: `trustspot-<slug>-v<N>.mp4` — bump N, never overwrite.
- **Duration ceiling: 40s** (client-set). VO budget 77 words / ~35s at 2.2 w/s, leaving ~5s of non-speech. A 20s cutdown ships alongside.

## 7. Inventory
Nothing yet. Client has supplied: TrustSpot logo artwork (yellow/red/black, hard hat + gear + buildings, carries `Trustspot.lb@gmail.com` and a WhatsApp icon with `+961 70 10 74 75`), and a Sika "BUILDING TRUST" logo card.

⚠️ **The supplied logo already carries the phone number and a WhatsApp icon.** Per the traps doc, a card that states the number twice, or an engine-drawn WhatsApp mark stacking under the one baked into the logo, reads as a mistake. Decide one of two end-card treatments at build time:
- **(a)** use a cropped TrustSpot mark with no contact strip and let the engine draw the WhatsApp CTA + number, or
- **(b)** show the full supplied logo and draw **no** CTA overlay at all.

Do not do both. Same rule applies to any generated CTA b-roll: prompt it with **no** WhatsApp icon in frame and put the engine's mark on a neutral plate.

## 8. Outstanding / open decisions
1. **Exact address line** — "صربا، فوق ساحة صربا، كسروان". Building name or landmark to add?
2. **Phone numbers** — script is built on 70 / 76 / 79 – 10 74 75; supplied logo carries only 70 10 74 75. Show all three or just the one? The VO currently speaks only the 70 number.
3. **Guarantee scope** — blanket 10 years, or waterproofing scope only? And is it issued in writing (unlocks the cut line)?
4. **Sika dealer wording** + written permission to use the Sika mark in paid media.
5. **Product list** — anything to add or cut from adhesive / coating / grout.
6. **Site access** — which live sites can be filmed, and do the owners consent to appearing in an ad.
7. **Transcription confidence** — the address and the 76/79 prefixes came off dictated voice notes via a local speech model. Confirm by ear before the shoot.
