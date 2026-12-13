# Knowledge base (KMS): design

**Status:** built, 12 December 2026
**Lives in:** `kms/` (files), `lib/kms/` (parser and checks), `scripts/kms.ts` (CLI), `tests/kms.test.ts`

## 1. Why

Over the coming weeks a lot of typed lesson text and questions will arrive. Each piece needs a clear,
checked home so that (a) nothing is lost or duplicated, (b) every question knows exactly which concept
it tests, and (c) a later Duolingo-style linear path and the existing constellation stars can be
generated from the tags instead of being hand-built.

Decisions taken with Harshil:

1. The **curriculum is the backbone**: Level > topic area > learning module > concept.
2. Input arrives as **typed text**.
3. **Each question tests exactly one concept.**

## 2. Shape

```
kms/
  taxonomy.txt     the fixed skeleton: levels, areas, modules (one line each)
  topics/          one file per concept         L1.FSA.11.current-ratio.md
  content/         lessons, examples, cases     L1.FSA.11.current-ratio.explainer.md
  questions/       one file per question        L1.FSA.11.current-ratio.q01.md
  inbox/           raw uploads waiting to be split and tagged (never built)
  kms.json         generated index the app will load (do not edit by hand)
```

Everything is plain Markdown with a small front-matter block, versioned in git. There is no
database and no new dependency: the front-matter reader is ~70 lines in `lib/kms/frontmatter.ts`.

### 2.1 Ids

| Thing | Id pattern | Example |
|---|---|---|
| Level | `L1`, `L2`, `L3` | `L1` |
| Topic area | `<level>.<CODE>` | `L1.FSA` |
| Module | `<area>.<nn>` | `L1.FSA.11` |
| Concept (topic file) | `<module>.<kebab-slug>` | `L1.FSA.11.current-ratio` |
| Content | `<topic>.<slug>` (convention) | `L1.FSA.11.current-ratio.explainer` |
| Question | `<topic>.q<nn>` (convention) | `L1.FSA.11.current-ratio.q01` |

Ids never change once published; the file name must equal the id. Area codes are QM, ECO, CF, FSA,
EQ, FI, DER, ALT, PM, ETH. Level I modules mirror the hidden registry in `lib/map/curriculum.ts`
(`FSA.11` there is `L1.FSA.11` here); a test keeps the two in step. Level II and III areas and
modules are added to `taxonomy.txt` when their content arrives.

### 2.2 Tags

**Topic** (`topics/*.md`): a concept. This is the unit the path, the stars and the questions hang off.

| Field | Required | Meaning |
|---|---|---|
| `id` | yes | see 2.1; its module must be in `taxonomy.txt` |
| `title` | yes | learner-facing name |
| `stage` | yes | 1 (foundation) to 5 (mastery). Called *stage*, not level, so it never clashes with Level I/II/III |
| `summary` | yes | one line |
| `prereqs` | no | topic ids that should come first; must exist, no loops |
| `star` | no | constellation star id from `content/map` (many topics can share a star) |
| `aliases` | no | other names people search for |
| `status` | no | `draft` (default) or `approved` |

Body: a short definition in our own words.

**Content** (`content/*.md`): anything to read or work through.

| Field | Required | Meaning |
|---|---|---|
| `id`, `title` | yes | |
| `type` | yes | `concept`, `example`, `drill` or `case` |
| `topics` | yes | one or more topic ids (a worked example may span two) |
| `skills` | no | any of `recall`, `calculate`, `interpret`, `judge` |
| `source` | yes | where it came from, e.g. `upload 2026-12-14 FSA notes` or `own words` |
| `status` | no | `draft` / `approved` |

Body: free Markdown.

**Question** (`questions/*.md`): one question, one topic.

| Field | Required | Meaning |
|---|---|---|
| `id` | yes | |
| `topic` | yes | exactly one topic id |
| `format` | yes | `mcq`, `multi` (select all that apply), `numeric` or `ordering` |
| `difficulty` | yes | 1 to 3 within the topic's stage |
| `skills` | yes | one or more of `recall`, `calculate`, `interpret`, `judge` |
| `answer` | yes | mcq: a letter (`B`). multi: every correct letter (`[A, C, D]`). numeric: a number (`1.6`). ordering: letters in order (`[C, A, D, B]`) |
| `tolerance` | no | numeric only: allowed absolute error (default 0.5% of the answer) |
| `unit` | no | numeric only: `x`, `%`, `$m`, ... |
| `company` | no | a loaded ticker (S&P 50 or practice company) for company-based games |
| `source` | yes | as for content |
| `status` | no | `draft` / `approved` |

Body layout:

```markdown
The question text (stem).

- A) First option
  Why: optional, why it's tempting or wrong
- B) Second option
  Why: ...

## Hint
Optional nudge shown before the answer.

## Explanation
Why the answer is right.
```

Numeric questions have no options. Ordering questions list the items as options and give the right
order in `answer`. A future format (drag-to-bucket, matching) is a new value in `FORMATS` plus one
answer check in `lib/kms/build.ts`.

### 2.3 Front-matter syntax

A strict subset of YAML: `key: value`, `key: [a, b]`, or `key:` followed by `  - item` lines. Anything
else (nesting, multi-line strings) is an error, and so is an unknown field, so a typo never slips through.

## 3. Checks and build

`npm run kms:check` reports problems; `npm run kms:build` also writes `kms/kms.json`. Errors:

- bad front-matter, unknown or missing fields, values outside the allowed lists
- id not matching its file name, or used twice anywhere
- topic under a module not in `taxonomy.txt`, or a malformed taxonomy line
- prereq that doesn't exist, or a prereq loop
- content or question pointing at a topic that doesn't exist (no orphans)
- unknown constellation star or company ticker
- an answer that doesn't fit its format (letter not an option, ordering not a full permutation,
  numeric not a number), missing question text or explanation

Warnings: a prereq at a later stage than the topic that needs it; stray files.

The summary line also counts approved questions, topics with no questions yet and files waiting in
`inbox/`. `tests/kms.test.ts` runs in CI: it fails on any error and when `kms.json` is out of date.

## 4. How uploads flow in

1. Harshil pastes or drops typed material into `kms/inbox/` (or the chat).
2. Claude splits it into topic, content and question files, proposes tags, sets `status: draft`,
   and runs `kms:check`.
3. Harshil reviews the PR; approved files flip to `status: approved`. The inbox file is deleted.

Learner-facing text must be our own words (the repo's originality rule): uploads are source
material, recorded in `source`, not copied verbatim.

## 5. What this enables later (not built now)

- **Linear path.** Stage *n* = every approved topic with `stage == n`, ordered so prereqs come first
  (a topological sort over `prereqs`). A lesson node = the topic's content; its checkpoint = its
  approved questions, mixed by difficulty. No hand-built path file.
- **Constellations.** A star's quiz pool = approved questions whose topic has `star: <id>`.
- **Coverage.** Questions per area and topics without questions come straight from `stats`.

### Hidden-curriculum rule

The app keeps curriculum names out of learner-facing files (`tests/hidden-cfa.test.ts`). `kms.json`
lives outside the scanned folders and carries `source` and the taxonomy. When the app starts loading
it, it should read through a small server-side projection that drops `source` and the taxonomy ids,
just as `lib/engine/catalog.ts` does for the ratio catalog.
