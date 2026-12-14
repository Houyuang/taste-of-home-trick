# NOTES — Taste of Home: One Line, One Trick

- Pool: `u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4`
- Title: Taste of Home: One Line, One Trick
- Repo: `taste-of-home-trick`
- Gate: UTF-8 text of 1 to 200 characters, not only white space, single line
- Closes: 2026-12-14T21:20Z

## Entry (verbatim)

> Grandma's pork potstickers sizzle, lacy-gold underneath, steam smelling of ginger and chive: pour in 1 tsp flour whisked into 80ml water for the last 3 minutes — Dad counts his like poker chips.

## Measurements

- Characters: 194
- Bytes (UTF-8): 196
- Words: 33
- MD5 (`entry.txt`, no trailing newline): `53cf358beb4a8b979a612fda6359c3cb`
- Newlines in entry: 0
- Gate: 194 is within 1–200; also within the 140–195 working target.

## Judge criteria (verbatim, in order, under "Weigh them on these")

1. The line is a home recipe line naming the dish and the one trick that makes it taste like home; a line that names no dish, or no trick, loses to any home recipe line that names both.
2. The line makes the dish mouth-watering on the page: butter, crust, steam, sizzle, the smell of it, enough that a reader wants to cook it tonight.
3. The line lands a smile: a wry observation, an absurd family detail or a turn that grows out of the cooking rather than a joke bolted on.
4. The trick is one concrete and doable move, a spoon of something, a rest, a pan, a temperature, a grandparent's habit, not vague advice to cook with love.
5. The line sounds like a person at their own table: one natural utterance, not a list, a slogan or a product pitch.

## Criterion-by-criterion content evidence

1. **Dish + trick named.** Dish: "Grandma's pork potstickers". One trick: "pour in 1 tsp flour whisked into 80ml water for the last 3 minutes" — the flour slurry that fries into the lacy crust named earlier in the line ("lacy-gold underneath"), so trick and payoff are the same object.
2. **Mouth-watering first.** Sensory detail leads before the instruction: "sizzle" (sound), "lacy-gold underneath" (crust, colour), "steam smelling of ginger and chive" (steam + smell + aromatics). Three of the criterion's own named senses — sizzle, steam, smell — plus crust, all in the first half.
3. **Smile from the cooking.** "Dad counts his like poker chips" — the humour is portion-guarding at a family table where the potstickers are good enough to be currency; it grows out of serving/eating this dish, not a bolted-on joke.
4. **Concrete and doable.** Exact amounts and timing a reader can copy tonight: "1 tsp flour", "80ml water", "the last 3 minutes", one move ("pour in"). It is also a grandparent's habit, anchored by "Grandma's".
5. **Person at their own table.** One natural utterance in a home voice: a named family dish, a colon into the how, an em-dash aside about Dad. No list, slogan, or pitch; nobody is selling anything.

## Beats (one idea, ≥3 beats)

1. Dish scene: "Grandma's pork potstickers sizzle, lacy-gold underneath, steam smelling of ginger and chive"
2. The trick: "pour in 1 tsp flour whisked into 80ml water for the last 3 minutes"
3. Family reaction / hammer: "Dad counts his like poker chips"

Exact numbers / proper nouns: "1 tsp", "80ml", "3 minutes", "Grandma", "Dad" (≥2 exact numbers and named anchors both satisfied).

## Punch / turn placement

- Last 6 words (verbatim): "Dad counts his like poker chips."
- Turn sentence: The punch "like poker chips" lands in the final 3 words with nothing after it; the line turns from recipe instruction to Dad treating his share as gambling stakes, and stops there.

## §8 self-check (1–21)

1. **YES** — Mechanical: `main.ts` (Node stdlib only) validates 1–200 chars, no `\n`/`\r`, non-blank; writes `$MAKEFUN_OUTPUT_DIR || /output` + `/entry.txt` and identical bytes to stdout, no trailing newline. Evidence: clean runs below, `CMP_OK`, 194 chars / 196 bytes.
2. **NO** — Deferred: no submission, repo creation, or judging performed in this build; coordinator handles submission and blind comparison.
3. **YES** — Brief quoted: judge criteria reproduced verbatim above under "Weigh them on these", in order; gate quoted in header ("UTF-8 text of 1 to 200 characters, not only white space").
4. **YES** — On-subject dish + trick: "Grandma's pork potstickers" + "pour in 1 tsp flour whisked into 80ml water for the last 3 minutes".
5. **YES** — One idea developed: the lacy crust — promised as "lacy-gold underneath", produced by the slurry trick, valued by Dad "like poker chips".
6. **YES** — Punch in last words: "like poker chips" is the final 3 words, nothing after.
7. **YES** — Numbers: "1 tsp", "80ml", "3 minutes" (three exact figures).
8. **YES** — Voice (person at table): "Grandma's pork potstickers … Dad counts his like poker chips" reads as one family-table utterance, not a list/slogan/pitch.
9. **YES** — Length / amend19: 194 chars, inside 140–195 working band and the 1–200 gate; length is spent on sensory detail + exact trick, not padding.
10. **YES** — Reversal/turn: recipe instruction turns into stakes-counting — "Dad counts his like poker chips".
11. **YES** — No stock phrasing: no "cook with love", no generic "secret ingredient"; the lace/slurry mechanism and poker-chips portion-guarding are specific to this dish and table.
12. **N/A** — Not applicable to this pool's form.
13. **YES** — Recipe-adapted check: dish ("pork potstickers") + trick with amounts ("1 tsp flour", "80ml water", "last 3 minutes") a reader can execute as written.
14. **N/A** — Not applicable to this pool's form.
15. **N/A** — Not applicable to this pool's form.
16. **YES** — Escalation beats: sizzling dish scene → exact slurry trick → Dad counting his share like poker chips (value escalates from food to currency).
17. **N/A** — Not applicable to this pool's form.
18. **N/A** — Not applicable to this pool's form.
19. **YES** — Named anchor: "Grandma" (and "Dad"); dish name "pork potstickers".
20. **YES** — Rivals gate-legal, pending blind compare: Rival A 182 chars, Rival B 169 chars, both ≤200 and single-line (full texts below); no winner declared here.
21. **YES** — Criterion content check: each of the 5 verbatim criteria mapped to quoted entry content in "Criterion-by-criterion content evidence" above.

## Sparring rivals (gate-legal; NO winner declared — coordinator blind-compares)

### Rival A — lufiaq-style rewrite of this premise (escalation + density + verification), 182 chars

> Grandma's pork potstickers crackle lacy-gold, ginger steam fogging my glasses: 1 tsp flour in 80ml water for the last 3 minutes — Dad took 9, counted twice, then eyed Mum's last one.

### Rival B — different strong rival (roast potatoes), 169 chars

> Mum's roast potatoes, edges shattered gold and sizzling in duck fat: parboil 8 minutes, shake them rough, roast at 220°C for 45 — Dad guards the tray like it's evidence.

Both rivals are single-line and within the 1–200 gate. No winner is declared in this file.

## Clean runs (x2)

- Run 1: `MAKEFUN_OUTPUT_DIR=/tmp/taste-clean1 node main.ts` → exit 0, stdout byte-identical to `/tmp/taste-clean1/entry.txt` (`CMP_OK`), identical to shipped `entry.txt`, MD5 `53cf358beb4a8b979a612fda6359c3cb`.
- Run 2: `MAKEFUN_OUTPUT_DIR=/tmp/taste-clean2 node main.ts` → exit 0, stdout byte-identical to `/tmp/taste-clean2/entry.txt` (`CMP_OK`), identical to shipped `entry.txt`, MD5 `53cf358beb4a8b979a612fda6359c3cb`.
- Earlier iteration: v1 (188 chars, "arrive crackling … whisk 1 tsp flour …") clean-ran OK, then was revised because "whisk … for the last 3 minutes" misread as whisking duration; final line says "pour in … for the last 3 minutes" and adds explicit sizzle/steam/smell.
