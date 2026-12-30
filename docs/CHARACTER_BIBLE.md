# Nila: character bible

**The reference illustration defines how Nila looks:** [`docs/reference/nila-reference.png`](reference/nila-reference.png). Every other picture of her (new chapter art, the drawn SVG fallback) must match it, so she is clearly the same person in every chapter.

Where it is used: [`src/character/artwork.ts`](../src/character/artwork.ts) serves web-sized copies from `public/art/nila/`, and `<NilaFigure>` shows the reference wherever a chapter has no art of its own.

## Who she is, visually

A young Malayali girl in a **soft, painterly anime style**: clean warm-brown line art, gentle shading, natural human proportions.

| Feature | From the reference |
| --- | --- |
| Face | Soft oval, rounded youthful cheeks, small rounded chin. |
| Eyes | Large, rounded almond shape, **warm brown** irises (`#472c1c`) with darker pupils and bright catch-lights. A defined upper lash line with a small outer flick, and a few light lower lashes. |
| Brows | Full, natural, dark brown (`#402c21`), a soft low arch. |
| Nose | Small and soft, shaped with light shading rather than lines. |
| Mouth | A gentle closed-lip smile; peach-rose lips (`#c17455`). |
| Skin | **Warm golden tan.** Base `#d9a06f`, light `#e9b98a`, shadow `#b87a4e`, deep `#94583a`, soft warm blush `#de8a72`. Never lighten or darken it. |
| Hair | **Long, thick, voluminous, wavy-to-curly**, falling past her chest, with loose S-waves, ringlets and soft flyaways. Soft black (`#1d1815`) with warm brown highlights. **Middle part.** On her right side (viewer's left) a front section is twisted back, showing the ear. Curls fall forward over both shoulders. |
| Bindi | A small, round, deep-red bindi (`#8a362e`) between the brows. |
| Beauty mark | A small mole on her right cheek (viewer's left), beside the corner of her mouth. |
| Jewellery | Gold jhumka earrings on both ears; a thin gold chain with a small pendant. |

## The reference outfit (`kasavu`)

A Kerala-style set: a cream/ivory short-sleeved blouse (`#fdf3cc`) with gold kasavu bands on the sleeves and hem, small gold leaf motifs and an embroidered gold neckline, worn with a cream skirt with a gold border (`#cbab7a`).

Other outfits planned for chapter art: `lavenderKurti`, `blushTop` (with a cream Peter Pan collar), `midnightDress` (dotted with tiny gold stars). Keep her jewellery and bindi with every outfit unless a scene calls for otherwise.

## What can change and what can't

**Can change between chapters:** pose, expression, outfit, setting, lighting and time of day. The story's night chapters can use the lavender and midnight palette in their light.

**Never changes:** face shape, eye shape, size and colour, skin tone, the length, volume, curl type and middle part of her hair, the bindi, the beauty mark and the gold jhumkas.

## Art each chapter needs

Chapters ask for Nila by pose and outfit (set in `src/content/story.ts`). Until a picture exists for that pair, the chapter shows the reference. A chapter can also pass a specific picture to `<NilaFigure artwork={…}>`.

| Chapter | Art | Status |
| --- | --- | --- |
| 00 · Opening | `NILA_OPENING`: `public/images/nila-char.png`, a transparent cut-out of her full figure, one hand lifted to her hair, in a cream kasavu saree with a gold border and peacock-feather and flute motifs over an orange blouse | ✅ final art, shown over the painted background |
| 02 · Who She Is | `NILA_PROFILE`: `public/images/her_char/nila-profile-chudithar.png`, the same pose (hand lifted to her hair) in a soft peach chudithar with gold embroidery and a pink dupatta. The chapter's four small scenes (`mini-*.png` in the same folder) show her in a pink kurta | ✅ final art |
| 03 · Her Dreams | `public/images/study/dream-*.png`: three 16:9 scenes, not cut-outs. At her desk studying (pale blue kurta, white dupatta), teaching a class at a chalkboard (sage-green saree), and paying at a café counter (lilac kurta, white dupatta). The earlier set is in `archive/chapter-03-previous-pictures/` | ✅ final art |
| 04 · Exploring India & Beyond | `public/images/travel/travel-*.png`: four 16:9 scenes, not cut-outs. Lakshadweep beach (white floral kurta, sea-green dupatta), Kashmir lakeside (maroon kurta, cream shawl), Manali balcony (lilac cable-knit sweater), airport (denim jacket over a white kurta) | ✅ final art |
| 05 · A Partner of Equals | `public/images/she_he/`: four 16:9 scenes and one cut-out, with her partner (a young man, never named). Concert cut-out from behind (peach kurta), cooking with him (pink kurta; pink kurta and floral apron), dinner on a balcony above green hills at sunset (yellow kurta, cream dupatta), listening to him sing with a guitar over tea on a balcony at dusk (pink kurta) | ✅ final art |
| 01 onwards | not designed yet | the reference until then |

**To replace the opening art,** save a new transparent PNG over `public/images/nila-char.png` (her whole figure, about 1400 px wide or more), then run `python3 scripts/webp.py public/images/nila-char.png 720 1080 1440` and update `width`/`height` in `NILA_OPENING` if the size changed. The scene fades her out at the bottom, so the figure may be cut off at the canvas edge there. If the opening art ever fails to load, the reference picture is shown with softened edges instead.

## Brief for new illustrations

Give the image generator or illustrator the reference image as the **character reference**, and use this text:

> Soft painterly anime illustration of Nila, the same girl as in the reference image: a young Malayali girl with a soft oval face, large warm-brown eyes, a gentle smile, warm golden-tan skin, a small red bindi, a small beauty mark on her right cheek, gold jhumka earrings and a thin gold chain. Long, thick, voluminous wavy-to-curly black hair with warm brown highlights, a middle part, curls falling over both shoulders. [OUTFIT]. [POSE AND EXPRESSION]. [SETTING AND LIGHTING]. Clean warm-brown line art, gentle shading, natural human proportions, storybook finish, portrait orientation 3:4.

Avoid: a different face or eye shape, lighter or darker skin, straight hair, a side part, a missing bindi or jhumkas, oversized anime eyes, a photorealistic render.

Before adding any new picture, check it side by side with the reference against the "never changes" list.

## Adding a new illustration

1. Keep the full-size master in `docs/reference/` if you like, then export web sizes as WebP (640, 960 and 1280 px wide, 3:4) into `public/art/nila/`. `python3 scripts/webp.py <master.png> 640 960 1280` does this (it needs Pillow and keeps transparency).
2. Register it in [`src/character/artwork.ts`](../src/character/artwork.ts) under its `pose/outfit` key, with `alt` text describing what the picture actually shows and a `focus` point (CSS `object-position`) on her face. Mark transparent cut-outs with `cutout: true`.
3. Every chapter using that pose and outfit picks it up automatically.

## The drawn SVG (`<Nila>`)

`src/character/` also contains a drawn, animatable SVG Nila (it blinks, breathes and has swaying hair). It is no longer shown on the site; the illustration is used instead. Its colours, bindi and beauty mark now match the reference, but its hair still has a side part with one side tucked behind the ear, so it does not fully match yet. To compare it with the reference, run `npm run dev` and open `http://localhost:5173/?sheet`.
