# Google Ads — Creekside Haven

## What is actually live (2026-11-02)

A **Smart campaign**, not the Search campaign specified below. Account `254-007-0617` on
`creeksidehavenapts@gmail.com`.

| | |
| --- | --- |
| Budget | $15/day |
| Location | 254 Plez Morgan Dr, Montgomery TX 77356, 15 mile radius |
| Conversion | `creeksidehavenapts.com/thank-you.html` |
| Keyword themes | seven, each naming Montgomery TX |
| GA4 | linked during setup |
| Account time zone | Chicago (GMT-06:00) &mdash; **permanent, cannot be changed** |
| Promotion | spend $500 by **2027-01-01**, get $500 credit |

It began as a throwaway to get through signup, and stopped being one once its targeting was
fixed: Google had seeded it with `cypress apartments` (a Houston suburb 50 miles away) and
confined it to the Montgomery city limits, a town of about 2,500. Both are corrected, the
conversion points at the thank-you page rather than the contact page, and the copy is the
fair-housing-safe version. It is a real campaign now.

**The Search campaign below is an upgrade, not a replacement, and is deliberately not built yet.**
Its advantages are real &mdash; match types, 27 negative keywords, a complete search terms report
&mdash; but building it before knowing whether paid search produces leases here would be
speculative. Run the Smart campaign two or three weeks, watch `tour_request` and `phone_click`,
then decide with data.

What the Smart campaign cannot do, and what it therefore costs: no negative keywords, so clicks
from "studio" and "3 bedroom" searches get paid for and turned away; placements beyond Search;
and limited search terms reporting, so waste is hard to diagnose.

## Paused 2026-12-07, and why

The campaign is **paused**. It is not finished, and it is not a failure to be written off &mdash;
it is waiting for money that has been earned but not yet granted.

**What it spent and what it returned**

| | |
| --- | --- |
| November | $434.96 |
| 1&ndash;6 December | $90.80 (~$15.13/day) |
| **Total since the promo was redeemed** | **$525.76** |
| Clicks, last 7 days | 84, at $1.17 average CPC, 2.63% CTR |
| Monthly clicks, extrapolated | ~360 |

Against that, GA4 for the same month: **`tour_request` 3 users, `phone_click` 7 users.** Ten
people raised a hand, and the property's own tests are among the three. Several hundred visits a
month reached the site and almost nobody tried to make contact, while Google's diagnostics
correctly reported no serving issues. The campaign delivered traffic. The traffic did not
convert, and the contacts that did happen were not captured &mdash; see the note on the phone
below.

**Why paused rather than left running**

The $500 spend requirement is met; the Promotions page shows **Processing**. Google's own terms
settle the rest:

- *"Process: After the spend requirement is met, the system processes the ad credit. This can
  take up to 42 days."*
- *"Promotional credits cannot be used to pay for costs accrued before the credit was applied."*
- *"Advertisers normally have 60 days to spend their earned promotional credit after it has been
  added to their account."*

So every day between meeting the requirement and the credit landing is the property's own money,
unreimbursable, up to about **$600** across the full window. Pausing forfeits nothing: the
requirement is already met, and the 60-day clock does not start until the credit is granted.

**Before unpausing**

1. The ad copy below &mdash; the offer in, "gated" out.
2. The Display Network and Search Partner opt-out, which is a request to support, not a setting.
3. The phone. Seven people tapped the number in a month and none of them reached anybody. Buying
   more traffic into that is buying more of the same.

Watch the Promotions page for **Credits granted** to show a figure. If nothing has appeared 42
days after the requirement was met, Google's documentation says to contact support.

**Performance Max is being pushed hard** &mdash; on 2026-12-07 it appeared three times on one
screen, as a banner, a Recommendation card and a Quick Help article. The answer is still no, for
the reason given above: it spreads the budget across YouTube, Display, Gmail and Discover. The
same goes for auto-applying Recommendations.

**Dates to keep:** $500 of spend by 2027-01-01. The credit then expires 60 days after it is
applied, and nothing notifies you when it runs out &mdash; the card silently resumes paying.


Everything needed to build the Search campaign, in the order Google asks for it.
Every figure here is verified against the live site.

**Build a Search campaign, not Performance Max or Smart.** PMax spreads the budget across
YouTube, Display, Gmail and Discover, where nobody is looking for an apartment, and gives
almost no control. Search puts the money in front of people typing a query. At this budget
that difference is most of the result. If a wizard will not offer Search, look for
"Switch to Expert Mode".

## Settings

| Setting | Value | Why |
| --- | --- | --- |
| Campaign type | Search | Intent. See above. |
| Networks | Search only — **uncheck Display** and "search partners" | Display is where small budgets leak. |
| Locations | Montgomery, TX + 15 mile radius | **Never postcodes** — restricted for housing ads, and the radius is better anyway. |
| Location option | *Presence: people in your targeted locations* — not "interest" | Otherwise it shows to people merely reading about Montgomery. |
| Language | English | Add Spanish only if a Spanish enquiry can be answered. |
| Budget | $10–20/day to start | Raiseable any day. Not Google's suggestion, which is sized for Google. |
| Bidding | **Maximize clicks, with a max CPC of about $3** | See below. |
| Ad rotation | Optimise | Default is right. |

**On bidding.** Maximise conversions is the usual advice and it is wrong on day one: with no
conversion history the algorithm has nothing to learn from and spends badly while it guesses.
Start on Maximise clicks with a CPC cap, gather two or three weeks of real conversions, then
switch. The cap stops a single expensive click eating a day's budget.

**Declare the campaign as Housing** if asked. Targeting by age, gender, marital status,
parental status and postcode is blocked for housing ads in the US. This is the Fair Housing
Act, not a Google preference — do not work around it.

## Ad groups and keywords

Three groups, so the ad can match the search. All **phrase match** — broad match hands Google
latitude to spend on loosely related queries, which it will.

**1 — General**
```
"apartments montgomery tx"
"apartments for rent montgomery tx"
"montgomery tx apartments"
"apartment rentals montgomery tx"
"apartments for lease montgomery tx"
```

**2 — By bedroom count**
```
"1 bedroom apartment montgomery tx"
"2 bedroom apartment montgomery tx"
"one bedroom apartments montgomery tx"
"two bedroom apartments montgomery tx"
```

**3 — Nearby and landmarks**
```
"apartments near lake conroe"
"apartments near montgomery isd"
"apartments near downtown montgomery tx"
```

## Negative keywords — add these before launching

These matter more than the keywords. Without them you pay for clicks that cannot convert.

```
-for sale        -buy             -purchase        -realtor
-houses          -house           -home for sale   -rent to own
-3 bedroom       -4 bedroom       -studio          -efficiency
-hotel           -motel           -airbnb          -short term
-vacation        -weekly          -jobs            -hiring
-senior living   -assisted living -nursing home
-conroe          -woodlands       -willis          -magnolia
```

`-3 bedroom` and `-studio` are the ones people forget: there are exactly two floor plans, so
every one of those clicks is money spent on an enquiry that must be turned away.

The last row excludes neighbouring towns, which are separate rental markets with enough
volume to drain a small budget. Remove them if you would genuinely rent to someone searching
there.

**Deliberately not on this list:** `-section 8`, `-voucher`, `-income restricted`. Excluding
subsidy-related searches is a targeting proxy that sits close to the disparate-impact exposure
discussed in README.md, and the handful of wasted clicks is not worth the inconsistency.

## The ad

Responsive search ad. Give it everything; Google tests combinations and keeps what works.

**Headlines** (30 characters each, all verified in length)
```
Montgomery TX Apartments
1 & 2 Bedroom Apartments
From $1,100 a Month
Washer & Dryer Included
715-975 Sq Ft Floor Plans
Montgomery ISD Schools
Fiber Internet Included
Covered Parking Available
Creekside Haven Apartments
Minutes to Lake Conroe
Schedule a Tour Today
Separate Dining Room
See the Floor Plans
```

**Descriptions** (90 characters each)
```
Spacious 1 & 2 bedroom homes in Montgomery ISD. Full-size washer and dryer in every home.
715 and 975 sq ft plans from $1,100. Covered parking, fiber internet. Tour by appt.
Minutes from H-E-B, Kroger and downtown Montgomery. Near Conroe and The Woodlands.
A 48-home community in eight three-story buildings. Schedule a tour to see it yourself.
```

**Final URL**
```
https://creeksidehavenapts.com/
```
Google's auto-tagging handles attribution, so no UTM parameters are needed here — unlike
Facebook. Confirm auto-tagging is on under Admin → Account settings.

**Nothing in any of this names a protected class.** Keep it that way: no "families",
"professionals", "students", "seniors", "couples", "perfect for". Describe the apartments,
never the resident.

## Assets (extensions)

**Sitelinks** — four, each 25 characters with two 35-character description lines.

| Text | URL | Line 1 | Line 2 |
| --- | --- | --- | --- |
| Floor Plans | `/floor-plans.html` | 715 and 975 sq ft layouts | One and two bedrooms |
| Photo Gallery | `/gallery.html` | See the homes and grounds | Interiors and exteriors |
| Schedule a Tour | `/contact.html` | Tours by appointment | Request a time online |
| The Neighborhood | `/neighborhood.html` | H-E-B, Kroger, downtown | Minutes to Lake Conroe |

**Callouts** (25 characters)
```
Washer & Dryer Included
Covered Parking
Fiber Internet Included
Montgomery ISD
Separate Dining Room
Tours by Appointment
```

**Structured snippet** — header *Amenities*: Washer and dryer, Covered parking, Fiber
internet, Separate dining room

**Call asset** — (970) 620-2093. Add it **only if someone reliably answers.** A missed call
is a lead lost with no record, where a form submission waits in an inbox. Schedule it to
show only during hours the phone is answered.

## Before publishing

- [ ] Campaign type is Search; Display and search partners **unchecked**
- [ ] Location is Montgomery + radius, set to *presence*, no postcodes
- [ ] Business description contains **no** reference to who the apartments suit
- [ ] Product category is **Apartment Rentals** only
- [ ] All negative keywords added
- [ ] Budget is yours, not Google's suggestion
- [ ] Declared as Housing if asked

## The first two weeks

**Day 2, and twice a week after:** Campaigns → Insights → **Search terms**. This shows what
people actually typed, as opposed to what you bid on. Add every irrelevant one as a negative.
This single habit separates a campaign that improves from one that quietly wastes money.

**Once conversions are importing from GA4** (see README.md), switch bidding from Maximise
clicks to Maximise conversions. Not before — it needs the history.

**What good looks like** at this size: a handful of clicks a day, a cost per click in the low
single dollars, and leads arriving in the inbox. Judge it on leads, never on impressions or
click-through rate.
