# Knowledge base

Topics, content and questions, one Markdown file each, tagged with front-matter.
Full design and every field: [docs/superpowers/specs/2026-12-12-knowledge-base-design.md](../docs/superpowers/specs/2026-12-12-knowledge-base-design.md).

| Folder | Holds | File name |
|---|---|---|
| `taxonomy.txt` | Level > area > module skeleton | |
| `topics/` | one concept each | `L1.FSA.11.current-ratio.md` |
| `content/` | lessons, examples, cases | `L1.FSA.11.current-ratio.explainer.md` |
| `questions/` | one question each, tied to one topic | `L1.FSA.11.current-ratio.q01.md` |
| `inbox/` | raw material waiting to be filed | anything |

```bash
npm run kms:check   # report problems
npm run kms:build   # check, then regenerate kms.json
```

Copy any file in `topics/`, `content/` or `questions/` as a starting template.
