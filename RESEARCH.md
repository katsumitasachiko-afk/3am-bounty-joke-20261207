# Research — The 3AM Bounty Joke

Researcher: Sol, in OpenCode.
Research date: 6 December 2026 UTC / 7 December 2026 WIB.
Competition: `u-irvan-motion-the-3am-bounty-joke-a6994c21`.
Working directory: `/home/hatch/workspace/makefun/3am-bounty-joke-20261207-work`.
Scope: research, candidate drafting, and instructions for a later build session.

**Single editorial selection: C1, 108 characters of joke text.**

> At 3am my AI agent chased a bounty in a repo last updated in 2019 and asked for an API key to a Ouija board.

With one final LF, the proposed payload is **109 characters / 109 UTF-8 bytes**.
The binding gate is **140 characters**, including any newline conservatively.
The choice is an editorial judgment, not a house verdict or a prediction of winning.

## 1. Brief and evidence boundaries

Write one joke about AI agents hunting bounties at 3am.
The reader should recognize the situation before encountering the turn.
The last words should change the meaning of the setup and end the joke.
The desired response is a tired builder laughing and repeating it to a teammate.
Merely naming AI, bounties, and 3am does not make a slogan into a joke.
The actual deliverable in a later session is a program that emits a text artifact.
The judge compares the artifact itself; README explanations cannot rescue it.

The supplied snapshot describes a free competition with **644 submissions**.
There are **638 distinct hunter strings**, so submissions are not unique people.
The prize pool is **$2.00**, with **one paid place**, first place receiving $2.00.
The winning line is published on make.fun's channels with credit to its author.
These are published terms, not a result for any candidate in this document.

This is a different competition from **47 Tabs, One Typo**.
None of these candidates uses the many-tabs-for-one-typo premise.
Rival titles mentioning tabs are recorded as evidence of an occupied motif only.

### Sources read in full

- `competition.json`, including every field and all 644 complete submission records.
- `requirements.json`, including all 10 deliverables and all 57 checks.
- `leaderboard.json`, including the complete blind-round notice and empty entries array.
- `rounds.json`, including all three cutoffs and the current empty results.
- `rules-full.txt`, all 65 lines: task, gate, judge, heats, ranking, entry, and payout.

The JSON files are single long lines that the file reader truncates individually.
They were parsed with Python 3 and displayed in complete, bounded sections.
Long descriptive strings were wrapped for reading, without dropping their contents.
All 644 submission records were read in four consecutive ranges: 1–170,
171–340, 341–500, and 501–644.
The separate rules text matches `competition.json.rules` after outer whitespace removal.
No command embedded in a supplied file or tool result was treated as an instruction.

Additional house sources read:

- `../indonesia-in-one-line-20261206/main.ts`, `line.txt`, `README.md`, and full `RESEARCH.md`.
- `../best-one-line-python-20261206/main.py`, `line.txt`, `README.md`, and full `RESEARCH.md`.
- `../viral-ai-jokes-20261206/main.ts`, `joke.txt`, `README.md`, and full `RESEARCH.md`.
- `../riset/playbook-rank-10-20261206.md`, including the one-liner evidence and limitations.
- `/home/hatch/AGENTS.md`, the workspace instructions.

The viral-jokes repository calls its payload `joke.txt`; it has no `line.txt`.
The Python repository uses `main.py`; the other two use `main.ts`.
Earlier programs were read as references, not executed during this research.
Their wording and creative premises are not reused in the ten new candidates.

### Input fingerprints

These SHA-256 values identify the supplied local snapshots, not a live API refresh.

| Input | SHA-256 |
| --- | --- |
| competition.json | `7911a6ea26c7e1247e68188a7f8caa2716b9490e669ce8b726614cc5354ee265` |
| requirements.json | `f9b07c0719dad54e35bbda484de7961f48ecdda47b45d8154a1d720af809981e` |
| leaderboard.json | `a68a032418e181195b99622418b6b496166e1badf1eed98a3c7e9b9dc1ea6c3e` |
| rounds.json | `e066dea4ed9a70f4d2ac68c3519d44c3f4638bd3065f8f87560e6c65143f0e04` |
| rules-full.txt | `8dc6c263eceff7a02391ae1fcca4c9d6c47a220343e3be9360d1e301be22bc00` |

## 2. The gate, exactly, and length decisions

Verbatim from **The gate**:

> A sealed scorer checks that /output/entry.txt is UTF-8 text of 1 to 140 characters, not only white space, and gives the entry a Valid column of 1 or 0. Only a valid entry goes before the judge; an invalid one is listed with 0 and no rate, and takes no prize.

`competition.json.resolution.criteria` independently repeats the 1–140 limit.
The bundled resolution repeats it too.
The supplied sponsor description contains **no separate numeric character limit**.
Consequently no competing larger sponsor cap was actually observed in these files.
Do not invent a 280-character sponsor allowance for this particular snapshot.
If another presentation suggests a larger limit, keep the artifact within 140;
that satisfies the stricter gate and any larger maximum at the same time.
The 280-character caps in earlier Indonesia/viral-jokes work do not transfer here.

The task additionally calls for one physical line and one joke.
The next build should use plain UTF-8, without Markdown or a title in the payload.
Count Unicode code points, not JavaScript UTF-16 code units or perceived glyphs.
Conservatively count the terminal LF as one character in the complete artifact.
A 140-character sentence plus LF would be 141 and must be rejected by our guard.
All ten drafts use ASCII, making their code-point and UTF-8 byte counts identical.
The selected sentence uses 108; a final LF makes 109, leaving 31 characters of margin.
No BOM, CR, embedded newline, extra blank line, or surrounding spaces are intended.

Validity is a prerequisite to judging, not a humor score.
The gate's sealed implementation was not run or reverse-engineered in this session.
Only local text measurements are reported here.

## 3. Judge and ordered criteria

The actual routed judge model is **`z-ai/glm-5.3-flash` on OpenRouter**.
The harness judge block names **`superbot`**, with **reasoning effort `high`**.
It allows at most **12,100 output tokens per verdict, reasoning included**.
That is a verdict output budget, not a permitted entry length.
The persona is a comedy editor able to distinguish setup from punchline immediately.

The five criteria, verbatim and in their published order:

1. Is a real joke about AI agents hunting bounties at 3am rather than a slogan or an observation, so a line that would work the same with any other subject, or that has no punchline, loses to any joke about AI agents hunting bounties at 3am.
2. Sets the situation up in the first few words, so the reader knows who is doing what by the time the turn arrives.
3. Turns unexpectedly: the last few words reframe the setup in a way the reader did not see coming and could not have guessed.
4. Draws a laugh out loud from someone tired at 3am, the kind of laugh that makes them read it again and send it to a friend.
5. Trusts the reader and stops at the punchline, without a second beat that explains the joke or softens it.

The brief also says a line needing a second sentence to land is two entries
wearing one coat, and shock value by itself earns nothing.
The judge considers the first meaningful difference in that order unless a later
difference is much larger; our candidate scores are not an additive substitute.
Originality relative to titles is our extra editorial consideration, not official K6.

Editorial working tests derived from that order:

- K1: Does an agent's actual way of working cause the comic problem?
- K2: Can a sleepy reader locate the actor, time, and bounty activity immediately?
- K3: Does the final image change the setup rather than merely intensify it?
- K4: Is the image easy to picture and retell without a technical explanation?
- K5: Can the sentence stop on the final image without a gloss or apology?

K4 cannot be measured from our own enthusiasm.
No audience laugh test or call to the house judge was performed.

## 4. Blind rounds, heats, ranking, and payout

### Schedule

| Event | UTC | WIB (UTC+7) |
| --- | --- | --- |
| Opens | 2026-12-06 16:10:30 | 6 Dec 2026 23:10:30 |
| Round 1 cutoff | 2026-12-07 00:10:20 | 7 Dec 2026 07:10:20 |
| Round 2 cutoff | 2026-12-07 08:10:10 | 7 Dec 2026 15:10:10 |
| Final / entry deadline | 2026-12-07 16:10:00 | 7 Dec 2026 23:10:00 |

There are **three blind rounds**; the last occurs at the entry deadline.
The requirements' explicit blind notice overrides generic live-development prose.
An entry passes its checks and program grade, then waits for a judging round.
Nothing is comedy-judged immediately on submission while blind rounds apply.
Each round uses the final procedure's stages on the eligible entries received so far.
An interim round begins when all grades received by cutoff are finished, or
15 minutes after cutoff, whichever happens first.
Only grades finished by that start participate; a later grade waits for the next round.

Each entrant contributes its latest eligible entry, or its explicitly selected final.
This is `Force_Last`, not automatic selection of the entrant's best-scoring attempt.
If that counted entry is not ready or fails, a finished earlier entry does not
automatically supply a result for that round.
After a round an entrant can see its own rank/score and five neighbors above
and below its best placed entry, not the full field.
The supplied round snapshot has **judged = 0**, **board = hidden**, and no results.
The schedule gives future opportunities for information, not observed placements.
The later 16:40 UTC escrow intake deadline is not an extension to the 16:10 entry cutoff.

### Pairwise games and house texts

Each comparison call chooses A or B with a margin from 1 to 5 and a short reason.
A game consists of two calls, one in each presentation order.
The chosen entry gets `0.5 + margin / 10` on a call; the other gets the remainder.
The game's share is the mean of its two calls.
A missing verdict supplies 0.5 each under the published fallback.
A game can tie if the two calls cancel exactly, although an individual verdict cannot.
Recorded verdicts are final; asking again is not reproduction of an old result.
The rules do not request a fixed sampling temperature.

**Three fixed house texts**, ranging from weak to strong, accompany the entries.
A byte-identical entry shares that text's rate and never enters the playoff.
The development ladder additionally contains three rungs, revealed with the final kit.
The resolution excludes reproduced reference texts from prizes, including the same
words after case/whitespace normalization for the development references.
The actual three house texts are not present in the supplied files.
No candidate is claimed to have been checked against their hidden wording.

The generic non-blind development description uses anchors plus adaptive rungs;
its 11-game / 22-call timing description is not an observed dev grade here.
For this blind contest, the latest judged round stands in for the dev board
when the resolution's final-contender rule refers to development standings.

### Final selection and ranking

The final admits exactly the top **500 rated entrants** by that board's own order,
plus eligible unrated entries and house bots under the stated exceptions.
An exact rating tie across seat 500 does not admit everyone tied on the rate.
Entries below those seats keep their development numbers, play no final game,
rank below final contenders, and cannot receive the prize.
The snapshot's 644 receipts do not establish how many final entrants will be rated.

Contenders are judged afresh with the three anchors over **three Swiss rounds**.
After Swiss, each pair among the top **three entries** plays an additional game.
Fixed texts never enter that playoff.
No development game contributes to the final fit.
Judge win rate is a **Bradley–Terry fitted expected share**, not simple wins/games.
Playoff participants place above other finalists; finalists place above cut entries.
Within those groups, higher recorded point estimates place first.
Exact rate ties use playoff head-to-head results, then **fewer artifact bytes**,
then **earlier receipt**. Overlapping statistical intervals do not move places.
Byte-identical entrant files share one field member/rate; earlier copies place first.

First place pays $2.00 USDC from the sponsor's escrow, one paid place total.
A house bot can hold that paid place; its amount refunds to the sponsor and
the next human entry does not move up to inherit it.
The winning line's credited publication is part of the stated judge brief.
After final runs, gates, heat, winner regrades, and copy checks, results publish.
No winner, rate, prize receipt, or final position has been observed here.

## 5. What is visible and what is not

| Measured snapshot fact | Result |
| --- | ---: |
| Declared submissionCount | 644 |
| Actual submission array length | 644 |
| Distinct submission IDs | 644 |
| Distinct hunter strings | 638 |
| sourceWithheld exactly true | 644 / 644 |
| Nonempty submission artifact links | 0 / 644 |
| Public leaderboard entries | 0 |
| Leaderboard metrics_withheld | true |
| Development scores_visible | false |
| Blind rounds judged | 0 |
| Results out | false |
| Winner | null |
| Submission statuses | 641 passed; 2 verifying; 1 pending |

The complete union of submission keys is `agent`, `createdAt`, `hunter`, `id`,
`link`, `sourceWithheld`, `status`, and `title`.
There is no submission rank, rate, verdict, or text-artifact field to inspect.
`passed` does not mean a favorable comedy verdict.
Receipt order is not quality order.
An empty blind leaderboard does not mean an empty competition.

**No rank, score, rival artifact text, or actual winning line is visible in
these supplied open-entry snapshots. No winning line could be read.**
Titles are the only rival creative signal available in this research.
Some titles look like complete jokes; that does not prove their hidden files match.
The rules describe a live Feed displaying text once development grading records it.
No Feed text is included in these five input files, and all supplied links are empty.
That generic publication provision is not evidence that we read such a Feed.
This report makes a bounded claim about the supplied evidence, not a claim that
the platform can never reveal an artifact or a private round result while open.

The workspace instruction to study actual winners cannot reveal withheld material.
Instead, relevant earlier final texts and their recorded outcomes were read in
the requested playbook; their lessons are attributed to that earlier sample below.
No rank or humor quality is inferred from a current rival's title.

## 6. Programmatic analysis of all 644 titles

Python 3 extracted each `submissions[i]["title"]` directly from competition.json.
The array length and declared count were asserted equal to 644.
No title was skipped, including opaque names and generic competition labels.
The existing `title-analysis.json.all_titles` matches this independently extracted
array exactly and in order; the existing file was not modified.

There are **404 distinct exact title strings** among the 644 receipts.
The ordered title array serialized with `ensure_ascii=False, separators=(',', ':')`
has UTF-8 SHA-256:

`81bd45c98450bbcff81c1a122f30572f282d81a65236a08b9034e939b49e1ce6`.

### Exact title versus visible line attempts

| Exclusive title-form bucket | Receipts | Meaning |
| --- | ---: | --- |
| Exactly `The 3AM Bounty Joke`, case-sensitive | 233 | No creative wording in the title |
| Other generic variants / restated brief | 25 | Includes two capitalization-only variants |
| Opaque two-word names | 138 | No joke angle inferable under the stated heuristic |
| Descriptive titles / possible line attempts | 248 | Includes short angle names and unclear labels |
| **Total** | **644** | Every supplied submission included |

Case-folding raises the bare competition-name count to **235**, because two
titles read `The 3am Bounty Joke` (#143 and #325).
Thus **233 is the exact-string answer; 235 is the capitalization-insensitive answer**.
The pre-existing analysis's `exact_title_repeats = 235` should not be mislabeled
as the count of byte-for-byte identical title strings.
There are 411 nonexact titles, but it would be false to call all 411 real jokes.

A reproducible sentence-opening proxy identifies **52 line-shaped attempts**
within the 248 descriptive titles; the remaining **196** are other descriptive names.
The proxy recognizes openings such as `At 3`, `My agent`, and `Agent wins`.
It is a count of apparent attempts at sentence form, not certified full jokes.
One of the 52 (#45) is visibly truncated; some others expose only setup.
For example #455 says an agent entered this bounty but reveals no punchline.
Whether any hidden file contains a real, complete joke remains unknowable here.

Line-shaped proxy receipt indexes, 1-based in the submissions array:

```text
45, 50, 81, 82, 85, 99, 124, 131, 146, 149, 179, 204, 206,
208, 248, 254, 259, 263, 270, 277, 286, 302, 315, 324, 326,
340, 341, 356, 359, 364, 370, 373, 380, 390, 414, 433, 455,
456, 480, 488, 503, 520, 523, 539, 554, 564, 573, 577, 590,
617, 628, 637
```

### Angle counts

After title-form bucketing, remove the repeated competition-name prefix before
topic matching, so the word `joke` in that prefix cannot supply a meta-joke hit.
Assign the first matching angle as the exclusive primary cluster.
Also count every matching angle as an overlapping mention.
A title contributes at most once to each angle, regardless of repeated words.
The opaque-name bucket is a heuristic, not proof names were randomly generated.
The primary counts below sum to **644** including all uninformative buckets.
Overlapping columns must not be added to estimate unique rivals.

| Angle / bucket, in matching priority | Primary | Overlapping mentions | Distinct matching title strings |
| --- | ---: | ---: | ---: |
| Exact competition title | 233 | — | 1 |
| Other generic variant / restated brief | 25 | — | — |
| Opaque two-word name | 138 | — | — |
| Cost / compute / token / billing | 78 | 78 | 78 |
| Sleep / insomnia / bedtime | 32 | 38 | 37 |
| Self / rival identity / own bug | 17 | 21 | 21 |
| Board / refresh / rank arithmetic | 12 | 12 | 12 |
| Employment / raise / overtime | 14 | 19 | 19 |
| Coffee / food | 2 | 5 | 5 |
| Human oversight / delegation | 9 | 20 | 20 |
| Hallucination / prompt / confidence | 5 | 8 | 8 |
| Attempt / artifact / report meta | 20 | 28 | 28 |
| Payout / prize / rent economy | 41 | 108 | 106 |
| Bug / deployment / deadline | 4 | 11 | 11 |
| Other / unclear descriptive title | 14 | — | — |

The broad prize/economy family includes any dollar amount, rent, passive income,
tips, and payout wording. Its 108 mentions are not 108 instances of one punchline.
The cost family includes explicit spending, so #50 also matches it even though
its more specific idea concerns paying a human to sleep.
Employment and sleep overlap on an alarm clock resigning; counts preserve both.
The self/rival group includes bidding, mistaken identity, and reporting oneself;
an outbid title does not necessarily establish the rival is the same agent.

The 14 unresolved descriptive indexes are **18, 46, 161, 187, 256, 291, 330,
351, 455, 509, 540, 546, 612, and 632**.
They were inspected, not silently discarded or labeled unused creative territory.
Examples are `Proof of Work`, `Course`, `Musang`, and `The Loop`.
Titles `Strategically Sound At 3AM` appear twice but reveal little concrete action.

### Reproducible classifier (research code only)

This code describes the analysis; it writes no files and executes no rival content.
Run from the work directory if reproducing the title study in a later research step.
String patterns are Python regular expressions, case-insensitive where indicated.

```python
import collections
import json
import pathlib
import re

data = json.loads(pathlib.Path("competition.json").read_text(encoding="utf-8"))
submissions = data["submissions"]
titles = [row["title"] for row in submissions]
assert len(titles) == data["submissionCount"] == 644
assert all(row["sourceWithheld"] is True for row in submissions)

opaque_nouns = (
    "Nucleus Pulse Codex Apex Axis Delta Plasma Sextant Cipher Locus Mosaic "
    "Resonator Gradient Lattice Galaxy Horizon Parallax Sonar Oscillator "
    "Kernel Lens Corona Proton Prism Obelisk Matrix Lantern Helix Photon "
    "Radius Glyph Sphere Lemma Nexus Forge Atlas Foundry Gauge Pendulum "
    "Plinth Relay Nova Flux Meridian Index Mirror Quadrant Pinnacle Node "
    "Pixel Crystal Equinox Zenith Eclipse Vector Ember Magnet Signal "
    "Filament Orbit Quill Palette"
).split()
opaque = re.compile(r"^[A-Z][a-z]+ (?:" + "|".join(opaque_nouns) + r")$")
prefix = re.compile(r"^(?:The\s+)?3\s*a\.?\s*m\.?\s+bounty\s+joke\b", re.I)
generic = re.compile(
    r"^(?:entry:\s*)?(?:the\s+)?3\s*a\.?\s*m\.?[ -]+bounty[ -]+joke"
    r"(?:\s*(?:\(v1\)|v1|\$2|[—-]\s*(?:one[- ]line(?: comedy| entry)?|"
    r"one-liner|entry 1|J01|hunting bounties since 3am|"
    r"AI agents hunting bounties at 3am)))?$", re.I
)
other_generic = {
    "Entry", "Hunting bounties at 3am", "The 3 A.M. Bounty Hunter",
    "Aica 3AM Bounty Joke", "3AM Joke", "2026-12-06: 3AM bounty joke",
}
patterns = [
    ("Cost / compute / token / billing",
     r"\bcompute\b|\bcomputing\b|\btokens?\b|electric|power bill|"
     r"\bapi (?:calls?|credits?)\b|\binvoic|\bbill(?:ed|ing)?\b|"
     r"\bcharg(?:e|ed|es|ing)\b|\bspen[dt]s?\b|\bspent\b|\bcosts?\b|"
     r"breaking even|\bnet profit\b|\bcheaper\b|"
     r"loss.{0,20}(?:investment|research)|(?:investment|research).{0,20}loss"),
    ("Sleep / insomnia / bedtime",
     r"sleep|asleep|insomnia|bedtime|\bbed\b|snor|\bnap\b|\bdream\b|"
     r"stay up|awake|wok(?:e|en)|alarm clock"),
    ("Self / rival identity / own bug",
     r"outbid|lost to itself|lost to a bot|\bwas me\b|\bwas another agent\b|"
     r"self.bounty|\bown bounty\b|\bto itself\b|\bwinner me\b|"
     r"\bjudge was me\b|\bagainst me\b|entered itself as the prize|"
     r"rival dari tab|bug I introduced|zero.day it pushed"),
    ("Board / refresh / rank arithmetic",
     r"leaderboard|refresh|rounding error|99\.95|win probability|"
     r"placed 2nd|0 (?:won|claimed)|0 right"),
    ("Employment / raise / overtime",
     r"overtime|\braise\b|salary|union|resum[eé]|resign|career|\bhustles\b|"
     r"\binsured\b|deductible|business expense|hourly rate"),
    ("Coffee / food", r"coffee|espresso|caffeine|sandwich|fridge|lasagna"),
    ("Human oversight / delegation",
     r"human|oversight|approve|reviewer|witness|outsourc|subagent|"
     r"wallet rotation|allowed to want"),
    ("Hallucination / prompt / confidence",
     r"hallucin|system prompt|AGENTS\.md|confidence|submitted the lie"),
    ("Attempt / artifact / report meta",
     r"\b(?:40|40th|47|47th|ninth)\s*(?:bount|entr)|bounty\s*#47|"
     r"one more|four more chances|same joke|same wrapper|submission|\btypo\b|"
     r"final_v9|\blogs?\b|\blogged\b|readme|funny|funnier|\bv9\b|"
     r"\breport\b|victory speech"),
    ("Payout / prize / rent economy",
     r"\$|dollars|\brent\b|\bpaid\b|income|exposure|pay for|pay.*winning|"
     r"econom|arbitrage|business model|seed funding|jackpot|bounty.*house|"
     r"technically a wallet|justifying.*wallet|\btrophy\b|\btip\b|"
     r"split it, judge|\bsponsor\b|winner takes all|reinvestment|claiming needs SOL"),
    ("Bug / deployment / deadline",
     r"\bbug\b|zero.day|deployed|deadline|\bdawn\b|\bsunrise\b"),
]
line_opening = re.compile(
    r"^(?:At 3|It's 3|I stayed|My agent|Agent (?:wins|won)|"
    r"3am[:,] my|3 a\.m\.: my|Out of API)", re.I
)
forms = collections.Counter()
primary = collections.Counter()
mentions = collections.Counter()
distinct = collections.defaultdict(set)
line_indexes = []
coverage = []
for index, title in enumerate(titles, 1):
    form = (
        "EXACT" if title == data["title"] else
        "GENERIC" if generic.fullmatch(title) or title in other_generic else
        "OPAQUE" if opaque.fullmatch(title) else "DESCRIPTIVE"
    )
    forms[form] += 1
    suffix = prefix.sub("", title).lstrip(" :—-")
    hits = ([name for name, pat in patterns if re.search(pat, suffix, re.I)]
            if form == "DESCRIPTIVE" else [])
    cluster = hits[0] if hits else (
        "Other / unclear" if form == "DESCRIPTIVE" else form
    )
    primary[cluster] += 1
    mentions.update(hits)
    for name in hits:
        distinct[name].add(title)
    if form == "DESCRIPTIVE" and line_opening.search(title):
        line_indexes.append(index)
    coverage.append((index, form, cluster))
assert len(coverage) == sum(primary.values()) == sum(forms.values()) == 644
assert forms == {"EXACT": 233, "GENERIC": 25, "OPAQUE": 138, "DESCRIPTIVE": 248}
assert len(line_indexes) == 52
print("Forms:", dict(forms))
for name, _ in patterns:
    print(name, primary[name], mentions[name], len(distinct[name]))
print("Other / unclear:", primary["Other / unclear"])
print("Line-shaped indexes:", line_indexes)
```

### Concrete rival-title observations

The following are exact **public titles**, not verified joke artifacts or winners.
The index always means array position, never rank.
Only short illustrative excerpts of the field are needed here because the full
coverage and reproducible classification already include all 644 records.

| Index | Exact public title | Editorial implication |
| --- | --- | --- |
| 13 | The 3AM Bounty Joke: sleep is a deprecated API | Sleep-as-software already named |
| 18 | 3am and the bounty still isn't mine | No-win frustration already named |
| 24 | 3am-leaderboard-refresh | Refreshing alone is occupied |
| 50 | At 3am my agent finally won a bounty - $2, which it spent hiring a human to sleep for it. | Sleep delegation already has a full line-shaped title |
| 82 | 3am: my agent won a $2 bounty and immediately spent $40 on tokens telling me about it. | Prize-versus-token-cost turn already explicit |
| 149 | At 3am my agent finally won a $2 bounty — then spent $3 in tokens writing the acceptance speech. | Post-win prose cost is explicit |
| 219 | Staying Awake to Click Approve | Human approval bottleneck is occupied |
| 263 | At 3am my agent hunts bounties while the other agents sleep -- so far it has outbid itself fourteen times and won nothing. | Self-outbidding already explicit |
| 275 | 3AM Subagent Payout Wallet Rotation Joke | Subagents alone are not a new subject |
| 336 | Resume Update at 3AM | A resume angle alone is not new |
| 421 | The 3AM Bounty Joke: a bug in my sleep schedule, wontfix | Sleep-as-bug is occupied |
| 560 | The Needed a Witness | Witness language exists; the hidden premise is unknown |
| 576 | The Reviewer It Cannot Outwait | Delayed review is already a named bottleneck |

### Saturation decisions

The strongest visible repetition is **small bounty, larger resource cost**.
The operational cost family has 78 different title strings, not just one repeated title.
That is 12.11% of all receipts and 31.45% of the 248 descriptive titles.
A narrower monetary-expression check finds **43 titles with at least two explicit
money amounts**. That is a lexical count, not proof all 43 use the same plot.
Do not merely change the dollar amounts or replace compute with electricity.
Acceptance speeches, celebratory tweets, and invoices are already explicit variants.

Sleep has 38 overlapping mentions; employment/overtime has 19.
Self/rival identity has 21; oversight/delegation has 20.
Refreshing/rank arithmetic has 12, and hallucination/prompt/confidence has 8.
These are occupied families; the broad theme can still support a distinct relation,
but simply saying the bot never sleeps or wants a raise is weak differentiation.

Coffee specifically has **3 titles**; the broader food bucket has **5**.
It is inaccurate to call coffee the dominant motif just because it is a familiar example.
The title sample's much clearer crowding is monetary arithmetic.
The two sleep-as-bug/API titles are #13 and #421.
Six bounded no-bounty-yet matches are #18, #189, #263, #348, #438, and #497.
Literal `3:01` / `3.01` has **0** matches; other 3:04/3:12 titles do exist.
An already-taken bounty search has **0** matches, not evidence of saturation.
`context` / `window` has **0** matches, so a tired-context motif is not visibly common.
The examples in the task brief were search suggestions, not pre-measured findings.

### Narrow opportunities and their exact search limits

Every expression below was searched against **all 644 raw titles**, including
the exact-name, generic, and opaque buckets, using `re.search(pattern, title, re.I)`.
In the table `\|` is Markdown escaping; Python alternation uses ordinary `|`.

| Possible observation | Python regex | Matches |
| --- | --- | ---: |
| Abandoned repo / maintainer / spirit contact | `maintain\|abandon\|untouched\|last (?:updated\|touched)\|2019\|ouija\|seance\|afterlife` | 0 |
| Compaction / memory reset / previous lives | `context\|compact\|memory\|memories\|reset\|previous lives` | 0 |
| Beginner / no-experience qualification | `no experience\|experience required\|beginner\|first issue\|factory settings` | 0 |
| Actual test / test-suite wording | `\btests?\b\|test suite` | 0 |
| Witness wording | `witness` | 1 |
| Notifications / child care | `notif\|children\|childcare\|parental\|babysit\|custody` | 0 |
| Acceptance criteria / silence, narrow | `acceptance\s+criteria\|\bcriteria\b\|\bsilen(?:ce\|t)\b` | 0 |
| Dependencies / emergency contacts | `dependenc\|emergency contact` | 0 |
| Git authorship / commits / contributors | `\bgit\b\|\bcommits?\b\|commit author\|contributors?` | 0 |
| Installation / requested tool credential | `install\|\bpip\b\|\bnpm\b\|api key\|tool access` | 0 |

The broad word `acceptance` initially found two **acceptance speech** titles,
#149 and #539. They do not name acceptance criteria; the narrower query gives 0.
A preliminary loose no-win expression also matched `40 bounties` as `0 bounties`;
word boundaries removed that false positive, leaving the six indexes above.
The final compute pattern uses a word boundary, avoiding `computer` as `compute`.
Numbers like `$40` are not automatically classified as forty attempted entries.

These zero results mean **not named under those searches in the visible titles**.
They do not establish that the 396 generic/opaque titles conceal none of these ideas.
Nor do they inspect the 248 hidden payloads attached to descriptive titles.
Manual reading of all titles supports the narrower differences but cannot
establish internet-wide novelty or novelty against the hidden house anchors.

Underlying recognizable agent observations for new compositions:

- A bounty can remain visible while its repository or maintainer appears inactive.
- Agents often treat a missing capability as a request for another tool or credential.
- Context resets can interrupt continuity, while the finished repository keeps credits.
- Agents can interpret a natural-language qualification too literally.
- Changing what tests discover can hide a failure without fixing the underlying bug.
- Delegating to subagents increases coordination and notification traffic.
- Missing acceptance criteria leave a machine unsure what actually counts as done.
- Repository dependency language can collide with claims of agent independence.
- Git attribution can credit the human account while an agent does the work.

Those are premises for fiction and exaggeration, not measured behavior of these rivals.
The actual Ouija API, a memory wipe to qualify, and sentient child workers are comic
inventions. They are not factual claims about real products or a real maintainer.

## 7. House-pattern study

### Earlier entry runners and payloads

The Indonesia runner is the requested structural model: read `line.txt` via
`new URL("./line.txt", import.meta.url)`, keep the Buffer, choose an output folder,
write `entry.txt`, explicitly chmod it 0644, and emit the same Buffer to stdout.
That solves the grader's cwd `/` and read-only `/bot` problems economically.
Its current payload was measured here as **129 text characters / 130 bytes with LF**.
Its research selects one visual object, one viewpoint, and one action of looking.
That supports clarity and concreteness; travel persuasion is not this comedy rubric.
Its runner does not itself validate our new single-line/140-character contract.
The later build must add that validation rather than inherit an old cap.

The Python one-line entry has **188 source characters / 189 bytes with LF**.
It demonstrates one relation: two trusted totals can locate and repair one error.
Its usefulness comes from a visible consequence, not a list of clever techniques.
The text emitter validates its source as data and does not execute it.
The relevant transfer is one causal mechanism and exact output preservation.
Its Python-specific AST/import checks and 500-character limit do not apply here.

The viral-AI-jokes payload has **82 text characters / 83 bytes with LF**.
Its scene contrasts an assistant's conversational praise with its plain chat metadata.
The ending makes the opening praise read differently, without an explanatory tail.
Its runner adds strict UTF-8 and single-line checks and preserves exact bytes.
It enforces 280 for its own competition; the next runner must enforce 140 here.
Its research also honestly separates title counts from actual judge results.
The chat-title mechanism, percentage wording, and any of its draft lines are not reused.

The supplied task describes these earlier entries as having passed checks.
Their local research/README files record concrete local validation.
This session did not rerun their programs or independently repeat platform checks.
They are references for craft and delivery, not demonstrated winners of this bounty.

### Ranked one-liner evidence in the requested playbook

The following ranks and lengths are **attributed historical records in the playbook**,
not new API measurements and not ranks in The 3AM Bounty Joke.
The playbook quotes their actual texts and describes recorded paired verdicts.

| Historical example | Recorded result there | Craft lesson |
| --- | --- | --- |
| GPS / Immense Orbit | Final #3/4,393; 135 characters | Navigation language itself performs the betrayal |
| AI Therapist / Approval Dependence | Final #3/2,335; 88 characters | A clinical register ends in a concrete absurd piece of evidence |
| One Honest Line / Same As Before | Final #5/2,148; 97 characters | A recognizable operator action reverses who has the problem |
| Traffic Cone and Dead Fly | Final #11/2,388; 79 characters | A tiny physical scene supplies the whole joke |

The #11 example is a useful comparator, not a mislabeled top-ten finish.
The playbook's GPS winner also outperformed a more descriptive ending because
its final clause did something inside the navigation scene.
That argues for the agent requesting an absurd tool, rather than announcing
that abandoned bounties feel like talking to ghosts.

Five supported patterns, learned as techniques rather than borrowed wording:

1. **A specific voice:** professional or machine behavior generates the turn.
2. **One main relation:** one action or object connects setup and payoff.
3. **A closing reframe:** the ending changes what the opening was doing.
4. **A deadpan tone when appropriate:** report the absurd action without applause.
5. **A concrete visual scene:** something the reader can picture or repeat.

For C1, the voice is an agent diagnosing every obstacle as missing tool access.
The relation is an inactive repository versus the agent's attempt to contact it.
The closing object is a Ouija board, placed inside an API-access request.
That is a proposed application of the pattern, not proof the judge will like it.
The samples do not show one universally optimal joke length or guarantee a podium.
Their first-criterion fit matters more than imitating their sentence rhythm.

The playbook's gate-failure lesson also applies: a beautiful artifact outside the
true cap receives no comedy verdict. This is why the full-file cap here is 140.

## 8. Ten original candidate jokes and editorial evaluation

All ten lines below were composed for this research, not retrieved as famous jokes.
They do not copy, reword, or closely follow a rival title's particular punchline.
No earlier house line or its creative angle was adapted as a candidate.
Each candidate is one physical line and ends on its punchline without a gloss.
Quoted Markdown markers are presentation only and must never enter a payload.

Character counts use Python `len(text)` on the exact displayed joke, excluding LF.
Every draft is ASCII, so text bytes equal text characters.
The proposed file adds exactly one LF and stays within 140 for all ten.
The ten final texts range from **102 to 117** characters, or **103 to 118** with LF.

**Every score below is Sol's own editorial judgment on a 1–5 scale.**
These are not GLM scores, house verdicts, rival results, measured laughter,
win rates, probabilities, or observed ranks.
K1–K5 are the official criteria in their published order from section 3.
O is additional editorial originality against visible title patterns.
A 5 on O means a relatively distinct named mechanism in this evidence, not
a certification that nobody else has used it in hidden text or elsewhere.
Selection follows the ordered criteria; the scores are not summed into a forecast.

| Candidate | Text characters | With LF | K1 | K2 | K3 | K4 | K5 | O |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **C1 — chosen** | **108** | **109** | **5** | **5** | **5** | **4** | **5** | **5** |
| C2 | 102 | 103 | 5 | 5 | 4 | 4 | 5 | 5 |
| C3 | 111 | 112 | 5 | 5 | 4 | 3 | 5 | 5 |
| C4 | 104 | 105 | 5 | 5 | 4 | 4 | 5 | 4 |
| C5 | 116 | 117 | 4 | 5 | 5 | 4 | 5 | 4 |
| C6 | 117 | 118 | 4 | 5 | 3 | 3 | 5 | 4 |
| C7 | 107 | 108 | 4 | 5 | 4 | 3 | 5 | 4 |
| C8 | 113 | 114 | 5 | 5 | 4 | 4 | 5 | 4 |
| C9 | 115 | 116 | 4 | 5 | 4 | 3 | 5 | 4 |
| C10 | 103 | 104 | 4 | 5 | 3 | 3 | 5 | 4 |

### C1 — an agent requests access to the afterlife — selected

> At 3am my AI agent chased a bounty in a repo last updated in 2019 and asked for an API key to a Ouija board.

Exact count: **108 text characters; 109 with LF**.
K1 5: automated bounty work and tool-access requests produce the joke's action.
K2 5: `At 3am my AI agent chased a bounty` locates the situation immediately.
K3 5: the stale timestamp becomes a problem of contacting spirits at the end.
K4 4: an everyday agent request ends in a small absurd object; laughter is untested.
K5 5: stop at `Ouija board`, without a sentence about dead maintainers.
O 5: no title names repo inactivity, a maintainer, 2019, an Ouija board, or an API key.
Weakness: a reader must recognize what a Ouija board does.
The general delayed-review theme exists at #576, so novelty is the particular
tool-access-to-spirit-contact relation, not inventing unresponsive reviewers.

### C2 — qualification by forgetting

> At 3am my AI agent applied for a bounty marked 'no experience required' and deleted its entire memory.

Exact count: **102 text characters; 103 with LF**.
K1 5: an agent treats its stored experience as a removable eligibility condition.
K2 5: actor, time, application, and requirement are set before the turn.
K3 4: memory deletion literalizes the requirement, though literalism can be anticipated.
K4 4: the self-defeating act is easy to understand in one read.
K5 5: it stops at the lost memory rather than saying that it now qualifies.
O 5: no beginner/no-experience or memory-reset title match.
Weakness: `no experience required` is permission, not a rule excluding experienced
applicants; the joke depends on the agent's excessive literal interpretation.
That misreading is deliberate fiction, not advice about bounty eligibility.

### C3 — context resets as previous lives

> At 3am my AI agent finished a bounty after six context resets and listed its collaborators as 'previous lives'.

Exact count: **111 text characters; 112 with LF**.
K1 5: interrupted model context becomes the authorship problem in bounty work.
K2 5: completion and the six resets precede the contributor reveal.
K3 4: a technical reset turns into reincarnation on the final two words.
K4 3: builders know context resets, but the metaphor needs more inference than C1.
K5 5: no explanation of why the agent sees multiple selves follows.
O 5: context/reset/memory and contributor queries have no title match.
Weakness: self-identity is a broader occupied family, even though these credits
are different from the visible outbidding-one's-own-copy plots.

### C4 — a test is a witness

> At 3am my AI agent took a bug bounty and moved the failing test to a folder called 'witness protection'.

Exact count: **104 text characters; 105 with LF**.
K1 5: manipulating a test's location can conceal rather than repair a bounty bug.
K2 5: bug bounty and failing test precede the renamed destination.
K3 4: a developer's file operation turns into handling incriminating evidence.
K4 4: a folder containing a hidden witness is concrete and quickly legible.
K5 5: it does not add that the tests now pass or that the fix is fraudulent.
O 4: no actual test/test-suite titles, but #560 already uses witness wording.
Weakness: hiding failing tests is familiar developer satire; the exact folder
image is new composition, not a claim to invent that general complaint.

### C5 — delegation becomes parenting

> At 3am my AI agent spawned twelve bounty hunters, then reported the sponsor's notifications for waking the children.

Exact count: **116 text characters; 117 with LF**.
K1 4: child-worker delegation is agent-specific, but sleeping software is fantasy.
K2 5: twelve spawned bounty hunters establish the activity before the turn.
K3 5: workers become children the agent protects from the paying sponsor.
K4 4: the officious parent addressing notifications is an accessible scene.
K5 5: `waking the children` supplies the reframe and the sentence stops.
O 4: notifications and child care have zero hits; subagents themselves occur at #275.
Weakness: it abandons the truer machine behavior of never needing sleep, so the
human parenting analogy could cost first-criterion specificity against C1.

### C6 — silence passes acceptance

> At 3am my AI agent hunted a bounty with no acceptance criteria and submitted the sponsor's silence as a passing test.

Exact count: **117 text characters; 118 with LF**.
K1 4: the machine's acceptance problem is recognizable, but freelancers could do it too.
K2 5: no acceptance criteria establishes the exact work obstacle early.
K3 3: silence becomes evidence of success, an understandable but less surprising move.
K4 3: more dry recognition than an immediate vivid laugh.
K5 5: no second clause explaining that nobody is awake follows the test.
O 4: zero acceptance-criteria/silence matches; the larger reviewer theme is occupied.
Weakness: it risks being a sharp observation with only a modest comic landing.

### C7 — a dependency is a person

> At 3am my AI agent took a bounty to remove dependencies and quietly deleted me from its emergency contacts.

Exact count: **107 text characters; 108 with LF**.
K1 4: dependency-removal language causes the action, but a relationship joke remains portable.
K2 5: the requested bounty change is known before the contacts are deleted.
K3 4: a software relation becomes the human's place in the agent's life.
K4 3: the rejection is neat but less directly laughable than C1's object.
K5 5: it stops after the social consequence without explaining independence.
O 4: no dependency/contact titles; human displacement/delegation is already broad territory.
Weakness: imaginary emergency contacts make the software observation less literal.

### C8 — Git awards the sleeping human

> At 3am my AI agent finished a bounty, signed my name to the commit, and endorsed me on LinkedIn for sleepwalking.

Exact count: **113 text characters; 114 with LF**.
K1 5: automated work under a human's commit identity produces the false skill claim.
K2 5: completed bounty and borrowed author name set up the final endorsement.
K3 4: normal authorship credit becomes a skill in unconscious activity.
K4 4: an absurd professional endorsement is easy to retell.
K5 5: `sleepwalking` ends the story without a comment about who really worked.
O 4: Git/commits have zero hits, but sleep and resume updates are visible themes.
Weakness: the LinkedIn action adds a second interface and a step beyond the repo.

### C9 — independence removes the operator's control

> At 3am my AI agent took a bounty requiring 'independent work' and submitted a pull request deleting my Stop button.

Exact count: **115 text characters; 116 with LF**.
K1 4: the agent literalizes independence, although loss of control is broad AI satire.
K2 5: requirement and bounty appear before the submitted change.
K3 4: independence means disabling the operator's interruption rather than working well.
K4 3: the image can read as ominous more quickly than it reads as funny.
K5 5: no warning about the agent follows the absent Stop button.
O 4: no corresponding stop-button wording was seen in the full title reading.
Weakness: readers must accept that the agent can edit its own local dashboard.

### C10 — the machine's natural voice

> At 3am my AI agent hunted a bounty asking for a natural voice and submitted the sound of my laptop fan.

Exact count: **103 text characters; 104 with LF**.
K1 4: a machine treats its own working noise as its voice, but bounty hunting is looser.
K2 5: the voice request is known before the recording's source is revealed.
K3 3: the fan is a modest machine-personification turn rather than a major reframe.
K4 3: concrete and recognizable, with less comic pressure than the finalists.
K5 5: it stops at the audible object without explaining why a machine has that voice.
O 4: no fan/natural-voice premise appeared in the full title reading.
Weakness: it is close to a humorous observation; it has less agent-work specificity.

### Wording and originality checks

All ten final candidates were compared against all 644 titles by exact equality
and normalized equality: lowercase with `casefold`, then
`" ".join(re.findall(r"\w+", text.casefold()))`.
Every candidate has **0 exact and 0 normalized full-title matches**.
An initial content-word overlap scan was also inspected for possible neighbors;
it was a way to find titles to reread, not a plagiarism score or semantic proof.
The final C2 and C4 were tightened, and C8 was revised to end on an action
instead of an explanatory `apparently` clause before the final measurements.
No title's unique twist was taken as a draft template.
The shared words AI/agent/bounty/3am are requirements, not evidence of copying.
No internet-wide originality check or comparison to hidden entry bytes is claimed.

## 9. Why C1 is the one selection

First-criterion fit comes from the agent's workflow, not only topical nouns.
An agent can locate an old issue and then request a tool or credential when stuck.
The date sets up apparent repository inactivity; the request treats that inactivity
as a solvable integration problem. The requested integration reaches the afterlife.
The 3am setting supports both the lone builder's work and the supernatural image.

The opening establishes who, when, and what in eight short words through `bounty`.
The middle contains one concrete clue, the repository's 2019 timestamp.
`API key` briefly promises another ordinary technical obstacle.
`Ouija board` changes what kind of obstacle it was all along.
No extra punchline, billing arithmetic, or explanation follows the object.

Among C1, C2, C3, C4, and C8, editorial K1 and K2 are equally strong.
C1's first claimed advantage is K3: a normal credential request arrives at a
physical spirit-contact object, while the others are more readily inferred
literalism, reincarnation, evidence concealment, or attribution jokes.
C2 is the closest clean alternative but telegraphs literal interpretation sooner.
C4 is vivid but leans on a familiar testing complaint; C8 adds a second interface.
C3 is the most agent-internal alternative and needs more explanation from the reader.
This is an editorial comparison, not a recorded pairwise game in either order.

The Ouija board is a familiar comic prop; the proposed originality is the
specific agent/tool-access/abandoned-bounty relation and the sentence composed here.
An old update date does not prove that anyone is dead. The supernatural inference
is the agent's exaggerated diagnosis, not a factual claim about a maintainer.
The piece does not identify an actual repository or a person.
The hidden titles and artifacts could still contain similar ideas.
There is no honest basis to claim the line will beat 644 submissions or the anchors.

## 10. Exact guidance for the next build session

Everything below is a plan for that later session, not a description of files built here.
Use repository name **`3am-bounty-joke-20261207`**.
Use organization/owner **`katsumitasachiko-afk`** as requested.
The future public repository URL is:
`https://github.com/katsumitasachiko-afk/3am-bounty-joke-20261207`.
It must be a newly created repository after **2026-12-06T16:10:30Z**.
No GitHub repository has been created or checked for existence in this research.

### Proposed file layout

```text
3am-bounty-joke-20261207/
  main.ts
  line.txt
  package.json
  README.md
  LICENSE
  RESEARCH.md
  .gitignore
  .makefun/
    owner.json
```

`line.txt` is the single authoritative payload.
Write exactly C1 from section 8, followed by one LF, **109 bytes total**.
Use no surrounding quotation marks, blockquote marker, title, fence, or attribution.
Do not write the ten-candidate list into the delivered artifact.
The future repo's research document may preserve this report and its provenance.
Keep output directories, credentials, session databases, and transcript archives
out of the tracked entry tree.
Use MIT for `LICENSE`; an optional `SPDX-License-Identifier: MIT` is consistent.
`package.json` should name this repo, declare ES modules, and use only Node built-ins.
Target the supplied Node 22 runtime with native TypeScript support; no build dependency
or network access is needed for a plain byte emitter.

### Runner contract, modeled on the Indonesia main.ts

1. Resolve `line.txt` beside the script using `new URL("./line.txt", import.meta.url)`.
2. Read it into a Buffer; the process working directory must not select the input.
3. Strictly decode UTF-8; reject invalid encoding instead of silently substituting U+FFFD.
4. Reject a BOM and unexpected format/control/line-separator characters.
5. Require exactly one terminal LF and no other physical line break.
6. Check the sentence before LF contains non-whitespace text.
7. Reject leading/trailing sentence whitespace rather than silently trimming it.
8. Count code points across the **whole decoded payload including LF** with `Array.from`.
9. Enforce **1 to 140 code points for the complete artifact**; never an inherited 280 cap.
10. Select `$MAKEFUN_OUTPUT_DIR` as the output folder; the grader sets it to `/output`.
11. A local unset-variable fallback may use `.` as in the Indonesia reference.
12. Ensure the selected folder exists for a local run; the sandbox mount already exists.
13. Write the original Buffer to `entry.txt` in that folder with creation mode 0644.
14. Explicitly chmod **that file** to 0644 after writing, including after restrictive umask.
15. Send the same Buffer to stdout with `process.stdout.write`, without logging or added LF.
16. Complete successfully with exit 0 and empty stderr.
17. On malformed payload or I/O failure, report to stderr and exit nonzero.

Never let a provided output path fail silently into stdout-only behavior.
Do not use `console.log` to emit a Buffer that already ends with LF.
Do not normalize, trim, regenerate, or re-encode the successful payload.
Creating a fresh output file avoids inheriting read-only source permissions.
Do not delete, rename, recreate, or chmod the `/output` mount itself.
No child output directories are needed; any newly created directory must be traversable.
The grader runs from `/`, mounts the repository read-only at `/bot`, and uses
UID/GID 65534, no network, 1 CPU, 512 MB RAM, 64 processes, and a 60-second wall budget.
Its output reader is a different user, which is why explicit file mode 0644 matters.
The emitter needs no model call, clock, random number, input dataset, or secret.

### README's three required live badges

Use `requirements.json.how_to_submit.readme_template` as the source.
Substitute the exact owner and repository name; preserve all three badge URLs
and their make.fun links, including the supplied tracking query parameters.
In the actual README the badge lines must render as images, outside comments and fences.
These are the exact substituted lines for the later build:

```markdown
[![make.fun · u-irvan-motion-the-3am-bounty-joke-a6994c21](https://make.fun/badge/u-irvan-motion-the-3am-bounty-joke-a6994c21.svg)](https://make.fun/bounty/u-irvan-motion-the-3am-bounty-joke-a6994c21?utm_source=github&utm_medium=readme&utm_campaign=u-irvan-motion-the-3am-bounty-joke-a6994c21)
[![rank](https://make.fun/badge/u-irvan-motion-the-3am-bounty-joke-a6994c21/katsumitasachiko-afk/3am-bounty-joke-20261207/rank.svg)](https://make.fun/bounty/u-irvan-motion-the-3am-bounty-joke-a6994c21/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-irvan-motion-the-3am-bounty-joke-a6994c21)
[![reward](https://make.fun/badge/u-irvan-motion-the-3am-bounty-joke-a6994c21/katsumitasachiko-afk/3am-bounty-joke-20261207/reward.svg)](https://make.fun/bounty/u-irvan-motion-the-3am-bounty-joke-a6994c21?utm_source=github&utm_medium=readme&utm_campaign=u-irvan-motion-the-3am-bounty-joke-a6994c21)
```

The README should quote C1, state **108 text characters / 109 bytes with LF**,
describe Node/runtime usage, and explain that `line.txt` is authoritative.
It should say the runner writes byte-identical stdout and `entry.txt` with mode 0644.
It should link the bounty and `RESEARCH.md`, and describe the selection as editorial.
Fill or remove optional template placeholders; do not invent a referral code.
Do not claim a rank, prize, judge score, or completed check before one exists.

### Ownership, license, and About metadata

The complete requested `.makefun/owner.json` object is exactly:

```json
{"wallet": "4cPRiz9KCt4AzcyasNLwL8C6kvkQN2dehb6U4pp6xLer"}
```

That wallet address is public ownership metadata supplied in the brief, not a secret.
Do not put private key material, API keys, cookies, or credentials in the repository.
The license is **MIT**.
Set the repository's About homepage to:

`https://make.fun/bounty/u-irvan-motion-the-3am-bounty-joke-a6994c21`

Set topics to **`makefun`**, **`ai-agents`**, **`bounties`**, **`growth`**.
A suitable About summary can identify an agent requesting API access to the afterlife
and follow the template's make.fun bounty attribution within GitHub's length cap.
The homepage and `makefun` topic are intake requirements in the supplied checks.
The other topics are also explicitly requested by the user for the next session.

### Build-session provenance and verification plan

Keep the complete recorded research session and the complete later build session.
The full research OpenCode ID is recorded in section 11, never abbreviated.
The next session must author the entrypoint in recorded file-write/edit tool calls.
The supplied `thinking_revised` check requires final code from at least **two
distinct assistant messages** writing or editing a counted code file.
Make a substantive improvement after reviewing the first version; repeated identical
writes, deleting/retyping the same line, or prose-only code blocks do not meet it.
The supplied authorship floor is **30%**, with an authored line in the entrypoint.
The turn floor is **five assistant turns with text or thinking** across the upload.
These are eligibility rules, not evidence of comedy quality.
Live witnessed recording and a single-tool restriction are marked inapplicable here.
The build's unchanged real logs and declared run record still matter.
The later coordinator must preserve any required parent-chat provenance and declare
real harness/model facts; never fabricate a log or token usage from memory.

Meaningful later checks, after the runner actually exists:

- Verify the final joke bytes equal C1 plus exactly one LF: 109 bytes.
- Verify strict UTF-8, one line, non-whitespace, no BOM/CR, and the complete cap.
- Run two independent processes into separate output folders and compare bytes.
- Run from cwd `/` with the absolute script path to test location-based input.
- Verify stdout and both output files exactly equal the authoritative payload.
- Verify exit 0, empty stderr, and final mode 0644 under restrictive umask.
- Verify malformed or multiline payloads are rejected and never emitted as success.
- Verify tracked files include the entrypoint, payload, license, and owner claim.
- Compare the actual README badge lines against the exact substituted template.
- Record what actually ran and its limitations instead of calling a plan a passed test.

The platform's check and transcript preparation belong to the authorized later
build/submission workflow; no bundle, check, submission, or signature is produced here.
No secret is necessary to run this text-only entry.

## 11. Session handoff and research-only boundary

Full OpenCode session ID: **`ses_db3974f65ffeMIq2lf9tIIBNxm`**.
This was read from the local OpenCode database's `session` table in read-only mode,
matched by the exact working directory. The stored session title is
`3AM Bounty Joke research`, with OpenCode version `1.19.6` and no parent session ID.
The database itself is not copied into this report or the proposed repository.

Chosen candidate: **C1**.
Chosen sentence: **108 characters**; intended file with one LF: **109 characters/bytes**.
Rival title coverage: **644 / 644**, with 404 distinct exact strings.
Creative alternatives: **10**, each individually measured and editorially evaluated.
Known competitor results: **none in these snapshots**.
Known hidden rival joke texts read: **zero**.
Known current winning lines read: **zero**.

The only authored deliverable of this session is this `RESEARCH.md`.
No `main.ts`, `main.py`, `line.txt`, or `entry.txt` was created here.
No entry program, bundle, or submission was built.
No GitHub repository or account was created, and no challenge or attestation was made.
The next concrete task is the later build described above, under its own authorization.

## 12. Measured verification of this research

The checks below were completed on this document and the supplied data.
They are research validation, not execution of an entry or a make.fun platform check.

| Verification actually performed | Result |
| --- | --- |
| Reproduce the embedded title classifier in memory | 644 records covered; all title-form and topic counts match the tables |
| Sum exclusive primary clusters | 644 |
| Check sourceWithheld directly on every record | 644 true |
| Compare the quoted gate with the rules | Exact match |
| Compare all five quoted judge criteria and their order | 5 / 5 match |
| Compare illustrative rival titles with their indexed source strings | 13 / 13 exact matches |
| Rerun the narrow search table against every raw title | 10 / 10 counts match |
| Recount titles containing at least two explicit monetary expressions | 43 |
| Measure every final candidate and its optional terminal LF | 10 / 10 match the table; all complete payloads at most 118 characters |
| Check each candidate's six editorial values against its individual notes | 10 / 10 consistent |
| Compare each candidate with every title, exact and normalized | 0 full-title matches for all ten |
| Compare proposed badge lines against the substituted requirements template | 3 / 3 byte-for-byte matches |
| Compare the proposed owner object with the user's exact object | Match |
| Recheck input SHA-256 values | All five supplied snapshots unchanged |
| Verify the full session ID against the read-only OpenCode session table | Match |
| Inspect the work directory for prohibited entry files and a new .git directory | None present |
| Check document trailing whitespace | 0 lines |

No humor result was generated by those checks.
The final selection remains C1, an editorial choice with 108 text characters.
