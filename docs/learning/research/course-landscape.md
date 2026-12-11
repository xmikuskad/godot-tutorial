# Godot 2D Course Landscape

**Research date:** 2026-12-11  
**Purpose:** Internal curriculum research for the roadmap. This document compares course structures and teaching coverage; it is not a public course recommendation list.

## Scope and method

I reviewed first-party Godot documentation and course/curriculum pages published by their creators. Source descriptions below report what those materials say they teach. The later sections are my synthesis against the learner brief in [`SPEC.md`](../SPEC.md). Course pages can change; version/date caveats are noted where visible. The 2024 GDQuest outline explicitly says its early-access outline may change. The older GDQuest RPG course index is useful for sequencing and production themes, but predates Godot 4 and its node/API details should not be copied as current instructions.

## Course and curriculum structures

### Godot official “Step by step” → “Your first 2D game”

**Source claims.** The official getting-started sequence prepares learners with nodes and scenes, instancing, scripting, a first script, input, and signals before the complete “Dodge the Creeps!” game. The game tutorial assumes programming experience and teaches project structure, player movement and sprite changes, random enemy spawning, score, HUD, game over/replay, and audio. It provides prepared assets and a completed GDScript source project; its final lesson points to export guidance.

**Structure useful here.** A compact “engine orientation → foundations → one small complete game” on-ramp. The project is explicitly appropriate for experienced programmers, so it can be used as a diagnostic/fast pass and then extended with learner-owned design work.

**Limits relative to this brief.** One genre and one guided game; it is an introduction rather than a multi-checkpoint curriculum. It does not itself supply three choices per checkpoint, a broader game-making cycle, or post-project implementation writeups.

Sources: [Step by step](https://docs.godotengine.org/en/stable/getting_started/step_by_step/index.html), [Your first 2D game](https://docs.godotengine.org/en/stable/getting_started/first_2d_game/index.html), [Finishing up](https://docs.godotengine.org/en/stable/getting_started/first_2d_game/07.finishing-up.html).

### GDQuest, “Learn 2D Gamedev From Zero With Godot 4” (2024 outline)

**Source claims.** The self-paced outline describes a sequence from editor orientation and GDScript practice into increasingly complete gameplay. Learners start by assembling parts of a simplified final game, then build a top-down ship, collectibles, chest interactions and spawning, linear and branching dialogue, top-down movement, obstacle-course games, debugging, tower defense, procedural hazards, a side-scroller, saved scoreboard/UI, two-player split screen, and a final roguelite-inspired game. Topics listed include signals, physics areas and shapes, scene instancing, timers, data structures, custom resources/serialization, AI, inheritance, raycasts, cameras, code reuse, and managing a larger project. Its course platform outline names quizzes, practices and in-editor validation as parts of the teaching approach.

**Structure useful here.** Short concept projects build toward complete mini-games; later projects reuse earlier components. A distinctive genre/mechanic sequence gives room to experience different movement and game loops rather than repeating one tutorial. A buggy-project debugging module and a larger final challenge expose learners to diagnosis and integration, not just code-along construction.

**Limits relative to this brief.** The published outline is marked early access and subject to change. Its module estimates are substantial; the learner here already knows programming, so GDScript fundamentals should be selective and Java comparisons should be targeted. The outline does not promise three genre choices per checkpoint or a complete scope→assets→test→polish→export cycle for every game. It does not define the requested “after each project” reference writeup.

Source: [GDQuest course outline (PDF)](https://school.gdquest.com/outlines/learn_2d_gamedev_with_godot.pdf). It identifies itself as an early-access outline dated 2024-01-30 and says the outline can change.

### GameDev.tv, “Godot 4 2D Game Dev: Build 3 Games with GDScript”

**Source claims.** Its current public course page presents three playable games in a progression: a top-down physics game (RigidBody2D, impulses and vectors), a side-scrolling shooter (custom signals, animated sprites, enemy spawning, rising difficulty and parallax), and a tile-mapped platformer (raycast enemies, hit/hurt boxes, invincibility, damage-over-time, health, weapons, pickups, inventory and UI). It says the course also covers GDScript, nodes/scenes/signals, movement, combat, enemy behavior, levels, menus, progression, animation, effects, and exporting/sharing. The listed curriculum is grouped into setup and the three project chapters.

**Structure useful here.** A clear series of three playable projects adds practice and complexity while changing the core loop (physics pushing, shooter survival, platforming/combat). Later projects combine prior building blocks. The marketing page explicitly includes complete-game presentation topics such as menus and progression.

**Limits relative to this brief.** The course is presented for beginners, so some programming and setup coverage likely exceeds this learner’s needs. Its page names three game projects, but does not show the detailed teaching workflow for scoping, asset selection/licensing, test plans, platform-specific device testing, or capturing post-project lessons. It does not offer three alternatives at each stage.

Source: [GameDev.tv course page](https://gamedev.tv/courses/godot-2d) (page consulted 2026-12-11).

### GDQuest, older “Godot Course” RPG progression (Godot 3 era)

**Source claims.** The course contents page moves from player/enemy mechanics and levels through UI and game design workflow, then items/inventory, finite-state machines, shop interactions, project structure, level loading, JSON save/load, audio buses/options, camera shake, and debugging. It includes a game-design workflow chapter with concept and game-analysis material.

**Structure useful here.** It explicitly bridges implementation and game design; RPG systems offer a natural context to combine data modeling, UI, inventory, economy, persistence, and architecture. Its later material treats polish and project structure as part of finishing a game, instead of ending at the first playable mechanics.

**Limits relative to this brief.** The source is from the Godot 3 era (the index is dated 2018), so it is evidence of topic order and workflow only, not current API guidance. An RPG-centered course is a narrow path and does not provide varied genre options. It does not establish the requested multi-project checkpoint format or per-project retrospective.

Source: [GDQuest course contents](https://www.gdquest.com/news/2018/10/godot-course-content-list/).

## Expanded free-course and syllabus comparison

This second pass broadens the sample beyond formal course landing pages. It includes free video courses, interactive curricula, sequential written walkthroughs, and recipe libraries. These formats are not interchangeable: a recipe library is useful for targeted mechanics, but it does not necessarily teach an ordered course. “Free” below means that the cited learning material is publicly available without payment; it does not imply a particular open-source license for video, art, or downloads.

| Resource and access | Verified structure and practice | What it contributes to this roadmap | Limits / version notes |
| --- | --- | --- | --- |
| [Godot official: Step by step + Your first 2D game](https://docs.godotengine.org/en/stable/getting_started/first_2d_game/index.html) — free, written, first-party | A short engine orientation precedes a seven-part small game: project setup, player scene/script, enemy, main scene, HUD, and finishing. The finished “Dodge the Creeps!” loop includes movement, spawn timing, score, game-over/restart, and audio. | Best compact engine-baseline diagnostic and first complete loop; written instructions are easy to pause and inspect. | One guided game and genre. Engine-doc URLs use the moving `stable` alias, so re-check against the installed Godot version when a lesson is written. |
| [GDQuest: Learn GDScript From Zero](https://gdquest.github.io/learn-gdscript/) — free, open-source interactive app | Browser-based, multilingual lessons with small coding exercises. The creators describe it as a stepping stone to programming, not a complete programming course. GDQuest’s learning-path page calls it a 10-hour interactive course. | Selectively use only unfamiliar GDScript syntax/runtime ideas; the learner already programs in Java and does not need generic programming instruction. | It does not teach a complete game-development cycle or multiple game systems. Official repository supports the free/open-source claim; course length is the creator’s estimate. |
| [GDQuest: first complete 2D game in Godot 4](https://www.gdquest.com/tutorial/godot/2d/first-2d-game-godot-4/) — free video with workbook and solution downloads | Builds a Vampire Survivors-style arena survival game: move, aim/shoot, spawn and chase enemies, apply damage/health, and reach a game-over state. It supplies code references, FAQ/troubleshooting, and a bonus on limiting active enemies. Creator page says originally Godot 4.1 and updated to Godot 4.6. | A short, contrasting first-game option and unusually useful “stuck” support: workbook first, compare solution only when needed, then optional extension. | The page says project assets are CC BY-NC-SA and code MIT; verify those conditions before reusing assets. It is a focused single-sitting build, not a broader production cycle. |
| [GDQuest: Beginner Edition learning path](https://www.gdquest.com/tutorial/godot/learning-paths/beginner/) — free curated collection | Curates editor tour, GDScript course, a two-hour complete Godot 4 2D game, engine references, and a deliberate shift toward experimenting and adding mechanics independently. It also links lightweight game-design and shader/math detours. | Strong precedent for practice first, optional just-in-time theory, and an explicit transition from following a tutorial to modifying/building independently. | A curated path across resources, not one unified project curriculum; assumes a beginner and includes generic programming material that should be skipped or accelerated here. |
| [Clear Code: Ultimate Introduction to Godot 4 (2D)](https://www.youtube.com/watch?v=nAh_Kx5Zh5Q) and its [code/resources repository](https://github.com/clear-code-projects/UltimateGodotIntro2D) — free video and code | Long-form 2D introduction (the creator’s channel lists the original at 11:32:41); the repository separates resources and a full-game project. Video chapter metadata includes 2D physics such as `RigidBody2D`; later community discussion describes a newer, shorter 4.5/4.6-era introduction as well. Repository code is CC0, while artwork and sounds have separate credited sources. | Shows the value of one broad guided build with a reference project and project assets; useful for locating topics and seeing engine workflow end to end. | The original is tied to Godot 4-era behavior and very long. The newer video’s exact chapter list was not independently verified in this pass; treat Reddit version/length comments as learner reports, not the syllabus. Check timestamps and the README before adopting any topic. |
| [KidsCanCode: Godot 4 Recipes, 2D](https://kidscancode.org/godot_recipes/4.x/2d/index.html) and [Your First 2D Game](https://kidscancode.org/godot_recipes/4.x/games/first_2d/) — free written examples | The recipe index includes top-down/platform/grid movement, projectiles, coyote time, moving platforms, 2D grid pathfinding, Y-sort, camera, screen wrap, and collision. Its sequential first-game project is a classic shoot-em-up and explicitly progresses through setup, player, bullet, enemies, and main game. | Particularly useful as a practical concept map: several possible mechanics and implementation variants without forcing a single genre on every checkpoint. The beginner article explicitly calls for playtesting each change. | This is a cookbook/reference, not a deliberate full course. The site’s 4.x section identifies itself as Godot 4.0; check each recipe for later API/editor changes before copying it. |
| [Brackeys: How to make a Video Game — Godot Beginner Tutorial](https://www.youtube.com/watch?v=LOhfqjmasi0) — free video | A roughly 77-minute focused 2D platformer build (the video length is shown by the creator’s channel). It demonstrates one rapid, complete-feeling vertical slice rather than a multi-project course. | Useful compact sample of learning the editor while making a recognizable game; pairs well with an immediate solo variation. | The video is older than current Godot 4.x releases; community posts flag version differences. It is too compressed to serve as the roadmap or to cover finishing, testing, asset provenance, and export in depth. |
| [HeartBeast: How to Make an Action RPG](https://www.youtube.com/watch?v=l_yTe50tHVg) — free video series entry | The first Godot 4 lesson sets up pixel-art project settings, `CharacterBody2D`, sprite and GDScript movement, and scene composition; the creator says animation, collisions, and combat follow in later videos. It explicitly targets viewers with basic programming knowledge. | A good example of sequencing a preferred genre from a playable controllable character into combat systems, close to the learner’s existing coding background. | The opened source establishes the first lesson, not a complete stable syllabus or the total coverage of the entire series. Do not infer export, persistence, or full production-cycle coverage from the first episode. |
| [GameDev Tavern: Godot 101 course thread and playlist](https://www.reddit.com/r/godot/comments/1wkpdef/godot_101_a_free_18h_course_for_absolute_beginners/) — publicly viewable video course, creator-authored announcement | The creator describes four chapters (Godot 101/201/301/401), each with new foundations/data structures, hands-on code challenges, and a game built from scratch: whack-a-mole, two-player reflex, Breakout, and a simplified Vampire Survivors clone. The post links the [playlist](https://www.youtube.com/playlist?list=PLNR-4ZAXZpCA). | A notable progression across different tiny game loops with explicit challenges between them. The playlist author also links a separate 2D beat-'em-up series. | The evidence here is a creator-authored Reddit syllabus rather than a separate course catalogue; it targets absolute programming beginners and reports scheduled releases, so verify that all episodes are now published and review lesson timestamps before relying on completeness. |

### Curriculum comparisons that change our draft

- **Don’t spend the learner’s time teaching programming from zero.** GDQuest’s own descriptions distinguish its GDScript app as a programming stepping stone. For this learner, the first checkpoint should instead test nodes/scenes, inspector, input, signals, and basic GDScript in context, then branch to only the unfamiliar pieces.
- **Offer different mechanics and loops, not just three cosmetic themes.** Public examples span survival arena, shoot-'em-up, platformer, action RPG, physics pushing, and reflex/Breakout games. Our three pitches at each checkpoint should differ in both genre and the decisions the player makes, while sharing the same learning objective.
- **Move from following to modifying early.** GDQuest explicitly recommends spending time experimenting after a guided tutorial. Community discussion independently describes pausing after a section and implementing from memory or applying the concept to a separate project. This supports progressive hints and “try a variation” acceptance steps rather than publishing a full solution up front.
- **Teach how to consult references.** Recipe libraries are valuable at the moment a mechanic is needed, but versioned recipes and older video courses can drift. Every checkpoint should point to the matching current official Godot reference for engine facts; a tutorial should not encourage copying code without understanding why it works.
- **Make completion broader than “the scene runs.”** Sample course pages commonly advertise mechanics, UI, menus, enemies, and effects; their public outlines less consistently promise asset-license records, test plans, device checks, export smoke tests, or postmortems. Those are explicit roadmap steps because the learner wants a realistic complete-game cycle.

## Reddit discussion sample (anecdotal, not curriculum authority)

These posts are a small sample of learner and creator discussion, not a vote or representative survey. Use them to spot friction and test roadmap assumptions; use primary course pages and Godot documentation for technical claims.

| Discussion (date shown by Reddit at research time) | What participants report | How to use this evidence cautiously |
| --- | --- | --- |
| [“Any good beginner tutorials (as well as exercises and projects) that are recent?”](https://www.reddit.com/r/godot/comments/1uynscs/any_good_beginner_tutorials_as_well_as_exercises/) (2026) | One learner compares an older and newer Clear Code long-form introduction and reports outdated details in the older video; other replies favor learning concepts and using documentation, or changing tutorial code to make it one’s own. | Supports version labels, small “change one mechanic” exercises, and source/version checks. These are individual experiences, not a measured failure rate. |
| [“Are GDQuest lessons and tutorials actually good?”](https://www.reddit.com/r/godot/comments/1p9n8gx/are_gdquest_lessons_and_tutorials_actually_good/) (2025) | Some users praise interactive lessons and detailed explanations; one says important subjects feel missing, while another notes a GodotGameLab deck-builder/autobattler series. | Conflicting impressions show that “good tutorial” depends on learner goals and coverage. Compare stated outcomes, not reputation alone. |
| [“First Game After 2 years of Tutorial Hell”](https://www.reddit.com/r/godot/comments/1lcjq3e/) (2025) | A learner describes eventually completing a first game after years of tutorial-following; comments discuss chunking the video and trying concepts in a separate project. | A single retrospective cannot prove a particular method works, but motivates checkpoints that require a small independent variation before completion. |
| [“15 Great Godot 4 beginner tutorials if you're new”](https://www.reddit.com/r/godot/comments/1lhc1yv/15_great_godot_4_beginner_tutorials_if_youre_new/) (2025) | Community members add more tutorial creators, recommend GDQuest’s interactive language course for non-programmers, and discuss the difficulty beginners can face. | Useful as a discovery trail to compare primary materials; not used as the curriculum itself and not treated as endorsement. |
| [“Godot courses”](https://www.reddit.com/r/godot/comments/1v3jvxy/godot_courses/) (2026) | Replies point newcomers toward the official first-game guide, Brackeys, and GDQuest; comments vary between “enough free information” and personal recommendations. | Corroborates that the official first game is a common community starting point, but popularity alone is not evidence that it fits this learner’s needs. |
| [“Godot 101: a free 18h course for absolute beginners”](https://www.reddit.com/r/godot/comments/1wkpdef/godot_101_a_free_18h_course_for_absolute_beginners/) (2026) | Creator announces a four-part course with code challenges and a complete small game per chapter; early users respond positively. | Treat outline as self-reported until checking playlist completeness and actual chapters. Its absolute-beginner scope likely includes material this learner can skip. |
| [“Learn GDScript From Zero … got a big update”](https://www.reddit.com/r/godot/comments/1w3jw5o/learn_gdscript_from_zero_free_and_open_source/) (2026) | The creator/community discussion emphasizes free/open-source access and programming independence; replies mention translation maintenance after lesson updates. | Confirms why the project is a useful optional bridge and why language/version maintenance can be a real cost. Its goal is programming literacy rather than a full game project. |

### Practical synthesis after the expanded sample

The stronger evidence base points toward a **hybrid original curriculum**, not a link directory or a repackaged course: (1) a short Godot-specific baseline for an experienced programmer; (2) one compact complete game to prove the editor/runtime workflow; (3) checkpoint-sized projects with genre/loop choices and variation tasks; (4) optional concise concept explainers and recipes connected to mechanics; and (5) explicit scope, asset provenance, playtesting, polish, export, and retrospective work. A learner should be able to consult course sources privately without having to follow any single course in order.

The public sample still has a coverage bias: free resources are disproportionately beginner-oriented and video-led, while formal published syllabi are sparse. Reddit adds pain points and discovery leads, but does not close that evidence gap. For later curriculum decisions, record uncertainty instead of overclaiming that a topic is universally taught or that one pedagogical approach is proven.

## Cross-source takeaways

**Observed in sources:** The clearest beginner progression starts with editor/scene/script/input/signal basics, then makes one finished small game. Broader curricula add multiple projects, different movement models, collision and physics, UI, enemy behavior, persistence, debugging, and a capstone. Strong practice patterns include gradually reducing guidance, revisiting mechanics in new contexts, debugging an intentionally broken game, and integrating accumulated techniques in a final project. The Godot reference material supports separate, just-in-time explanations for engine concepts such as [GDScript](https://docs.godotengine.org/en/stable/tutorials/scripting/gdscript/gdscript_basics.html), [resources](https://docs.godotengine.org/en/stable/tutorials/scripting/resources.html), and [debugging tools](https://docs.godotengine.org/en/stable/tutorials/scripting/debug/overview_of_debugging_tools.html).

**Synthesis for this learner:** Use the official “first complete game” as an efficient Godot knowledge check, not as the whole beginner course. Spend the saved time on engine-specific design choices, game feel, data/resources, and full project completion. Keep the primary path ordered but browsable, make theory expandable, and present three structurally different game pitches against each checkpoint’s learning objective. Reuse concepts across later games to make transfer visible. Do not copy any one course’s full sequence or project; synthesize an original curriculum around the learner’s interests and practical gaps.

## Gaps against the brief

The reviewed curricula provide useful topic lists and project sequences, but none of the reviewed source pages establishes all of these requirements together:

- One large, ordered, visible roadmap with checkpoints and a clear current checkpoint, while keeping future material browsable.
- Three meaningfully different genre and gameplay-loop choices at every checkpoint, including a preferred genre and no sports games.
- Small, complete games after the first checkpoint, with an explicit scope/design, asset preparation/licensing, implementation, testing, polish, and selected-platform export loop.
- Selective content for a senior Java developer: no generic programming course, efficient Godot baseline check, and targeted GDScript/Java differences.
- Optional theory, staged hints when stuck, and per-project postmortems turned into enduring implementation tutorials.
- The complete practical surround of Windows or Android target selection, actual Android-device/emulator testing where chosen, and optional publishing. Official engine documentation covers export setup and Android one-click deployment, but these are engine references rather than a project curriculum: [exporting projects](https://docs.godotengine.org/en/stable/tutorials/export/exporting_projects.html), [exporting for Android](https://docs.godotengine.org/en/stable/tutorials/export/exporting_for_android.html), [one-click deploy](https://docs.godotengine.org/en/stable/tutorials/export/one-click_deploy.html).

These are curriculum/product requirements from the learner brief, not claims that the courses themselves are deficient in their full paid or unpublished content.

## Proposed ordered concept and skill inventory

This is an inventory for later roadmap synthesis, **not** a checkpoint design or a final roadmap. Sequence is based on dependencies and the observed teaching structures above. Each item can later be taught through a project; explanations can remain optional reference material.

1. **Godot baseline and GDScript translation:** editor navigation; project settings; scenes, nodes, resources, inspector; running/debugging; input map; typed GDScript syntax, annotations, lifecycle callbacks, signals, and concise comparisons to Java; detect what the learner already knows.
2. **2D scene composition and a complete first loop:** coordinate system, sprites/animation, player input and movement, collision/areas, reusable scenes and instancing, timers/spawning, signals, score/state, minimal HUD, restart/game over; small scope and a playable exported desktop build.
3. **Movement and control models:** top-down 4/8-way, platformer acceleration/jump/gravity, physics-driven movement, camera follow/dead zones; choose `CharacterBody2D`, `RigidBody2D`, or other nodes by behavior.
4. **Gameplay feedback and combat:** hit/hurt detection, health/damage, invulnerability windows, knockback, projectiles, enemy patterns, target detection/raycasting, simple state machines, animation/audio/camera feedback and readability.
5. **Level and world construction:** TileSets/TileMaps, level boundaries, camera framing, checkpoints, transitions/loaders, parallax, navigation/pathfinding at a simple 2D scale, procedural variation where it serves replayability.
6. **Game state, interaction and data:** pickups, interaction prompts, doors/switches, dialogue, inventories, equipment, shops/economy or abilities; arrays/dictionaries/enums, custom `Resource` data, separating authored data from runtime state.
7. **UI, progression and persistence:** title/pause/options/results screens, responsive Control layouts, input focus, HUD, progression/unlocks, save/load, settings and local records; distinguish session state from persistent state.
8. **Project architecture and maintainability:** scene boundaries, composition vs inheritance, signals vs direct references, autoloads only where justified, state machines, reusable systems, resource conventions, folder organization, version control and readable iteration.
9. **Testing and debugging practice:** expected-behavior checklists, edge cases, debugger/breakpoints/remote scene tree, visible collision shapes, reproducible bug reports, tuning, regression checks; deliberately revisit defects in later work.
10. **Game feel, accessibility and finishing:** iteration on controls and pacing, particles/tweens/audio, effects and screen feedback, readable UI, pause/remap/volume options as appropriate, performance profiling only when needed, credits and asset/license records.
11. **Targeting, export and release:** choose Windows desktop or Android based on the project; display/input adaptations; Android emulator and physical-device validation for Android games; export presets/templates, release build smoke checks, packaging and optional publishing notes.
12. **Integration and capstone readiness:** read and extend unfamiliar code, combine selected prior systems into a coherent game, constrain scope, identify technical/art risks early, plan milestones, test a complete player journey, and record a useful post-project implementation retrospective.

**Optional detours to consider later:** procedural generation, advanced navigation/AI, shader effects, 2D skeletal animation, accessibility depth, advanced profiling, multiplayer/split screen, custom tools, and architecture patterns beyond what current projects need. Include only when they advance a chosen project or a stated learning goal.

## Source register

- [Godot documentation: Step by step](https://docs.godotengine.org/en/stable/getting_started/step_by_step/index.html)
- [Godot documentation: Your first 2D game](https://docs.godotengine.org/en/stable/getting_started/first_2d_game/index.html)
- [Godot documentation: finishing the first game](https://docs.godotengine.org/en/stable/getting_started/first_2d_game/07.finishing-up.html)
- [GDQuest: Learn 2D Gamedev From Zero with Godot 4 outline](https://school.gdquest.com/outlines/learn_2d_gamedev_with_godot.pdf)
- [GameDev.tv: Godot 4 2D Game Dev, Build 3 Games with GDScript](https://gamedev.tv/courses/godot-2d)
- [GDQuest: Godot course contents](https://www.gdquest.com/news/2018/10/godot-course-content-list/)
- [Godot documentation: GDScript reference](https://docs.godotengine.org/en/stable/tutorials/scripting/gdscript/gdscript_basics.html)
- [Godot documentation: Resources](https://docs.godotengine.org/en/stable/tutorials/scripting/resources.html)
- [Godot documentation: debugging tools](https://docs.godotengine.org/en/stable/tutorials/scripting/debug/overview_of_debugging_tools.html)
- [Godot documentation: exporting projects](https://docs.godotengine.org/en/stable/tutorials/export/exporting_projects.html)
- [Godot documentation: Android export](https://docs.godotengine.org/en/stable/tutorials/export/exporting_for_android.html)
- [Godot documentation: one-click deploy](https://docs.godotengine.org/en/stable/tutorials/export/one-click_deploy.html)
- [GDQuest: Learn GDScript From Zero interactive app](https://gdquest.github.io/learn-gdscript/)
- [GDQuest: first complete 2D game with Godot 4](https://www.gdquest.com/tutorial/godot/2d/first-2d-game-godot-4/)
- [GDQuest: beginner learning path](https://www.gdquest.com/tutorial/godot/learning-paths/beginner/)
- [GDQuest: first 2D game library entry](https://www.gdquest.com/library/first_2d_game_godot4_vampire_survivor/)
- [Clear Code: Ultimate Introduction to Godot 4 video](https://www.youtube.com/watch?v=nAh_Kx5Zh5Q)
- [Clear Code: Godot 4 2D project resources and CC0 code](https://github.com/clear-code-projects/UltimateGodotIntro2D)
- [KidsCanCode: Godot 4 Recipes 2D index](https://kidscancode.org/godot_recipes/4.x/2d/index.html)
- [KidsCanCode: First 2D Game sequence](https://kidscancode.org/godot_recipes/4.x/games/first_2d/)
- [Brackeys: How to make a Video Game — Godot Beginner Tutorial](https://www.youtube.com/watch?v=LOhfqjmasi0)
- [HeartBeast: How to Make an Action RPG, first lesson](https://www.youtube.com/watch?v=l_yTe50tHVg)
- [GameDev Tavern: Godot 101 creator syllabus and playlist](https://www.reddit.com/r/godot/comments/1wkpdef/godot_101_a_free_18h_course_for_absolute_beginners/)
- [Reddit: recent beginner tutorials, version drift and practice discussion](https://www.reddit.com/r/godot/comments/1uynscs/any_good_beginner_tutorials_as_well_as_exercises/)
- [Reddit: learner views on GDQuest courses and tutorials](https://www.reddit.com/r/godot/comments/1p9n8gx/are_gdquest_lessons_and_tutorials_actually_good/)
- [Reddit: first game after tutorial hell](https://www.reddit.com/r/godot/comments/1lcjq3e/)
- [Reddit: community list of beginner Godot 4 tutorials](https://www.reddit.com/r/godot/comments/1lhc1yv/15_great_godot_4_beginner_tutorials_if_youre_new/)
- [Reddit: Godot course discussion](https://www.reddit.com/r/godot/comments/1v3jvxy/godot_courses/)
- [Reddit: Learn GDScript From Zero update and translation discussion](https://www.reddit.com/r/godot/comments/1w3jw5o/learn_gdscript_from_zero_free_and_open_source/)
