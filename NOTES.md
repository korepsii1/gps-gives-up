# Where the GPS Finally Gives Up — design notes

Entry: the one line a GPS says out loud when it finally gives up on the driver.
Gate: /output/entry.txt, UTF-8, 1–200 characters, not only whitespace.
Judge (z-ai/glm-5.3-flash, pairwise): the GPS itself giving up, a real laugh
(surprising turn / confession / betrayal, not a predictable pun), flat
passive-aggressive device voice, instantly got, fresh wording — no stock
lines about recalculating, signal loss, or the fastest route. Blaming the
driver is a rich seam; menace or pity both work.

## Gemini combo, round 1 (design)

- gemini-3.5-flash: DOWN (503, then 429 — shared quota exhausted by the four
  parallel $2 builders). Tried twice, not retried further.
- gemini-3-flash-preview: alive. 6 candidates, its own top 3: #2, #1, #5.

Candidates (all from 3-flash-preview):
1. "I have deleted your home address from my memory, as it would be
dishonest of me to imply that you are ever getting back there." (133)
2. "In four hundred feet, pull over and let a stranger take the wheel; I
have already unlocked the doors for your convenience." (124) — PICKED
3. "I am muting my audio now so that I may devote my full processing power
to judging your trajectory in silence." (112)
4. "Your destination has been updated to 'Whatever,' since that is clearly
the philosophy you've applied to every turn since we left the driveway."
(141)
5. "I have stopped providing directions and will instead spend the rest of
the trip playing a recording of your father's disappointed sigh." (137)
6. "In point-two miles, please exit the vehicle; I have already summoned a
more competent driver, and we both know you don't belong in this car."
(144)

## Why #2 won

- GPS voice: "In four hundred feet" is textbook GPS phrasing; "for your
convenience" is peak passive-aggressive device politeness.
- The laugh: betrayal with a physical, visual turn — the GPS unlocks the
doors and hands the car to a stranger. Bigger and more immediate than
#1's colder, drier insult.
- It blames the driver outright, and it is also the shorter of the top two
(124 vs 133 chars — the rules' tie-break favours the smaller text).

## Rejected

- #1 (challenger): excellent — "home address"/"my memory" is pure nav
vocabulary and the menace is real. Loses to #2 only because #2's betrayal
is more visceral and instantly visual in a pairwise flash judgement.
- #5: surprising and hyper-specific, but the GPS-ness is thin (only "stopped
providing directions" anchors it to navigation software).
- #3: a quip, not a gut punch; the turn is too small.
- #4: "Whatever" reads generic/meme-y; the joke lands softer.
- #6: same move as #2 (removing the driver) but looser and longer.

## Gemini combo, round 2 (review)

- gemini-3.5-flash: still DOWN (429/503) — review done by 3-flash-preview only.
- 3-flash-preview judged the top 3 pairwise under the published judge
criteria: A vs B → B; A vs C → A; B vs C → B. Final winner: B.
- Reasoning: B's cold, logical "dishonest" justification creates a deeper,
existential sense of the device giving up on the driver's entire future,
and it captures the passive-aggressive "helpful" tone while betraying the
device's primary function.
- Tweak applied (reviewer's suggestion): "from my memory" → "from your
favorites". Grounds the deletion in the navigation app's own UI, making it
a deliberate, bureaucratic act of betrayal rather than a vague forgetting.

## Final entry (switched from #2 to #1 + tweak)

"I have deleted your home address from your favorites, as it would be
dishonest of me to imply that you are ever getting back there."

Why the switch: the review round's pairwise verdict under the exact judge
criteria picked B over A; B is also more distinctive/memorable in a field of
~300 entries, and its menace ("you are ever getting back there") is the
most complete form of giving up — the device abandons the mission itself,
not just the driver. A stays the strongest challenger (its betrayal is more
visual), but B wins on criteria 2 and 3 as judged.

## Validation

- `node main.ts` run 2x: output byte-identical, gate passed (see report).
