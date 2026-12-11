# Godot 2D Learning Roadmap — Product Specification

## Product goal

Create a public, shareable website on GitHub Pages that guides its owner through a practical, self-paced path to building 2D games with Godot. The roadmap should grow into a personal reference library as projects are completed.

## Learner profile

- Experienced programmer with a Java background, some Unity experience, and light familiarity with Godot nodes and related basics.
- Wants to learn Godot and 2D game development, not general programming fundamentals.
- Uses GDScript exclusively for the roadmap. Explain useful differences from Java and use the first project to check existing Godot knowledge efficiently.
- Is not an artist, sound designer, or game designer; give these areas practical supporting coverage while prioritizing code, mechanics, engine concepts, and patterns.

## Learning model

- Use one large, ordered roadmap with visible checkpoints and a clear current checkpoint.
- Keep all checkpoints browsable; show the recommended order without locking later material.
- Include core checkpoints on the main path and clearly label advanced topics as optional detours.
- Teach through practice. Each checkpoint starts with a concise project proposal: what to build, which concepts or patterns it exercises, and how they fit the game. Keep theory available as optional explanations.
- Offer three project pitches per checkpoint. Their genres and core gameplay loops must be meaningfully different; at least one pitch should use a preferred genre. Avoid sports games.
- Preferred genres: idle, RPG, platformer, roguelike, and tower defense. Other genres may appear when useful for variety or a learning goal.
- After a pitch is selected, treat it as a small complete game rather than a disposable code demo. Follow a realistic game-development cycle: scope and design, asset preparation, implementation, testing, polish, and platform export.
- Complete several small games before one larger capstone project.
- Choose Windows desktop or Android per project according to its learning goals; do not require every game to target both platforms.
- When the learner gets stuck, help progressively: start with a high-level direction or a small set of implementation options, then add concrete detail as requested.
- After finishing a project, capture the practical implementation lessons and solutions in its tutorial page so the site becomes a useful reference.

## Roadmap experience

- Provide English and Slovak versions with a language switch. Every published tutorial must be available in both languages.
- Emphasize the current checkpoint, the concepts and patterns being practiced, and the selected project.
- Provide a side view of previously practiced concepts. Mark concepts as **Practiced** when their checkpoint is completed; let the learner separately mark concepts as **Confident**.
- Save progress locally in the browser. Provide import and export so progress can be backed up or moved between browsers without accounts or a server-side profile.
- Keep the learning path shareable and public while progress remains local to the learner's browser.

## Platforms and release practice

- Initial game targets: Windows desktop and Android.
- Android projects should be testable on a physical Android device and the learner's installed Android emulator.
- Include optional publishing guidance, including itch.io for suitable desktop projects and Google Play for Android projects. Publishing a game is not required to complete its learning checkpoint.

## Assets

- Use freely licensed asset packs where appropriate, including non-commercial licenses, and record the source and license for each pack.
- Generate custom assets with AI when that better supports a coherent project.
- Keep assets in the repository small enough for a free GitHub-hosted project. Link to large external packs rather than copying multi-gigabyte libraries into the repo; retain only the files needed by a project.

## Research and content policy

- Study a range of Godot courses and other relevant sources to understand topic coverage, teaching order, project structure, and practical methods.
- Record exact source links and findings in focused Markdown research files. Use these findings to create original, learner-specific tutorials and project proposals.
- The public site is not a directory of recommended courses. Cite or credit source material only where it supports a specific explanation or asset.
- Research work should use multiple GPT-6 Luna subagents with distinct source areas, then consolidate findings into the roadmap documents.

## Work sequence

1. Establish this product specification and route future agents through focused Markdown documents.
2. Research curricula, Godot practices, platform considerations, and asset sources; update the roadmap from the evidence.
3. Prepare GitHub issues that turn the agreed roadmap and site work into reviewable tasks.
4. Implement the website and learning projects. Use one subagent per selected game project to prepare its project-specific material and implementation work.

## Scope boundary

The learning roadmap covers 2D game development. Its aim is broad coverage of the skills needed to build and finish 2D games, with specialist and advanced subjects available as optional detours. Three-dimensional game development is outside the initial learning path.
