# Creekside Haven — apartment marketing site

Marketing website for **Creekside Haven**, an apartment community in **Montgomery, Texas**.
The site's job is leasing: get a visitor to a tour request or an application in as few clicks
as possible, while presenting the property professionally.

Positioning it leads with: **usable square footage** (715 and 975 SF, with a separate dining
room), a **Montgomery ISD** address, **value** for the money, and
**convenience** — the H-E-B and Kroger Marketplace, historic downtown Montgomery, and easy
ingress/egress toward Conroe, The Woodlands and I-45.

The community is **existing and occupied — not new construction and not pre-leasing**. Keep
copy edits consistent with that: homes come available as they turn, so the site says "now
leasing" and points people to the leasing office for current availability.

It is a fast, dependency-free static site (plain HTML/CSS/JS, no build step, no frameworks).
The site lives at the repository root, so any static host can publish it as-is.

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Home — hero, why-here pillars, floor plan preview, amenities, neighborhood, gallery, leasing steps, FAQ |
| `floor-plans.html` | All six plans with schematics, specs, pricing, filter by bedroom count |
| `gallery.html` | Filterable gallery (interiors / amenities / community / neighborhood) with lightbox |
| `neighborhood.html` | Montgomery: shopping, schools, downtown, Lake Conroe, drive-time table |
| `contact.html` | Primary conversion page — tour request form, office info, hours, directions |
| `apply.html` | Application steps, what to bring, fees & deposits, resident selection, FAQ |

Shared assets: `css/site.css`, `js/site.js`, `assets/favicon.svg`, plus `robots.txt` and `sitemap.xml`.

## Run locally

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Before this goes live — placeholder content to replace

Everything below is **placeholder** and must be confirmed with the owner/management company.
Each value appears in several files, so search-and-replace across the repository.

| What | Placeholder currently in the site | Where |
| --- | --- | --- |
| Phone | `(970) 620-2093` — supplied by the property | see "The phone number" below |
| Email | `Thpmservice@gmail.com` — the leasing address shown on the site | footer on all six pages, `contact.html`, `apply.html`, the JSON-LD `email` |
| Domain | `https://creeksidehavenapts.com` — the real one, supplied by the property | `<link rel="canonical">`, `og:url`, `og:image`, `robots.txt`, `sitemap.xml`, the JSON-LD `url` |
| Rents | **1BR $1,100 on 2026-12-07, then $900 and $950 on 2026-12-22; 2BR $1,250 to $1,200 on 2026-12-22** &mdash; $950 (1BR) / $1,200 (2BR) starting, supplied by the property | `floor-plans.html`, `index.html` plan cards |
| Drive times | **ACCEPTED 2026-10-27** &mdash; seven figures, 5 min H-E-B through 25 min The Woodlands. Never driven or checked against a routing service, but reviewed by the property and judged close enough. Every place they appear is hedged &mdash; "approximate", "about", "vary with traffic" &mdash; so they are presented as estimates, which is what they are. | `index.html`, `neighborhood.html` |
| Fees & deposits | **RESOLVED** &mdash; $750 deposit and $45 application fee, both from the property. **There is no administrative fee.** The $150 line was invented in the first commit and is gone for good: do not restore it, and do not add one if a future template or listing site suggests the field should be filled. | `apply.html` |
| Income criteria | **RESOLVED 2026-11-18** &mdash; three times the rent is correct and stays. The property has no stated guarantor policy, so both the guarantor card and the guarantor mention in the credit FAQ were removed; the site is silent on it, as the property is. | `apply.html` |
| Photography | every interior in the gallery is a photograph; only the two neighborhood tiles are drawn there, and the home page strip still uses the kitchen and bedroom illustrations | `gallery.html`, `index.html` |

### What the photographs confirmed

A property photograph and the surveyed site plan pinned down several facts that had been
guesses:

- **Address: 254–282 Plez Morgan Dr, Montgomery, TX 77356** — from the entrance monument sign
  and the site plan, replacing the single-unit address taken off a floor plan sheet.
- **48 homes in 8 three-story buildings**, units A–F in each (254, 258, 262, 266, 270, 274,
  278, 282). The community map on `gallery.html` is that site plan, as supplied: `assets/site-plan.webp`, 1536×1024.
- **Perimeter fencing** — iron fencing runs the boundary and is visible in the photograph.
  **The community is fenced, not gated.** The owner confirmed this on 2026-11-20. "Gated" is a
  specific claim renters pay a premium for and shop on, so nothing on the site, in the ads or in
  any listing may say it, whatever the drive hardware looks like in a photograph.
- **The brand mark** is the community seal — a heron standing in cattails over water inside a
  double ring — redrawn as inline SVG to the composition of the official logo, and used in the
  header, the footer and the favicon.
- **The buildings** are three stories &mdash; **corrected 2026-12-08**, having been recorded as
  two in twelve places across the site, the listing sheet, the ads file and this README. The
  exterior photograph is the evidence: three rows of windows and three balcony levels. Sage-green
  siding, dark gable roofs, stone wainscot and exterior stairs; the hero and exterior
  illustrations now match.
- **"Under new management"** — from the banner on the building, now in the hero.

### Community amenities

The only confirmed community amenities are **covered parking** and **perimeter fencing**.
An earlier draft of this site advertised a pool, fitness center, clubhouse, coworking lounge, dog park, pet spa, grilling
pavilion, package lockers, detached garages, gated entry, EV charging and a playground — none
of which were verified, and all of which have been removed. If the property has more than
covered parking, add it to `COMMUNITY_AMENITIES`-style lists on `index.html` (the "What you
get" section), the gallery, and the JSON-LD in `index.html`.

### What is real

The **floor plans are the property's own rendered plan sheets**, supplied by the property and
branded Creekside Haven — not schematics drawn here. The square footages are the property's
official figures: **715 SF** for the one-bedroom and **975 SF** for the two-bedroom. The plans
are named the way the sheets name them, **1 Bedroom** and **2 Bedroom**; there are no invented
marketing names.

The current sheets label only the bedrooms with dimensions; the earlier revision labelled every
room. **Nothing on the site should quote a dimension the sheet does not print** — the card
bullets and the `alt` text are written to match whatever the current render shows, and they need
re-checking whenever a new render lands. Closet sizes in particular were dropped by the property,
so the site no longer cites them.

Two things worth double-checking with the source of truth rather than assuming:

- **School zoning.** The property supplied the campuses: Montgomery Elementary, Montgomery
  Junior High and Montgomery High School. They are named in the ISD callout and the school FAQ
  on `neighborhood.html`, each time alongside the statement that assignments are the district's
  to make and can change year to year. Keep that caveat attached wherever a campus is named,
  and re-check the zoning against Montgomery ISD each year before it is relied on.
- **Drive times and retail.** Verify the H-E-B and Kroger Marketplace locations and the
  posted drive times before launch; they are labeled "approximate" on the page.
- **Pet policy.** The site says pets are considered subject to management's fees, weight
  limits and breed restrictions, and asks people to check the current policy before applying.
  Replace that with the real policy once you have it in writing.

## No leasing office

There is no onsite leasing staff, so **nothing on the site states staffed office hours**. The
footer's Leasing column and the contact page's "Scheduling a visit" card both say tours are by
appointment and ask people to make contact; 24/7 maintenance is stated separately because it is
a real service, not an office hour. If a staffed schedule ever exists, those are the two places
to put it, and the JSON-LD has no `openingHours` to keep in step.

## The domain

`creeksidehavenapts.com`. It appears in 26 places &mdash; a canonical and an `og:url` and an
`og:image` on each of the six pages, the JSON-LD `url`, six `<loc>` entries in `sitemap.xml`
and the `Sitemap:` line in `robots.txt`. They are absolute URLs, so they all have to be
changed together; a grep for the bare host finds every one.

It is written **without `www`**, which is the form the property gave. A canonical has to name
the host that actually answers: if the site settles on `www.creeksidehavenapts.com` and
redirects the apex to it, every one of those 26 needs the `www` put back, or the canonicals
point at a redirect and search engines have to guess.

There is **no `CNAME` file in the repo.** The custom domain is therefore set in Settings &rarr;
Pages rather than in the tree. That works, but it means the domain is not in version control:
check before assuming a deploy carries it.

The email shown on the site is `Thpmservice@gmail.com`, which is real but is not on this domain.
A branded `leasing@creeksidehavenapts.com`, forwarded to whoever should receive it, is the
thing to set up: the site then shows an address that matches the site, and changing who reads
it is a forwarding rule rather than 16 edits across six pages.

## The phone number

`(970) 620-2093`, set in `build.py` as `PHONE` with `PHONE_HREF = "+19706202093"` &mdash; `tel:`
wants the digits and nothing else. It is a non-Texas area code; that is what was supplied.

Setting those two constants is the whole switch. Every place that shows the number renders only
when `PHONE` is truthy, so setting both back to `None` takes it off the site again without
touching any markup:

1. The header, as a `nav-phone` link before the Apply button, on all six pages. It is hidden with
   the rest of the nav below 960px and appears inside the mobile menu.
2. The footer "Contact" list, between the address and the email line, on all six pages.
3. `contact.html`, in the "Get in touch" card between the address and the email row.
4. The tour form's offline and error notices on `contact.html`, as the fallback to call.
5. `"telephone"` in the JSON-LD block at the top of `index.html`.

## The floor plan images

Each plan ships as three files in `assets/`, one set per plan
(`floorplan-1-bedroom*`, `floorplan-2-bedroom*`):

| File | What it is | Used where |
| --- | --- | --- |
| `floorplan-<plan>-full.png` | the original render as supplied (1226×1283 PNG, ~1.5 MB) | archival master — not referenced by any page |
| `floorplan-<plan>-sheet.jpg` | the full branded sheet, title and disclaimer included | the "View the full floor plan" link on each plan card |
| `floorplan-<plan>.jpg` | the plan drawing alone, title and footer cropped off | the plan card image on `floor-plans.html` and `index.html` |

The two card images share one crop box — `(110, 170, 1118, 1150)` out of the 1226×1283
original, resized to 1008×980 — so the one-bedroom and the two-bedroom stay at the same
scale relative to each other on the page. If a plan is re-exported, re-crop it with that same
box rather than trimming to its own edges, or the two cards will silently stop matching.

To swap in a revised plan, replace the `-full.png` master, regenerate the other two files from
it, and keep the file names. To add a third plan, add an entry to the plan list with its `key`,
`name`, `sqft`, `img` base name, `alt` text and feature bullets; the cards, the floor-plan
filter chips and the tour form's plan select are all generated from that list.

## Virtually staged interiors

`interior-furnished.jpg` and `interior-unfurnished.jpg` are the same one-bedroom room from the
same camera position; the furnished one has its furniture added digitally. The gallery's
"Photographs where we have them" note says so and says the furniture is not included. **Keep that
disclosure whenever a staged photograph is on the page** &mdash; the note is shared, so it also
appears on the home page, which currently shows no staged image.

They are keyed `interior-furnished` and `interior-unfurnished` rather than reusing `living` and
`kitchen`, because the home page's three-tile strip asks for `kitchen` and `bedroom` and was to
keep its approved illustrations. Point that strip at these keys to put real interiors on the
home page.

## The home page hero photograph

`assets/home-hero.jpg` is the entrance at sunset, cropped from
`home-hero-full.png` (a straight resize; the master is already 3:2). It is keyed `home-hero`,
separate from `exterior`, so the gallery's entrance tile keeps its own older photograph of the
same subject &mdash; registering one file under both keys would change the gallery too. It loads
eagerly, being above the fold.

Note the building at the right of the frame carries a "New Management" sign with a phone number
on it. It is illegible at the size the page renders, but the site otherwise shows no phone number
at all, so if a number is ever readable there it should be retouched out.

## The logo

`assets/logo.png` is the **official artwork** — the navy seal with the heron, cattails and
arched CREEKSIDE / HAVEN lettering. It is used in the header at 52px and in the footer at
104px. `assets/logo-full.png` is the original 1254px upload, kept as the source for print and
any future sizes; the site does not serve it.

The web copy is resized to 512px and colour-quantized (the artwork is essentially three
colours), which took it from 790KB to 24KB with no visible loss. Regenerate it the same way if
the artwork changes.

The footer uses the designer's **reversed** artwork — `assets/logo-reverse.png`, cream on the
navy disc — which sits on the dark footer without any chip behind it.
`assets/logo-reverse-full.png` is that original 1254px upload.

**The favicon is deliberately not this logo.** At 16px the ring, lettering, cattails and water
collapse into a smudge. The heron alone was tried next and had the same problem: its neck and
legs are a few pixels wide at tab size. `assets/favicon.svg` is now a **CH monogram**, cream on
a forest tile with the site's 13px corner radius.

The letters are Fraunces Bold **converted to outlines**, not a `<text>` element &mdash; browsers
do not load webfonts for an SVG favicon, so a font reference would render in whatever serif the
machine happened to have. To re-cut it (different letters, different weight, more or less
breathing room), take the TTF from the Google Fonts CSS the site already loads and outline the
glyphs with `fontTools` &mdash; `SVGPathPen` through a `TransformPen` that flips y and fits the
combined ink box to the tile. The live version sits 4px from each side; that tightness is the
point, since legibility at 16px is the whole reason for the monogram.

`assets/apple-touch-icon.png` (180×180) is a different matter and is **not** the monogram: iOS
renders it large enough for the real seal, so it stays the reversed artwork composited onto a
navy square. The tab needs legibility at 16px; a home screen does not.

## Photography

`assets/entrance-sign.jpg` (1600×1066) is the real entrance photograph, used for the home page
hero, the home page gallery strip and the Community tile in the gallery.
`assets/entrance-sign-og.jpg` (1200×800) is the smaller copy used for link previews
(`og:image`).

Two things worth knowing about how it got here:

- The upload was **AVIF data with a `.jpg` extension** — some export tools do this. Browsers
  mostly cope, but it breaks link previews and older clients, so it was re-encoded as real
  progressive JPEG. If you upload more photos, check with `file <name>` that the format matches
  the extension.
- The photo came from a listing under the property's former name. **That name is deliberately
  not used anywhere on this site** — the owner's decision, for reputation reasons. Do not add
  it for SEO, do not put it in alt text, filenames, meta descriptions or the JSON-LD, and do
  not accept a suggestion to "capture searches for the old name". Files brought over from
  listings should be renamed before they are committed.

## Photography

**No illustration is left anywhere on the site.** Every image on every page is a photograph;
the community site plan at the bottom of `gallery.html` is `assets/site-plan.webp`, the
rendered plan supplied by the property, and it carries its own "approximate and not to scale"
note. The hand-drawn SVG that stood in for it is gone; git has it if the rendered plan ever
needs to be replaced in a hurry.

The home page strip under "Take a look around Creekside Haven." shows three of them &mdash; the
entrance sign, the one-bedroom living/dining/kitchen and the two-bedroom primary bedroom &mdash;
and its captions must describe what is actually in frame. It held two drawings of a kitchen and
a bedroom until the photographs existed; a drawing captioned as if it were the apartment is
worse than one tile fewer.

To add a photograph: put the file in `assets/` (optimized JPEG), then add a tile as
`<button class="shot" type="button"><img src="assets/your-photo.jpg" width="W" height="H"
loading="lazy" decoding="async" alt="..." /><figcaption>Caption</figcaption></button>`. Give the
real pixel dimensions so the browser reserves the right box, and write the alt text from the
photograph rather than from the floor plan.

Anything furnished is virtually staged, and the note under each gallery says so &mdash; keep that
note wherever a staged interior appears.

### The gallery's neighborhood collection

| # | Subject | Has |
| --- | --- | --- |
| 1 | Historic Downtown Montgomery | `nb-downtown.jpg` |
| 2 | Lake Conroe | `nb-lake-conroe.jpg` |
| 3 | The DEN &middot; Montgomery ISD | **nothing yet** &mdash; goes last |

Both files are 1600&times;900, cut from the uploads kept beside them as
`nb-downtown-full.png` and `nb-lake-conroe-full.png`, the largest exact 16:9 window of each,
centred. The gallery shows them in a 3:2 tile, so about 16% comes off the sides; both were
checked and the street and the lake survive a centred crop. The lightbox shows them whole.
A new subject needs a photograph of *that place*; a stock shot that could be any small town
is worse than an empty slot.

`NEIGHBOURHOOD_INTRO` in `build.py` is the band that introduces them &mdash; eyebrow,
heading, one line. `gallery()` emits it before the first Neighborhood tile, *inside the
grid*, so the filter keeps working and no photograph is shown twice. `.gallery-break` spans
the row, and a `:has()` rule hides the band whenever those tiles are filtered out.

### One tile size, everywhere

Every tile is **3:2**, in three equal columns with 20px gaps &mdash; two columns below 900px,
one below 560px &mdash; and that holds under all four filters. `.gallery-section .shot` sets
the ratio and the image fills it with `object-fit: cover`, so no tile takes its height from
its own photograph and no row is ragged. There is no masonry here and nothing should
reintroduce one.

Fourteen of the nineteen photographs are already 3:2 and are not cropped at all. The three
4:3 community shots lose about 11% top and bottom, and the two 16:9 neighborhood shots about
16% from the sides; each was checked against its full frame, and `object-position` stays
`center` because every subject survives it. Change `object-position` per image if a future
photograph does not.

**The lightbox is deliberately exempt.** It builds its own `<img>` outside `.shot`, so the
tile rules do not reach it and an enlarged photograph shows its true proportions &mdash;
verified on every cropped one. Keep it that way: the grid is for rhythm, the lightbox is for
looking.

### The neighborhood map

`#explore` on `neighborhood.html` embeds a **Google My Maps** map, chosen because it needs no
API key, no billing and no coordinates from anyone: the owner adds each place by searching
Google, so every pin is placed from Google's own index rather than from someone's recollection.
The map is owned by the Google account that created it &mdash; losing access to that account
means losing the ability to edit it.

The embed URL is in the `<iframe src>`. Two things about it:

- **No `/u/N/`.** Google hands you `/maps/d/u/2/embed?mid=...` when the browser has several
  accounts signed in; the number is an account index and has no business on a public page.
  The account-neutral form is `/maps/d/embed?mid=...`.
- **`ehbc` is the embed's chrome colour**, set to `16362B` to match `--forest`. It arrived as
  `2E312F`.
- **No view parameters.** `ll` and `z` were tried here and the `/embed` endpoint ignores them.
  They are not documented for this endpoint, and three rounds of changing them moved the map not
  at all; they were removed so that nothing in the URL can ever silently override the view set on
  the map itself.

**The opening view lives in the map, not in this page.** Set it in My&nbsp;Maps: open the map for
editing, pan and zoom to the view you want, then use the **&#8942;** menu beside the *map's title*
at the top of the left panel &mdash; the one that also holds "Embed on my site" &mdash; and choose
**Set default view**. The embed honours it within a few minutes; a hard refresh helps. The
&#8942; menu on the *layer* below the title is a different menu and does not have it.

This is how the current view was set, on 2026-10-23, and it is confirmed rendering. It is worth
saying plainly because three rounds were spent first on `ll` and `z`, which this endpoint ignores:
nothing in this repository can move that map.

Two things follow from that, both of which cost time here before they were understood:

- **Re-pasting the embed code does not change the view.** The code My&nbsp;Maps hands you is
  byte-identical before and after you change the view, because the view is not in it. Changing
  the view in My&nbsp;Maps is the whole job; the page needs no edit at all.
- **Nothing in this repository can move the map.** If the view is wrong, the fix is in
  My&nbsp;Maps. Editing `neighborhood.html` is wasted effort.

**The map must be shared "Anyone with the link &rarr; Viewer"** or it renders blank for
everyone who is not its owner, while looking perfect to whoever made it. Check it in a private
window after any change to the map.

**The My Maps header is clipped, not hidden.** It has no parameter that turns it off, so
`.nb-map__clip` is the visible box and the iframe inside it is taller by `--map-header` and
offset upwards by the same amount; the title, owner name, "made with Google My Maps" promo and
the share and fullscreen buttons render above the visible area. **Google's map-data attribution
is at the bottom of the canvas and is deliberately left alone** &mdash; never crop the bottom or
overlay the frame. `--map-header` is one number: 64px, and 88px below 560px where the header
wraps to two lines. Re-measure it if Google changes the chrome.

Clipping takes the fullscreen control with it, so `.nb-map__larger` ("View larger map") links
out to the full My Maps viewer in its place.

**The label on the anchor pin is ours, not Google's.** My Maps will not keep a marker's label
permanently visible for hand-added pins (the Labels dropdown belongs to layers imported from a
spreadsheet), so `.nb-map__legend` names Creekside Haven under the frame instead. It sits
*outside* the iframe: nothing may overlay the frame, because Google's attribution lives inside
it and has to stay legible.

The destination list beside the map links to Google Maps **by place name**
(`/maps/search/?api=1&query=...`), not by coordinate, so the links resolve correctly without
anything stored here needing to be verified.

### The neighborhood page's images

| Where | Has |
| --- | --- |
| The hero figure, 63% of a split hero | `nb-downtown.jpg` |
| The supporting image below the highlights | `nb-lake-conroe.jpg` |

Two photographs, both 1600&times;900, both shared with the gallery's neighborhood collection
&mdash; one file per subject across the site. The hero figure is 16:9 to match them, so the
downtown street shows whole with nothing cropped; `object-fit: cover` stays on it so a
replacement of another shape still fills the box.

`.nb-strip` is contained rather than full-bleed and reads `data-count`. At one, the photograph
sits centred at 46rem so it supports the page instead of banding across it; at two it splits
the row, and it stacks below 700px. Adding The DEN is one line &mdash;
`("nb-den", "The DEN &middot; Montgomery ISD", "")` after Lake Conroe in `STRIP` &mdash; and
the count follows from `len(STRIP)`. Nothing stands in for it until then.

**What came off this page.** The H-E-B photograph, the second downtown photograph and the
closing lake band, which was a third view of Lake Conroe and the older one. Their files are
still in `assets/` (`neighborhood-hero.jpg`, `neighborhood-downtown.jpg`,
`neighborhood-grocery.jpg`, `neighborhood-lake-conroe.jpg`, `lake-band.jpg`), as are their
`PHOTOS` entries and the `.lake-band` rule, so any of it can go back without being remade. The
band's wording and wordmark are burned into its file and cannot be reproduced from the newer
photograph.

**Captions burned into the artwork.** The retired strip photographs and the closing band carry
their captions as part of the image, which is why they are keyed `strip-*` rather than by
subject: the strip renders an HTML `<figcaption>` only for a tile whose `label` is non-empty,
so a self-captioning photograph is registered with an empty label. The two photographs the page
uses now carry no text, so they take labels and the page captions them.

### The homepage hero and fact strip

**The headline breaks where the sentence does.** `<br>` between the two sentences, and
`.hero h1`'s size ceiling exists to keep the longer one, "Close to what matters.", inside the
text column so it does not wrap and leave "matters." alone on a line. The text column takes
`1.05fr` against the photo's `.95fr` for the same reason. Raise the ceiling or narrow the column
and the orphan comes back &mdash; check it at 1360 and at 360 before changing either.
`text-wrap: balance` is there for the narrow end, where the sentence has to wrap however it is
sized; it evens the two lines rather than stranding a word.

**The hero background is one gradient and nothing else.** It ends on `--forest-2`, which is also
`.facts`'s background, so the two sections meet with no seam. There used to be two radial glows
over the top and a pale wash fading to cream just above the strip; together they drew a visible
band across the page. If the hero's end colour is ever changed, change the strip's with it or the
seam returns.

**The strip's breakpoints follow its longest value.** "Washer & dryer included" needs about
224px of column, so four columns need ~1000px of viewport and two need ~540px. Below those it
wraps onto a second line while the other three values stay on one and the row goes lopsided.
Re-measure if a value is ever made longer.

**`.facts` carries `margin-bottom: -38px`** to match the `translateY(-38px)` on its grid. The
transform moves the card without shrinking the section, so without the negative margin the
section leaves a band of empty green underneath exactly as tall as the overlap.

**`.why-section` stacks its three cards at 980px rather than halving them.** Three cards in two
columns leave the third with a hole beside it. It is scoped rather than applied to `.grid-3`
generally because that class is not promised to hold exactly three things.

### The neighborhood photo row

`.nb-strip` below the map is three cards &mdash; Lake&nbsp;Conroe, Historic Downtown Montgomery,
The&nbsp;Den &mdash; all 1350&times;900 and locked to 3:2, 24px apart, at the page content width.

**It goes from three columns straight to one at 1099px.** Not two: three tiles in two columns
leave a lone third with an obvious hole beside it. And 1099 rather than a round 1000 because
below roughly 330px per card the caption "Historic Downtown Montgomery" wraps to a second line
while the other two stay on one, so the three stop matching. Both numbers were measured in a
browser, not guessed; re-measure if a caption is ever made longer.

**Each photo is cropped for a reason. Do not re-crop from centre.**

- *Lake Conroe* &mdash; the original is a 2.05 panorama, so 3:2 takes a centre crop and loses the
  far ends. The peninsula is central, so this is the cheap edge to lose.
- *Historic Downtown Montgomery* &mdash; trimmed from the left, which drops a third party's
  business name and telephone number off a wall in the frame. Keep that trim: it is not
  composition, it is somebody else's contact details on our marketing page.
- *The Den* &mdash; cropped bottom-aligned, dropping 91px of empty sky. The caption gradient
  reaches about 48% up the card; a centred crop sinks the monument sign into the dark band and
  the bottom line of its lettering stops reading.

Originals are kept beside the cropped versions as `*-full.webp` / `*-full.png` so any re-crop
starts from the source rather than from a crop.


## Analytics

GA4, property `G-PY15QV11W2`, installed in the `<head>` of all six pages. The tag is `async`, so
it cannot block rendering.

Two events are sent beyond page views, from `js/site.js`:

- **`tour_request`** &mdash; fired after the response body is checked, not on submit. FormSubmit
  answers 200 with `{"success": false}` for a refused submission, so firing on submit would count
  leads that were never delivered.
- **`phone_click`** &mdash; any `tel:` link, by delegated listener. There is no leasing office, so
  the phone is a primary channel; without this a listing that produces only calls looks like a
  listing that produced nothing. It listens on **`pointerdown`, not `click`**: tapping a `tel:`
  link hands the page to the dialer, and an event fired on `click` can be lost in that handoff.
  A 1s dedupe keeps the `click` that follows the same press from counting twice, and
  `transport_type: "beacon"` asks the browser to deliver the request even if the page goes away.
  One press counts once; two presses a second apart count twice.

Both go through a `track()` helper that does nothing when `gtag` is undefined. That is not
theoretical: ad blockers block `googletagmanager.com` for a meaningful share of visitors, and an
analytics call must never be able to break the tour form. Verified with the domain blocked &mdash;
pages render and the form still works.

**Analytics only counts forward.** There is no history before the install date.

## The thank-you page

`thank-you.html` exists because **ad platforms count URLs, not messages.** The tour form used to
confirm in place, which no ad platform can see: Google Ads asks for "the page customers see after
they schedule an appointment", and there was none. Pointing it at `contact.html` instead would
count every visit to the form as a lead.

How it hangs together:

- The form still posts by `fetch` and still inspects the response body. Only once that confirms a
  delivered submission does it set `location.href`. **A refused submission does not navigate** &mdash;
  it shows the red notice, as before.
- `_next` on the form sends FormSubmit's own redirect to the same page, so the no-JavaScript path
  lands there too.
- `tour_request` fires **on the thank-you page**, not on the form. Arriving is the proof, and an
  event fired on arrival cannot be lost to the navigation the way one fired just before it can.
- The page carries `noindex, follow` and is **not in `sitemap.xml`**. A confirmation page has
  nothing to offer a searcher, and indexing it puts "Thank you" in results for brand searches.
- The inline success message was removed from `contact.html` when the redirect went in. It could
  no longer appear, and markup that claims a thing never shown misleads whoever reads it next.

Use `https://creeksidehavenapts.com/thank-you.html` as the conversion URL in Google Ads, Meta, or
anywhere else that asks for one.

**It counts reloads.** Anyone refreshing or bookmarking that URL registers another `tour_request`.
Acceptable at this volume, worth remembering if the numbers ever look generous.

## The home page is `/`, not `/index.html`

Every internal link to the home page points at **`/`**. The canonical tag and `og:url` have always
said `https://creeksidehavenapts.com/`, but the 28 logo and "Home" links said `index.html`, so a
crawler following them discovered `/index.html` as a real URL serving identical content. The
canonical stops that becoming a duplicate in search results, but it does not stop tools from
*reporting* the page they found &mdash; Google Ads picked up `/index.html` as the site's home and
started building URLs from it, which made it impossible to point a setting at another page.

Link to `/` for the home page. Never `index.html`.

## Conversion tracking: GA4 only, on purpose

**There is no Google Ads tag (`AW-…`) on this site and there should not be one.** Google Ads reads
conversions by importing GA4's key events instead. Adding an `AW-` tag alongside would count the
same lead twice and quietly corrupt the cost-per-lead figure the ad budget is judged on.

The chain, once:

1. GA4 &rarr; **Admin &rarr; Events** &rarr; *Recent events* &rarr; star `tour_request` and `phone_click`.
   They appear only after firing once, and up to 24h later: the list is not real-time.
2. GA4 &rarr; **Admin &rarr; Product links &rarr; Google Ads links** &rarr; link the account.
3. Google Ads &rarr; **Goals &rarr; Conversions &rarr; Import &rarr; Google Analytics 4**.
4. Google Ads &rarr; **Admin &rarr; Account settings** &rarr; confirm **auto-tagging is on**. Without it
   Google Ads clicks carry no `gclid` and GA4 cannot attribute them, so the imported conversions
   arrive with no campaign attached and the whole exercise is pointless.

Why this way rather than a URL-based conversion on `thank-you.html`: a URL conversion can only see
page loads, so it counts form submissions and misses every phone tap. `phone_click` has no page to
land on. With no leasing office the phone is a primary channel, so a method that cannot see it
would under-report leads and teach the bidding to chase the wrong clicks.

**Marking is not retroactive.** Events before the star is clicked are recorded but never counted as
key events.

**Done on 2026-11-17.** Both events are key events in GA4 and imported as Google Ads conversions:
`tour_request` as *Book appointment*, `phone_click` as *Phone call lead*, both Primary.
Auto-tagging confirmed on.

Two things found while wiring it up that are worth keeping:

- **Google creates its own GA4 event during Smart campaign signup**, named `ads_conversion_<name>`,
  marks it a key event, and feeds a Google Ads conversion action from it. It fires on the same
  `thank-you.html` load as `tour_request`, so importing both would have counted every form
  submission twice. Unstarring the Google-made event broke its conversion action, which then
  showed **Needs attention** in the conversions list &mdash; expected, and the reason the action
  itself should be demoted to Secondary or removed rather than left as a dead Primary.
- **Most of the account's conversion count is not leads.** "Local actions &mdash; Directions,
  Other engagements, Website visits" are Google-hosted Smart campaign telemetry, and one of them
  counts a website visit as a conversion. They are excluded from account-level goals, so they do
  not drive bidding, but they inflate the headline figure. Judge the campaign on `tour_request`
  and `phone_click` alone.

## Move In for Less: the offer block, and what is temporary in it

The offer is three claims under one headline, on the card on `index.html` and `floor-plans.html`:

| | |
| --- | --- |
| **Up to 4 Weeks FREE Rent** | Specials vary by apartment and lease term. |
| **Less Upfront** | Qualified renters may skip the traditional $750 upfront security deposit. |
| **Fewer Monthly Bills** | Fiber internet, water, trash and pest control included. |

The heading is centred, the three columns are equal, and each carries a brass **line** icon at
30px &mdash; stroked, not filled, because a solid shape at that size out-shouts the heading under
it. `.special-item` is a centred flex column, so a column reads top to bottom: icon, heading,
one sentence.

Disclaimer under it: *"Leasing specials vary by apartment, availability and lease term. Security
deposit alternatives are subject to eligibility, fees and program terms."*

### Only the first one is temporary, and the markup says so

The rent concession **is not the same for every apartment or every lease term**, and nothing may
imply it is. That is why the figure never appears without its qualifier beside it, and why the
first sentence of the disclaimer exists.

Everything belonging to that concession carries **`class="is-promo"`**: `.special-label`,
`.special-headline` and `.special-sub`. What remains &mdash; `.special-extra`, the button and
`.special-terms` &mdash; is permanent and must survive it.

**Deleting them is no longer sufficient on its own.** Since the offer became the headline, the
`<h2>` is itself an `is-promo` node, so a plain deletion leaves the section with no heading at
all. Whoever retires the promotion must put a permanent heading in its place; the markup carries
the suggested replacement in a comment right above the block, so it is a copy and paste rather
than a decision. Verified by removing every `is-promo` node and reading what is left: the deposit
line, the tour button and a disclaimer that correctly begins "Security deposit
alternatives&hellip;" &mdash; correct, and headless until the replacement goes in.

**The deposit alternative is a programme, not a discount.** Say "may be able to", never "no
deposit", and keep "subject to eligibility, fees and program terms" wherever it appears. It is
also on `apply.html`, on the security deposit line in the fees list, which would otherwise read
`$750` flat and contradict the card.

### The other two places

`.promo-bar` sits above the sticky header on all seven pages: **"Up to 4 Weeks FREE Rent +
Flexible Security Deposit Options"**. The whole bar is the link, not a few words of it. It is
above the header rather than inside it so that it scrolls away once read instead of eating
height on every screen for the whole visit.

**It links to the offer, not the form:** `#specials` on `index.html` and `floor-plans.html`,
`index.html#specials` everywhere else. `#specials` carries `scroll-margin-top: 92px` because the
header is sticky and the anchor would otherwise land with the top of the card underneath it.
Measured after the change: 105px of clearance at 1360, 67px at 390, where the header is two
lines deep.

**No provider is named and no eligibility is promised.** "Qualified renters may skip", never
"no deposit" or "waived", and "subject to eligibility, fees and program terms" travels with it.

### The fact strip under the hero

**1 Bedroom / 2 Bedroom / Spacious Floor Plans / Schools**, the rents carrying `/mo`. Laundry came out of it on 2026-12-07: the hero's
own included line names the washer and dryer two inches above, and repeating it bought nothing
while a price did not appear above the fold at all. Rent is the first thing a prospect looks
for, so it is now the first two columns.

The **welcome pop-up** on `index.html` carries the same headline, and its copy names the
concession with the qualifier attached: *"Up to 4 weeks free rent, plus flexible security
deposit options. Specials vary by apartment and lease term."*

### The pop-up

It is a native `<dialog>` opened with `showModal()` rather than a hand-built overlay, because
that already gives the three things pop-ups get wrong: the rest of the page is made inert, focus
is trapped inside and returned afterwards, and Escape closes. What `js/site.js` adds is the
backdrop click, the once-per-session rule, and not firing at all where `showModal` is missing
&mdash; an old browser then never sees the offer, which beats a card it cannot dismiss.

Focus starts on the card, not the close button, so a screen reader announces the dialog and its
heading and a mouse visitor is not met by a focus ring on the first thing they see. Tab reaches
Close, then the tour button, then cycles.

Four attributes on the `<dialog>` are the whole control panel:

| Attribute | Does |
| --- | --- |
| `data-welcome-off` | Present &rarr; the pop-up never opens. Nothing else to change. |
| `data-welcome-key` | The sessionStorage key. Change it and everyone sees the offer again. |
| `data-welcome-delay` | Milliseconds before it opens. |
| *(the three lines of copy)* | Kicker, heading, supporting line &mdash; plain text in the markup. |

`sessionStorage` throws outright in some privacy modes, so a failed read counts as "not seen" and
a failed write as "show again next page". Either beats a script error.

Opening fires a `promo_view` GA4 event tagged with the key, so the pop-up's reach can be compared
against `tour_request` later.

### The close button is a plain button, and must stay one

It was a `<button type="submit">` inside `<form method="dialog">`, which is the tidy way to
close a `<dialog>` without JavaScript. It cost far more than it bought.

The browser fires a **submit event** on a `method="dialog"` form, and GA4 enhanced measurement
counts every submit event on the page as **`form_submit`**. So from 2026-11-20, when the pop-up
went live, every visitor who dismissed it was recorded as having submitted a form. By 2026-12-05
`form_submit` stood at **91 events from 73 users** while the inbox had received nothing, and the
event's own chart sat flat at zero until the day the pop-up shipped.

What it bought was nothing at all: the dialog only ever opens from `showModal()`, so a visitor
without JavaScript never sees it and never needs to close it.

**Do not restore the form wrapper.** Closing is handled by a click listener in `js/site.js`.
`.welcome-close-wrap` is `display: contents` so the markup change does not touch the layout.

More generally: **any `<form>` added to these pages is counted by GA4**, whatever it is for.
Before adding one for a non-form purpose, check what it does to `form_submit`.

### When the rent promotion ends

Delete every `is-promo` node in the card on both pages **and add a permanent heading back**
(the comment above the block has the replacement), then decide separately about the bar and
the pop-up, which are wholly tied to the concession and should come out with it. The bar is not
an `is-promo` node and will not disappear with them &mdash; it is removed by name. The CSS can
stay. A concession advertised after it has expired is worse than never having advertised one,
because the first thing it costs is the prospect's trust on the call.

## Leasing made simple: the three-step journey

**`.journey` is its own component, not a restyle of `.step`.** `apply.html` still uses `.step`
for its four numbered items, with the teal gradient squares, and redefining `.step` would have
moved that page without anyone asking. The two look different as a result; unify them by
converting `apply.html` to `.journey`, never by editing `.step`.

The row is three equal columns, each a forest circle at 108px holding a brass line icon, with
the step label, heading and one sentence under it.

**The dashed connector is one line behind the row**, not three segments between pairs. With
equal columns the first and last icon centres sit at 1/6 and 5/6 of the row, so `.journey::before`
spans `left: 16.667%` to `right: 16.667%` at the icons' own centre height. The icons are opaque
and sit above it on `z-index: 1`, which is what makes it read as joining them rather than
passing behind them.

**On a phone it becomes a vertical timeline** &mdash; icon left, text right &mdash; and the
horizontal connector is replaced by a dashed left border on each step but the last, running from
under one icon to the next.

The markup is an `<ol>` of `<li>`, because three numbered steps in order are a list and a screen
reader should say so. The icons are decorative and carry `aria-hidden`.

**`.btn-outline`** was added for the secondary action: forest border and forest text. `.btn-ghost`
could not do it &mdash; it borders in `currentColor`, which on the ivory background is near
black.

## The hero

Solid `--forest`, no gradient. The photograph takes about 58% of the desktop row
(`.67fr 1fr`), has a **6px** corner radius rather than the 30px the rest of the site uses &mdash;
a near-square corner reads as a photograph rather than as a card &mdash; and carries no shadow.
The primary action is a lime rectangle at 6px; the secondary is a **text link**, not a second
button, so one thing is unambiguously primary.

### Three photographs, one frame

The hero is a slideshow of three existing photographs, in this order:

| | File | Why this one |
| --- | --- | --- |
| 1 | `community-exterior.jpg` | the buildings first: what the place *is*, before what a home in it looks like. Chosen over `home-hero.jpg`, because the entrance sign already appears in the lifestyle band one screen below |
| 2 | `interior-furnished.jpg` | living room, kitchen and dining in one frame |
| 3 | `interior-2br-bed2.jpg` | chosen over `interior-2br-primary.jpg`: a real window and daylight rather than an open door and a mirror |

**The order is load-bearing in three places.** Reorder these and all three have to move with
them: the eager/`fetchpriority="high"` image must be whichever is first (the others stay lazy);
`aria-label="N of 3"` must match the new positions; and the disclosure's opening state must match
slide one's `data-staged`. The script now calls `show(0)` on init so the third one corrects
itself from the data, but the markup should still be right on its own.

Only the first loads eagerly (`fetchpriority="high"`); the other two are `loading="lazy"`, so
the slideshow costs the initial page load one image, the same as the still hero did.

### The crop is done by the frame, not by editing the file

The files are untouched on disk &mdash; `interior-furnished.jpg` is also in the JSON-LD `image`
list. The crop is a fixed `aspect-ratio` box plus `object-fit: cover`, so no room is stretched
and **the box never changes size, so a slide change cannot shift the page.**

Read off a photograph before choosing its position. For the living room: the ceiling is blank
above ~18%, the fan occupies 0&ndash;12%, the dining chairs bottom out at ~55%, the sofa base at
~68%, and everything below ~85% is empty floor and tile.

| `object-position` | Desktop `16 / 9` | &le;900px `16 / 10` |
| --- | --- | --- |
| Living room | `center 32%` | `center 30%` |
| Bedroom | `center 42%` | `center 40%` |
| Exterior | `center 35%` | `center 33%` |

A phone shows the photograph at full column width, where 16:9 is a letterbox; 16:10 keeps it
tall enough to read. The positions differ per image and per ratio because the amount being
removed differs.

For the exterior, read the bands off the photograph: sky to ~13%, rooflines 13&ndash;20%, the
carport 50&ndash;63%, cars to ~68%, grass and curb 70&ndash;78%, and **foreground pavement from
~78% down** &mdash; about a fifth of the frame. 16:9 only crops 15.5% in total, so the whole
budget is in where that 15.5% is spent. At `50%` it was split evenly and the roof apex sat about
6% of the frame height from the top edge, which is tight. `35%` takes 5.4% off the top and 10.1%
off the bottom: the roofline gets ~9% of clearance, the carport and cars stay whole, and the
emptiest pavement goes.

**The interiors are placeholders for real model-unit shots.** They are virtually staged, and the
disclosure under them is not optional &mdash; it travels with the image wherever the image goes.

### What the slideshow controls have to do

The behaviours below are a contract, not preferences. Each is asserted in a Playwright run
before shipping a change to `js/site.js`.

- Crossfade every **7 seconds** (`data-interval`), 0.9s opacity transition.
- **Hover or keyboard focus holds** the rotation; leaving resumes it.
- The **pause button is a decision**, not a hold: once pressed, hovering and leaving does not
  restart the rotation. That is why the script keeps `userPaused` and `held` apart.
- `prefers-reduced-motion: reduce` **starts paused** and the transition is removed. The button
  still works, so the slideshow is not taken away, only its autoplay.
- `aria-live` on the slide list is `off` while rotating and `polite` once stopped, so a screen
  reader is not interrupted every 7 seconds but does hear a slide the visitor chose.
- The virtual-staging disclosure reads **"Virtually staged. Apartments are rented unfurnished."**
  It shows for staged slides only (`data-staged`), hidden with **`visibility`, never `display`**
  &mdash; the exterior slide must not shorten the figure. At 12.8px it is 6.63:1 on the green.
  Keep it to one line down to 390px: the shorter wording is what reserves 21px there instead of
  42, and the reserved strip is dead space on the opening slide, which is not a staged one.
  The gallery notes on `index.html` and `gallery.html` are a different component and still carry
  the longer sentence, because they also cover layouts, finishes and features varying by home.
- Tap targets: the dots are 9&ndash;11px marks with a **24px hit area** (`.slide-dot::after`), and
  the 1rem gap keeps neighbouring targets from touching. Change that gap and the targets overlap.

### Mobile spacing

The hero stacks label, headline, body, photograph, actions, which needs the figure to land
inside the copy block: `.hero-copy` is `display: contents` and its children are ordered as
siblings of the figure. Every gap is the flex `gap` and nothing else, which is why the override
is **`.hero p.lede`** and not `.hero .lede` &mdash; the base rule is one specificity point higher,
and its `margin-top` was stacking on the gap to give 43px under the headline where every other
gap was 26.

The body is **two paragraphs inside `.hero-lede`**: the sentence, and the included-utilities line
at weight 600 in `--cream`. They are wrapped because `.hero-copy` is `display: contents`, so an
unwrapped second paragraph would become a flex item of its own &mdash; it would default to
`order: 0` and jump above the label, and the 1.6rem column gap would push it as far from its own
sentence as the photograph is. Wrapped, `.hero-lede` is the single ordered item and the gap
between the two lines is its own `0.7rem`. Measured on mobile: every structural gap 26px, the
utilities line 11px under its sentence.

## The hero headline breaks on two lines without a <br>

`--container` is 1200px with a 3rem gutter. The hero row is `.85fr 1fr`, giving the photograph
about 52% of it, and `.hero h1` is capped at 2.95rem. Those three numbers exist together for one
reason: **"starts in Montgomery." is the longer of the two lines, and it has to fit the copy
column.** Make the column narrower or the type larger and the headline goes to three lines.

There is no `<br>` in it. `text-wrap: balance` puts the break after "chapter" on its own, which
means a phone wraps wherever it needs to instead of inheriting a desktop decision. Verified by
walking the text node character by character and reporting where the line box changes:

> `Your next chapter || starts in Montgomery.`

Measured at 1600, 1440, 1360, 1280, 1200, 1100 and 1000: **two lines at every one.** Below 1000
the layout has already stacked and the headline wraps naturally.

**The pricing cards are whole-card links**, so the focus ring belongs to the card, not to the
"View Floor Plan" text inside it: `:focus-visible` draws a 3px moss outline at 3px offset. The
hover effect is the arrow sliding out (`gap` widening) and the underline darkening &mdash; no
transform on the text itself, which would reflow it.

## Deleting CSS with a regex: what it cost, and the check that catches it

On 2026-12-07 a regex meant to retire the `.facts` rules took the whole **Sections** block with
it. `.section` lost its padding and `.section.forest` lost its background, so the
community-features section rendered white &mdash; which put its lime checkmarks on cream at
**1.29:1**. It shipped, and it was spotted in a screenshot, not by me.

Two things to take from it.

**An automated check told me, and I talked myself out of it.** The lime audit had been flagging
those exact elements for two commits. I decided it was a false positive from a buggy ancestor
walk, and the walk *was* buggy &mdash; it ignored the element's own background and treated a
translucent fill as the backdrop. But it was also right. **Fix the instrument, then believe it.**
It now returns `none`, from 67 lime-coloured elements across all seven pages.

**Diff the selectors, not the diff.** Before and after any sweeping CSS deletion:

```
git show <before>:css/site.css | grep -o '^[.#@a-zA-Z][^{]*{' | sed 's/ *{$//' | sort -u > /tmp/before.txt
grep -o '^[.#@a-zA-Z][^{]*{' css/site.css | sed 's/ *{$//' | sort -u > /tmp/after.txt
comm -23 /tmp/before.txt /tmp/after.txt
```

Everything that disappears should be a rule you meant to retire. Cross-check the survivors
against the markup before believing a rule is dead: `.section-head` is on 16 elements and
`.section.sand` on 10.

## The floor-plan heading is its own size

`.plans-title` exists because "Find the space that fits your life." stranded **"life." alone on a
second line** at the default heading sizes &mdash; at 1024 and 320 on the floor-plans `h1`, and at
480 on the home page `h2`. The fix is a notch smaller plus `text-wrap: balance`; balance is what
guarantees no orphan, the smaller size is what keeps the line count sane while it does.

The block itself is `.plans-head` at **50rem**, wider than the 46rem every other section head
uses, so the intro paragraph gets two balanced lines instead of three; `.plans-head .plans-title`
is pinned back to 46rem so only the paragraph gains the width. Both are max-widths, so below
~900px the container is narrower than either and the paragraph wraps inside the page margins on
its own. Left edges stay identical at every width &mdash; measured, not assumed.

A `text-wrap: pretty` on the paragraph was tried and removed: the 50rem width alone produces the
same two balanced lines, so it was not earning its place.

The size change is deliberately **not** applied to `.section-head h1, h2` generally. That selector also carries
"Frequently asked questions", "Take a look around Creekside Haven", "Floor plan questions" and
the page titles on gallery, contact and apply, none of which asked to shrink. Verified after the
change: every other section heading still measures 64px (h1) or 43.2px (h2).

Checked at thirteen widths from 1600 to 320 on both pages: no single-word line anywhere.

## What the rent includes, under every price

`.rent-includes` sits directly beneath the price in all **six** places a price appears: both
`.plan-preview` cards on the home page, and the `.plan-card` on the home page and the floor plans
page, twice each. The component is shared so the six cannot drift apart.

It is **`--forest` at 600 and 15.68px, measuring 15.17:1** &mdash; deliberately not the `--muted`
.82rem that fine print takes on this site. The included utilities are the argument for the price,
not a footnote to it. "Electricity billed separately." is smaller at 13.76px but stays on
`--ink-soft` at 6.09:1 rather than fading, because it is the single line that stops the block
reading as all-inclusive.

**Never write "all-inclusive" or "all utilities included".** Electricity is the resident's, and a
prospect who learns that on the call has been misled by the page. A check for both phrasings runs
with the other sweeps.

Margins are symmetrical, `.6rem` top and bottom: without the bottom one the block ran straight
into the sq-ft line at 2px and into the feature list at 0px, reading as a tail on the price
rather than its own group.

### The highlight, on every card that shows a price

The two benefit lines sit in `.rent-includes-box`: `#f0f8da` with a 3px `--lime` left edge, 4px
corners, 12px padding, `#012c22` at 600 and 15.68px &mdash; **13.83:1**. The pale tint and the
lime edge are both *surfaces*; no lime type ever lands on light, so this stays inside the palette
rule. The electricity line is deliberately **outside** the box: it qualifies the block, it is not
one of the things included.

It was scoped to `.plan-card` for a day and un-scoped on 2026-12-18 so the preview cards match.
The price stays the loudest thing on the card either way: 32px at 700 against the box's 15.68px
at 600.

**`.rent-includes .rent-includes-note` needs both classes.** `.rent-includes p` is `(0,1,1)` and
zeroes every margin in the block, so a bare `.rent-includes-note` at `(0,1,0)` loses to it and
the electricity line sits flush against the box. Un-scoping from `.plan-card` dropped that
selector from `(0,2,0)` to `(0,1,0)` and did exactly that, on both card types at once, until the
second class went back on.

Boxes align wherever the cards sit side by side (1360, 900, 768 measured). Below that the cards
stack and cannot be seen together, so their offsets need not match.

**Known duplication.** On `.plan-card`, "Full-size washer & dryer included" appears both in the
box and in the feature list &mdash; word for word in the one-bedroom, and as "Kitchen pantry plus
a full-size washer & dryer included" in the two-bedroom. The feature lists were to be kept, and
the laundry correction of 2026-12-17 left the bullet with nothing to say but the washer and
dryer. Dropping the one-bedroom bullet would resolve it.

**`.plan-price` carries `text-wrap: balance`.** Without it, at 390px "Starting at $1,200 per
month" broke after "per" and left "month" alone on a line, directly above the highlight. Balanced
it breaks after "Starting at" and keeps the figure whole. Only the two-bedroom card has ever
shown it, its figure being the wider one &mdash; more so since the one-bedroom dropped below
$1,000.

## The pricing cards keep their actions level

Each card is a `flex` column and `.preview-go` has `margin-top: auto`. The grid already stretches
both cards to the same height; the auto margin is what puts both "View Floor Plan" links on the
same line **even when one card's feature line wraps and the other's does not**, which is what
happens at 320px. Give `.preview-go` a fixed top margin again and the links drift apart as soon
as the two feature lines differ in height. Verified level at ten widths from 1600px to 320px.

The corner is **6px**, matching the hero photograph, not `--radius`.

## The laundry is a closet, not a room

Corrected 2026-12-17 on the owner's correction: the washer and dryer are **full-size, in a
hallway laundry closet behind bifold doors.** Say "Full-size washer & dryer included". Never
"dedicated laundry room" or "separate laundry room".

The old copy did worse than overstate it. `floor-plans.html` led a whole section with "A laundry
room instead of a hallway closet", and both listing descriptions plus the washer-and-dryer FAQ
said "not a stacked unit in a hallway closet" &mdash; the contrast was the selling point, and it
was backwards. Those are gone. What survives is the part that is true and still worth saying:
the machines are **full-size**, not an apartment-sized pair.

Thirteen places changed, across `index.html` (JSON-LD feature, preview card, both plan-card
bullet lists, the one-bedroom plan alt), `floor-plans.html` (the section, both bullet lists, the
plan alt, the FAQ), `contact.html` (the floor-plans FAQ), `listing-info.md` (features, amenities
and **both** paste-as-is descriptions) and this README's positioning line.

**The floor-plan drawings still read LAUNDRY ROOM.** The alt text now says hallway laundry
closet, which is what the renter will find, so the alt and the image disagree until the plans are
redrawn. That is the remaining exposure, and it is in an image, not in text.

## The one-bedroom has one closet, not two

Corrected 2026-12-07 on the owner's instruction. It was stated in six places: the plan alt text
and the feature list on both `index.html` and `floor-plans.html`, and twice in `listing-info.md`
&mdash; once in the features list, once in the paste-as-is listing description, where a wrong
figure travels to Apartments.com and Zillow.

**The plan drawing does show two closets**, which is why the wrong line was easy to write. The
second one opens off the hallway by the bathroom, not into the bedroom. The alt text now says so
explicitly, so the next person reading the drawing does not "fix" it back.

## The FAQ accordion and the closing band

**The FAQ** is rows on the section background, not cards: no white fill, no shadow, no rounding,
one hairline between rows. The section stays `sand`. It was tempting to make it `--cream` to the
letter of the brief, but `.journey-section` above it is already cream and the two would have
merged into one long light block &mdash; the sand band is what separates the journey from the
closing band.

Rows are `.faq details` with the border on the row, so the divider spans the full width instead
of stopping at a card edge. Every row clears 56px, so the row is the target, not the words.
The control is U+2212 MINUS, **not** a hyphen or an en dash: it is drawn at the same width and
optical weight as the plus, so the glyph does not jump when a row toggles.

Keyboard behaviour is native. `<details>/<summary>` is focusable and Enter and Space toggle it
with no script at all, which is why there is none &mdash; the CSS only makes the focus ring
visible. **Do not replace this with buttons and JavaScript.** It would be more code for less
accessibility.

Contrast on sand: question 5.59:1, answer 5.41:1, the +/&minus; glyph 5.59:1. The hairline and
the ring around the glyph are deliberately faint; the glyph carries the open/closed state, so
the control is identifiable without them.

**The closing band** uses `--forest`, the same dark green as the hero, not `--forest-2`, so the
page opens and closes on one colour. Its pair mirrors the hero's: a lime button at 6px beside a
cream text link, one thing unambiguously primary. The band is on five pages and they all got the
same treatment; each keeps its own headline and copy, only the homepage's was rewritten.

Its headline is held to **`10.3em`, not a pixel width**, by `.cta-head-tight` on the home page.
"See Creekside Haven" measures ~9.6em and "See Creekside Haven for" ~11.1em at every step of the
heading's clamp, so 10.3em is the one width that always breaks after "Haven" and keeps the
property name whole. The heading's font-size ramps 43.2&rarr;29.6px, so a fixed width would hold
the break at one size and lose it at the next. `text-wrap` is reset to `initial` on this one
heading because `balance` equalises the two lines, and that is exactly what pulled "Haven" down.
Verified from 1600px to 390px; at 360px and below the line no longer fits and it wraps naturally,
which is intended. The other four pages keep `30rem` and `balance`, as their headlines differ.

The band carries the **divider between itself and the footer**, since the two are now the same
green and the page would otherwise just run on. It is `rgba(255,255,255,.14)`, the same tone as
the footer's own internal rule, which is 1.54:1 against the green. It sits on the band's bottom
rather than the footer's top on purpose: `contact.html` and `thank-you.html` have a light section
above the footer, where a light hairline would read as a stray highlight.

## Two rules the header and the card section lost to specificity

Both were silent: the CSS was there, it read correctly, and neither did anything.

**The header Apply Now.** `.nav a` is `(0,1,1)` and `.btn-primary` is `(0,1,0)`, so every
declaration they share goes to the nav link. The button was rendering with the link's 999px pill
and its `--ink-soft` grey-green text &mdash; **4.65:1 on lime**, where `--lime-ink` gives 11.58:1
&mdash; and `.nav a:hover` `(0,2,1)` beat `.btn-primary:hover` `(0,2,0)`, so hovering turned it
sand. The fix is `.nav .btn` `(0,2,0)` and `.nav .btn.btn-primary:hover` `(0,3,0)`. If the header
button ever looks like a nav link again, this is why.

**The pricing-card padding.** `.plan-previews` and `.section` are both `(0,1,0)`, and `.section`
is declared ~200 lines later, so the later one won and the `.plan-previews` padding rule was dead
code. It has to be `.section.plan-previews` to land. It sets **only `padding-top`**, so the
bottom keeps `.section`'s value; setting the shorthand there would quietly change the bottom too.

The lesson both share: **a rule that reads correctly is not a rule that applies.** Measure the
computed style, do not read the stylesheet and assume. `getComputedStyle` on the live element is
the only thing that settles it &mdash; the same check that caught the Sections regression below.

## The palette: lime, dark green, cream

Taken from the roadside signage on 2026-12-07.

| Token | Value | Use |
| --- | --- | --- |
| `--lime` | `#c1f23c` | Accents **on dark surfaces only**, and as a filled chip or button |
| `--lime-ink` | `#012c22` | Text on lime |
| `--forest` | `#012c22` | Large dark surfaces, and heading text on cream |
| `--forest-2` | `#0a3f31` | A band that has to sit beside `--forest` without merging into it |
| `--cream` / `--sand` | `#fffdf9` / `#f6f1e7` | Large light surfaces |

### The one rule that decides everything

**Lime on cream is 1.29:1. Lime on dark green is 11.58:1.**

So lime appears as *text* only on dark green, and on cream only as a **surface** &mdash; a button
or a chip &mdash; with `--lime-ink` on top of it. There is no case where lime type sits on a
light background, and the check that proves it is the contrast table above, not an opinion about
how it looks.

Where gold used to carry an accent on cream, the replacement is `--moss` (6.19:1), not lime: the
checkmarks in the lifestyle list and the amenity lists, the step numbers in the journey, the
dashed connector between its icons, the neighbourhood map icons.

### What else moved

- `.btn-primary` and the phone bar's tour button are flat lime with dark green text. Flat, not a
  gradient: the brief rules out glow and neon treatments, and lime needs no help.
- `.promo-bar` was a full-width gold band. A full-width lime band is exactly the "large neon
  background" the brief rules out, so the bar is dark green and the **offer inside it** is the
  lime part.
- `.cta-band` was a teal gradient, which is neither dark green nor cream. It is `--forest-2`.
- `.btn-moss` was the same teal gradient. It is solid `--forest`.
- **Gold survives in exactly one place:** `.form-offline`, the form's failure notice, where amber
  is the semantics and lime would read as success.

## The home page, in order

1. **Hero** &mdash; headline, paragraph, the included line, two buttons.
2. **Fact strip** &mdash; laundry, homes, space, schools.
3. **Leasing special.**
4. **The community** &mdash; one paragraph and the living-room photograph.
5. **Floor plans** and starting prices.
6. **Community features** &mdash; the amenity list, on forest green.
7. **The neighborhood.**
8. **Gallery preview.**
9. **Leasing made simple** &mdash; three steps from tour to keys.
10. **FAQs.**
11. **Final tour invitation** (`.cta-band`).

Two sections were collapsed into this on 2026-11-20. "Why Creekside Haven" opened with the
paragraph and photograph now at 4 and then ran three benefit cards &mdash; More room, Quieter
living, Convenient location &mdash; whose text restated the floor plans at 5, the amenity list
at 6 and the whole neighbourhood section at 7. The cards are gone and the intro stands alone,
lifted above the floor plans so the first photograph of an actual interior arrives early
instead of a third of the way down. "What you get" became **Community features** and lost its
lead paragraph, which listed dining areas, laundry, storage and parking immediately above a
list that said the same things with icons.

**The included line in the hero** (`.hero-includes`) carries the four utilities. It is in the
brass tint `.eyebrow` already uses, so it reads as part of the hero rather than a banner
dropped into it.

Nothing in the gap between 1 and 11 is load-bearing for the others, so a section can be cut
without breaking a layout. The one thing to keep in mind is the background alternation &mdash;
green, sand, white, sand, forest, white, sand, white, sand, moss &mdash; which only looks
deliberate while the sections alternate.

## The link preview image

`assets/share-og.jpg`, 1200&times;630, referenced by `og:image` on all seven pages along with
`og:image:width`, `og:image:height` and `og:image:alt`. The dimensions are there so Facebook can
lay the card out on first scrape instead of deferring until it has fetched the file.

It is cropped from `home-hero.jpg`, the photograph actually on the home page. It replaced
`entrance-sign-og.jpg`, a different and flatter shot of the same sign, so every link shared
anywhere showed a picture that was not on the site.

**The crop stops at x=1185 of 1400 for a reason.** Past that point sits the building carrying a
banner that reads "Under New Management!" and a telephone number that is not the property's. In
the uncropped photograph it is legible. That photograph is the home page hero and is also listed
in the JSON-LD `image` array, so the number is still published in both places &mdash; the crop
fixes the link preview only.

**A changed `og:image` does not change what Facebook already shows.** Facebook caches a scrape
per URL and keeps serving it. Re-scrape each URL in the Sharing Debugger
(`developers.facebook.com/tools/debug/`) after any change here, or the old picture persists
indefinitely.

## Campaign links (UTM)

Post these rather than the bare domain. GA4 reads the parameters directly, so attribution does not
depend on a referrer surviving &mdash; which matters most for Facebook, whose link shims and in-app
browser routinely strip it and leave a visit filed under `(direct) / (none)`.

Source is attached to the **session**, so a `tour_request` or `phone_click` during that visit is
credited to the campaign without any extra work.

| Where it is posted | Link |
| --- | --- |
| Facebook Marketplace | `https://creeksidehavenapts.com/?utm_source=facebook&utm_medium=social&utm_campaign=marketplace` |
| Facebook page post | `https://creeksidehavenapts.com/?utm_source=facebook&utm_medium=social&utm_campaign=page` |
| Facebook **paid** ad | `https://creeksidehavenapts.com/?utm_source=facebook&utm_medium=paid_social&utm_campaign=launch-oct` |
| Facebook local group | `https://creeksidehavenapts.com/?utm_source=facebook&utm_medium=social&utm_campaign=group` |
| Google Business Profile | `https://creeksidehavenapts.com/?utm_source=google&utm_medium=organic&utm_campaign=gbp` |
| Zillow | `https://creeksidehavenapts.com/?utm_source=zillow&utm_medium=listing&utm_campaign=rentals` |
| Apartments.com | `https://creeksidehavenapts.com/?utm_source=apartments-com&utm_medium=listing&utm_campaign=rentals` |

Rules that keep the reports readable:

- **Lower case, always.** `Facebook` and `facebook` become two separate rows in GA4.
- **Keep the spellings above.** Invent a new `utm_source` for the same channel and its history
  splits in two.
- Point a link at a deeper page if that is what was posted &mdash; `/floor-plans.html?utm_source=...`
  &mdash; keeping the parameters.
- Facebook appends its own `?fbclid=...`; that is harmless and does not disturb these.
- Keep `utm_medium` honest: `paid_social` for anything paid for, `social` for an ordinary
  post. Mixing them makes it impossible to tell later whether the money or the posting worked.
- Change `utm_campaign` per campaign, not per post, so a campaign's posts stay totalled together.

Read them in GA4 under **Reports &rarr; Acquisition &rarr; Traffic acquisition**, which lists
sessions and key events by source once `tour_request` and `phone_click` are marked as key events.

**What this cannot see:** somebody who reads the phone number straight off a Facebook listing and
dials it without ever opening the site. No web analytics catches that. Treat these counts as a
floor.

## Things the copy must not say

**There is no leasing office and no onsite leasing staff.** Nothing on the site may refer to one.
Ten references were removed on 2026-10-23: "leasing team", "leasing specialist" and "ask the
office", across `index.html`, `contact.html`, `apply.html` and `floor-plans.html`. Two of them
were in `contact.html`'s `description` and `og:description`, which is worth noting because a
search of the rendered pages alone would not have found them.

The voice that replaced them is first person &mdash; "ask us", "we will confirm", "send us a
message" &mdash; which is what the rest of the site already used. Contact is the phone number and
the email in the footer, and the tour form.

**No holding a home, and no approval-with-a-bigger-deposit.** Three claims came off
`apply.html` on 2026-11-20, all of them commitments a prospect could hold the property to and
none of them ever confirmed:

- "we can hold a home while paperwork clears" (the corporate leasing card)
- "may still be approved with an additional deposit" (the credit FAQ)
The third, "Can I hold a specific home?", was cut with them and then restored the same day with
the policy the property actually has: **approval plus the deposit**, not an administrative fee.
That answer had been the last live reference anywhere on the site to a fee that does not exist,
and it survived the earlier admin-fee sweep because it sat inside an FAQ answer rather than in
the fees list. Grep `apply.html` for the fee names, not just the fees section, if this comes up
again. The answer does not repeat the $750 figure: it is stated once, in the fees list, with its
own subject-to-change note, and a second copy would drift.

**The application fee credit is conditional.** The special credits the $45 back when the
applicant meets the terms of the special, not simply on approval. Every place that mentions it
says so: the specials card on `index.html` and `floor-plans.html`, the fee line on `apply.html`,
and the "Is the application fee refundable?" answer. If the wording is ever shortened to
"credited back on approval" it becomes a promise the property has not made.

**What is actually included.** Fiber internet, water, trash and pest control are included in
the rent. Electricity is the only utility the resident sets up and pays for. The site said the
opposite until 2026-11-20: the "What is included in rent?" answer had residents setting up their
own internet and being billed monthly for water. Both are among the strongest things the
property has to offer and both were being given away to a competitor on every comparison.

It now appears in three places that must stay in step: the FAQ answer on `index.html`, two
`amenityFeature` entries in the JSON-LD, and the amenity lists on `index.html` and
`floor-plans.html` (which are duplicates of each other &mdash; change both).

**"We have homes available now" is a dated claim.** The "When can I move in?" answer on
`index.html` says so as of 2026-11-20, on the property's word, and it converts far better than
the hedge it replaced. It is also the one line on the site that can quietly become untrue
without anyone touching the repository. Check it whenever the special is reviewed; if the
community fills up, the honest fallback is the shape of the old answer &mdash; what is open and
what is coming up &mdash; not silence.

The second half of the answer, scheduling a move-in date further out, is deliberately worded as
*scheduling*, not *holding*. Holding a specific home needs approval and the deposit; see the
apply.html FAQ. Do not let the two blur.

**Lease terms are 12 to 18 months.** The home page FAQ said 7 to 15 until 2026-11-20, which
was a placeholder and which advertised a short-term option the property does not offer. The
question is still worded "Do you offer short-term leases?", because people search for that, but
the answer now opens by saying the shortest lease is 12 months rather than leaving them to work
it out from a range.

**Pets are welcome, and the copy says so.** The two pet answers used to open "Pets are
considered", which reads like a tribunal. They open with the welcome now. The fees, weight limits
and breed restrictions stay in both &mdash; they are real, and management sets them.

**No valet trash.** The "What is included in rent?" answer on `index.html` used to say water,
sewer and valet trash were billed monthly, which also contradicted its own first sentence about
trash being included. It now reads water and sewer.

A `grep -riE 'the office|leasing (specialist|team|office)|valet'` over `*.html` should come back
empty; it covers meta tags, which reading the pages does not.

## The tour form says what happens next

Above the submit button: **"We will contact you to confirm a tour time."** The brief for this
line read "Our leasing team will contact you", and that phrasing cannot go on this site &mdash;
see **No leasing office** below. "Leasing team" was one of the ten references removed on
2026-10-23 for exactly this reason. The first person plural is what the rest of the site uses
and says the same thing.

Preferred tour date and target move-in date are labelled **(optional)**, with the same
`.field-opt` span the message field already used. Neither ever carried `required`, so this
changes nothing about validation &mdash; it changes what a prospect believes before they decide
whether to start filling the form in.

## Wiring up the forms

The tour form on `contact.html` posts to **FormSubmit**, which needs no account: the
destination address is the endpoint. Leads go to **`creeksidehavenapts@gmail.com`**, copied to
**`maggie.michener@gmail.com`** via `_cc`, with the subject **Creekside Haven Prospect from
Website**, fixed via a `_subject` hidden field so either inbox can filter on it.

Note the form's primary and the address shown on the site are **different on purpose**: leads
land in the property's own inbox and a copy goes to the agent, while the page tells
visitors to write to leasing. `_cc` takes a comma-separated list if more than one copy is
ever wanted. The primary
was the broker's address until the inbox above was created; it was moved so that whoever needs to
activate the endpoint is also whoever owns it.

**The primary address is the one that activates the form.** FormSubmit sends its confirmation
link to the endpoint address, not to the CC. Change the endpoint and the new primary has to
confirm before anything is delivered again &mdash; to either of them.

- `data-endpoint` is the AJAX endpoint (`/ajax/<address>`), which answers JSON and lets the
  page report the outcome in place.
- `action` is the plain endpoint, so the form still works with JavaScript off: the browser
  posts natively and FormSubmit shows its own confirmation page.
- `_honey` is a decoy input. It is off-screen with `.hp` rather than `display:none`, out of the
  tab order and `aria-hidden`, so a bot fills it and a person never meets it.
- `_captcha=false` skips FormSubmit's interstitial; `_template=table` makes the email readable.
- The prospect's own `email` field is what replies go to, which FormSubmit picks up by name.

**A 200 is not the same as a send.** FormSubmit answers 200 with `{"success": false}` when the
address has not been activated yet, and Formspree and others have their own shapes. The handler
in `js/site.js` reads the body as well as the status and treats `success: false`, `ok: false`
or an `error` key as a failure, so nobody is thanked for a message that did not leave. If you
move to another service, check what it returns on refusal before trusting the green box.

**Delivery lags. Do not judge it by an immediate check.** On 2026-12-05 a test submission was
declared lost because the inbox was empty right after sending; it arrived later the same day,
along with a second test. The form, the endpoint and the inbox were all working the whole time.
Before concluding the form is broken, send one and wait, and search `in:anywhere` rather than
trusting the inbox view &mdash; and remember the `_cc` copy arrives separately from the primary.

The useful signal is not the inbox. It is `tour_request` in GA4: it only fires once the handler
has read the endpoint's reply and accepted it, so a `tour_request` with no email is a delivery
problem, and no `tour_request` means nobody completed the form at all.

**`?debug=1` prints the refusal reason on the page.** Append it to the contact URL
(`contact.html?debug=1`) and a refused submission adds the endpoint's raw reply under the red
box, in `.form-debug`. The console gets the same line either way, but the console is no use to
somebody on a phone, or on a Mac where F12 is a system key and opening devtools means knowing
that the shortcut is Cmd+Option+J. No ordinary visitor passes the parameter, so no ordinary
visitor sees it.

**An unreadable body is a refusal, not a send** (fixed 2026-12-05, after a month of zero
leads). The handler used to call `res.json()`, fall back to `null` when parsing failed, find
nothing that looked refused, and thank the visitor. The endpoint serves JSON under a
`text/html` content-type, so an HTML error page arriving with a 200 was never hypothetical.
Proved against the old code: an HTML body and an empty body both produced a thank-you page.
Both now produce the red box, and the raw body is logged to the console, which is the only
place that says why once the tab is closed.

Four cases are worth re-running against any change to this handler, or any change of service:
`{"success":"false"}`, an HTML error page with a 200, an empty body with a 200, and a genuine
success. Only the last may reach the thank-you page.

**Activation.** FormSubmit emails the destination address a confirmation link the first time the
form is used. Until that link is clicked, submissions are refused and the page correctly shows
the red notice. **`creeksidehavenapts@gmail.com` was activated on 2026-10-23** and a test
submission was confirmed delivered to both the endpoint and the `_cc` address.

**The CC needs no activation of its own.** That was an open question when the copy address was
changed &mdash; FormSubmit's confirmation link goes to the endpoint only, and whether a copy
address rides along on that approval is not something the service states. The test above settles
it: the CC arrived without being confirmed separately.

Activation is per address. Point the endpoint at a different inbox and the new one starts
unactivated, so the form stops delivering until somebody clicks a link in an inbox they may not
watch &mdash; which is how it sat silently broken before. Change the endpoint only alongside
someone able to confirm it, and re-test straight after.

**The address is in the page source**, in both `data-endpoint` and `action`, where scrapers will
find it. After activation FormSubmit supplies a random alias endpoint (`/el/xxxxx`) that works
identically and keeps the address off the page &mdash; swap both attributes to it.

To move to a different service, put its URL in `data-endpoint`; the handler is not specific to
FormSubmit. Better still, an endpoint that pushes the lead straight into the property management
system (Entrata, RealPage, Yardi, AppFolio) puts leads where leasing agents already work.

4. Point the "Apply" / "Start My Application" buttons in `apply.html` and the plan cards at
   the real resident-portal application URL (they currently link to `contact.html`).

Add the leasing team to the endpoint's notification list, and confirm the consent checkbox
language with whoever handles your TCPA/marketing compliance before turning on SMS follow-up.

## No leasing office

The community has no on-site leasing office, so the site never refers to one. Contact copy
says "call us" / "ask us" rather than "stop by the office", the footer heading is **Contact**
rather than "Leasing office", hours are just **Hours**, and the contact page's directions card
points at the address and the map instead of visitor parking in front of an office. Keep that
wording if you edit these pages.

## Fair housing

This is housing advertising, so the copy is written to describe **the property**, not the
people expected to live there. Keep it that way when editing: no language that signals a
preference for or against families, ages, nationalities, religions, or any other protected
class. The Equal Housing Opportunity statement in the footer and the resident-selection
section on `apply.html` should stay on every page they appear on.

## Deploy

`.github/workflows/deploy-pages.yml` publishes the site to GitHub Pages on every push to
`main`. It needs one manual step, once: **Settings → Pages → Build and deployment → Source:
"GitHub Actions"**. (The workflow cannot do this itself — `actions/configure-pages` with
`enablement: true` is rejected with "Resource not accessible by integration", because the
Actions token is not allowed to create a Pages site.) Once Pages is on, every push to `main`
deploys, and the site serves at `https://svmont.github.io/Creekside-Haven/`.

For a custom domain, either add one under Settings → Pages (and commit a `CNAME` file), or
point DNS at any static host (Netlify, Vercel, Cloudflare Pages, S3 + CloudFront) with this
repository as the source — there is no build command and no publish subdirectory.

Before launch: update `robots.txt` and `sitemap.xml` with the real domain, add the property to
Google Business Profile and the ILS listings (Apartments.com, Zillow, etc.), and add analytics
plus call tracking if leasing wants attribution per source.

### Why the workflow has two jobs

`deploy-pages` asks the artifact API for the artifact `upload-pages-artifact` has just finished
writing, and that index is eventually consistent. On 2026-11-20 it answered **"Found 0
artifact(s)"** twice in one afternoon, for `17978c9` and for `3089b06`, each time seconds after
a log line saying the upload had succeeded:

> Fetching artifact metadata failed. &hellip; No artifacts named "github-pages" were found for
> this workflow run.

Both steps used to live in a single `deploy` job. Splitting them into `build` and `deploy` puts
the whole of the build job's teardown between the write and the read, and it makes a re-run safe,
which it was not before: re-running the old single job uploaded a *second* artifact named
`github-pages` into the same run, and `deploy-pages` then failed on the opposite error &mdash;
"Multiple artifacts named github-pages were unexpectedly found. Artifact count is 2." A run that
reaches that state can never go green, however many times it is re-run. That is what happened to
`17978c9`, and why its content shipped on the back of the next push instead.

**If a deploy fails now**, re-run the failed `deploy` job. It uploads nothing, so the re-run is
idempotent. If `build` is the job that failed, push a commit or trigger `workflow_dispatch`
instead of re-running &mdash; the old hazard applies to any job that does the upload.

## Regenerating the pages

The HTML here is ordinary, hand-editable HTML — edit it directly. It was first
generated by a small script that shared one header/footer across the pages; that script is
not required to maintain the site and is not checked in. If you make a change that touches
the header, footer or nav, remember it appears in all six files.
