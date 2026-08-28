# Brand profile — Maison d'Or

Per `ai-video-ad` Step 0. Status: **script stage only.** Sections 4 and 6 unpinned until a build is greenlit.

## 1. Identity
- **Brand / client name:** Maison d'Or
- **Product or service in one line:** Artificial flowers, artificial trees, planters and home items — décor that never wilts, starting at $2.
- **Market / audience:** Lebanon. Homemakers and gift-buyers decorating on a budget; small offices and salons buying greenery that needs no upkeep. Price-led, taste-conscious.
- **Language + dialect/register:** Lebanese Arabic, warm and domestic. Softer and lighter than the TrustSpot register — this is a shop you browse, not a trade you hire.
- **Preview URL:** none supplied.

## 2. Offer / claims source (the ONLY place figures come from)

**Source of record:** the client's three voice notes + one shop walkthrough video, 2026-08-28 (audio transcribed locally). No rate card or site.

**Facts the client stated — cleared for screen and narration:**
- Sells **artificial flowers, artificial trees, and home items (أدوات منزلية)**
- **Prices start at $2** ("ابتداءً من اتنين دولار" — spoken as a word, unambiguous)
- **The largest tree is $150**
- **Slogan: «جربونا، ما بتخسروا»** — "Try us, you won't lose." The client asked specifically that this be emphasized.
- Shop interior as shown in the supplied video: shelved artificial arrangements, woven baskets, white fluted ceramic pots, coloured plastic planters, Maison d'Or branded pot labels. Visible shelf tags at $3 and $10 corroborate the low entry price.

**Claims BANNED until sourced:**
- **Any address or location.** The client names one in the voice note but the transcription is not reliable enough to print — see §7.1. Do not put a town on screen until confirmed.
- **Any phone number, WhatsApp number, or handle.** None was supplied. Per the engine traps: a contact you never saw is not deliverable text. Show no contact rather than a guessed one.
- Any claim about real/fresh flowers, delivery, hours, stock levels, or gift wrapping.
- Any figure other than the $2 entry and the $150 top tree.

**Compliance notes:**
- The product is **artificial** and the ad must never imply otherwise. The script leans into this as the benefit ("doesn't wilt"), which is both the honest framing and the stronger one.
- FTC 16 CFR 465 — a synthetic presenter, if ever used, presents and never testifies.
- Platform AI-content labelling applies to any generated shot.

## 3. Language traps
- **Spell figures out in Arabic words for TTS.** `dollarein` (دولارين) and `miyye w khamsin` (مية وخمسين), never digits. Digits get English phonetics, and Arabic text with Latin digits reorders silently on screen.
- **`Maison d'Or` is French inside an Arabic VO** — the highest-risk word in the script. Audition it first; Lebanese speakers say *meh-ZON DOR*. If the TTS mangles it, the escape is to let the on-screen logo carry the name and cut the spoken signoff.
- **`stina3i` (اصطناعي)** — the ص/ط cluster is a common TTS stumble. Check take one.
- Register is 2nd-person singular (`btishtri`, `baytak`) for the body, switching to plural for the slogan (`jarrbouna, ma btikhsaro`) because that is the client's own wording and must not be altered.

## 4. Chosen model stack
Unpinned. Note: the client supplied real shop footage, so b-roll spend should be near zero — see §7.

## 5. Visual house style
- **Look:** bright, clean, domestic. Soft daylight, shallow depth of field, slow moves. The opposite of the TrustSpot build.
- **Palette:** brand gold `#C9A227`-ish from the logo, warm cream/off-white ground, black serif. Grade the shop footage warm and lift the shadows — the supplied video is dim under a dark red ceiling.
- **Type:** the logo is a classical serif, so titles in a high-contrast serif (Playfair Display / Cormorant) for Latin, and a light-to-regular Arabic serif or humanist (Amiri / Frank Ruhl / Almarai Regular). **Do not use the heavy grotesque from the TrustSpot build** — wrong brand entirely.
- **The brand tension to hold:** the identity reads luxury (gold, serif, "Maison d'Or") while the offer is value ($2). Resolve it as *affordable elegance* — make the shop look beautiful and let the price be the surprise. Never make it look cheap, and never make it look unaffordable.

## 6. Technical pins
- 1080×1920, 30fps, 9:16. −14 LUFS, peak ≤ −1 dBTP.
- Safe zones: Meta covers top ~14% / bottom ~35%. Price supers and the slogan must sit in the middle band.
- **Duration: ~30s** (56 words / ~25.5s speech at 2.2 w/s + ~4s non-speech). Shorter than the TrustSpot 40s on purpose — see the script's note.
- Naming: `maisondor-<slug>-v<N>.mp4` — bump N, never overwrite.

## 7. Inventory
- **Logo:** supplied (gold "M" with sun motif above a serif MAISON D'OR wordmark, on cream). Carries **no** contact details — so unlike the TrustSpot logo there is no double-CTA collision risk here.
- **Shop walkthrough video:** 10.2s, **478×850**, 30fps, single continuous handheld pan across the shelves.

⚠️ **The supplied footage is 478×850 — well under the 1080×1920 deliverable.** Upscaling it ~2.3× to fill frame will look soft next to any crisp graphic. Three options, best first:
1. **Ask the client to reshoot** on a phone at 1080p or 4K vertical. Cheapest and best; it is a 10-second pan in their own shop.
2. Use it small — inside a framed card or a split layout — so it is never asked to fill the frame.
3. Topaz upscale as a last resort, accepting softness.

The footage is also **one continuous handheld pan**, so it yields roughly one usable move, not the 6–8 distinct shots a 30s cut wants. A reshoot list is in the script doc.

## 8. Outstanding / open decisions
1. **Address** — the client names a location in the voice note; the local speech model could not resolve it with confidence. **Confirm by ear before anything goes on screen.**
2. **Contact** — no phone, WhatsApp or Instagram handle supplied. The end card currently has a contact slot with nothing in it. Needed before the ad can run.
3. **Is $2 the true entry price** across the range, or specific to one line? Shelf tags in the video show $3 and $10.
4. **Is the $150 tree in stock** and photographable? It is the top of the range and the natural hero shot.
5. **Reshoot** — see §7. Will the client shoot the list?
6. **Delivery / gift wrapping** — not mentioned. If offered, it is a strong addition to a flower ad and should be sourced.
