# Learning roadmap documents

Start with [SPEC.md](SPEC.md) when planning or changing the product, its curriculum, or learning experience. Use the routes below to load only material needed for the current task.

| Task | Read |
| --- | --- |
| Product scope, learner needs, or acceptance criteria | [SPEC.md](SPEC.md) |
| Website shell and language switcher | [site/index.html](../../site/index.html), then its adjacent stylesheet or script only when needed |
| Curriculum or checkpoint sequencing | [ROADMAP.md](ROADMAP.md) |
| Checkpoint and project pitch copy on the website | [ROADMAP.md](ROADMAP.md), [curriculum.js](../../site/curriculum.js) |
| Comparing the first three games before choosing an order | [Checkpoint 1](ROADMAP.md#1-godot-baseline-and-first-complete-loop), [bilingual overview briefs](../../site/briefs.js) |
| Checkpoint and concept progress | [CONTEXT.md](../../CONTEXT.md), [progress.js](../../site/progress.js), [roadmap.js](../../site/roadmap.js) |
| Importing and exporting progress | [progress.js](../../site/progress.js) for the versioned format and [progress-transfer.js](../../site/progress-transfer.js) for file handling |
| Course analysis and learning order | [course-landscape.md](research/course-landscape.md) |
| Godot concepts, mechanics, and patterns | [godot-2d-concepts.md](research/godot-2d-concepts.md) |
| Optional concept and pattern explainers on the website | [explainer-content.js](../../site/explainer-content.js), [godot-2d-concepts.md](research/godot-2d-concepts.md) |
| Windows/Android export, publishing, assets, and storage constraints | [platforms-assets-publishing.md](research/platforms-assets-publishing.md) |
| Optional itch.io and Google Play website guides | [publishing.js](../../site/publishing.js) and [platforms-assets-publishing.md](research/platforms-assets-publishing.md). Recheck the official sources before updating policy numbers. |
| Comparing checkpoint 1 projects before choosing an order | [Three overview briefs](../../site/briefs.js) |
| Checkpoint 1 selected game | [Arena checklist and assets](../../projects/score-attack-arena/README.md), [bilingual practice guide](../../site/arena-guide.js) |
| Godot API references used by the arena guide | [Verified Godot 4.7 node and method references](research/score-arena-node-references.md) |
| Preparing the selected game for implementation | The relevant checkpoint in [ROADMAP.md](ROADMAP.md); add project-specific assets and implementation detail after the learner gives an order |
| Creating or updating GitHub issues | [issue-tracker.md](../agents/issue-tracker.md) |

Keep this index current when adding a document, and prefer linking to a focused file over asking every agent to read the entire research set.

## Website tests

From the repository root with Node.js 24 installed, run `npm ci`, `npx playwright install --only-shell chromium`, and `npm test`. On Linux, add `--with-deps` to the browser install command if system dependencies are missing. The tests serve `site/` under the same base path as GitHub Pages. The Pages workflow runs them before deploying.
