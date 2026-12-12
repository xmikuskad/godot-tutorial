# Godot 2D learning roadmap (proposal)

This proposal synthesizes the [product specification](SPEC.md) and the [research reports](research/README.md). It groups the researched skill inventory into one visible path: the learner sees the current checkpoint, the concepts practised there, and concepts already practised or self-marked as confident. Checkpoints remain browsable in advance; advanced subjects are optional detours.

Each checkpoint offers three pitches with distinct genres and core loops. The learner picks one. Each selected project is scoped as a small complete game and goes through the full cycle: design/scope, asset preparation and credits, implementation, test, polish, and export for the pitch's chosen platform. Detailed project briefs are created only after the learner picks a pitch.

## Main path

### 1. Godot baseline and first complete loop

**Practise:** Quickly check existing node/scene and editor knowledge; trace scene ownership; update GDScript in a gameplay feature; use input actions, signals, collision, a small game-state loop, simple HUD, restart, and debugger. Skip general programming lessons.

- **Score-attack arena** — Windows; evade escalating enemies and chase a score (arcade survival / roguelike flavor).
- **One-room precision platformer** — Windows; jump, collect, reach an exit, and restart quickly (platformer).
- **Push-block vault** — Windows; move crates and unlock a short sequence of puzzle rooms (grid puzzle).

Compare the [three overview briefs](../../site/briefs.js) and ask for the learner's preferred order before starting implementation. Prepare assets for each game only when work on it begins. The first project is also a short baseline check. Use its result to tune explanations and avoid retreading familiar basics.

### 2. Movement, physics, input, and game feel

**Practise:** Choose the right 2D body type; build top-down and platform movement; use velocity, gravity, acceleration, friction, collision layers, delta, input abstraction, and camera follow; tune responsive controls.

- **One-thumb sky climber** — Android; ascend with compact touch controls and readable landing feedback (platformer).
- **Night-shift courier** — Windows; route a top-down delivery through a timed town (arcade navigation).
- **Pocket pinball table** — Windows; use rigid-body motion, bumpers, and score zones (physics arcade).

### 3. Worlds, levels, cameras, and interaction

**Practise:** Build TileSet/TileMapLayer levels, camera and screen/world coordinates, reusable rooms, doors/switches/interactables, animation and transitions; test multiple aspect ratios and authored level flow.

- **Tiny metroidvania** — Windows; explore a connected map and unlock one movement ability (platform adventure).
- **Three-map tower defense** — Windows; place defenses and route waves through authored lanes (strategy).
- **Temple escape** — Android; solve room-to-room environmental puzzles with touch interaction (adventure puzzle).

### 4. Combat, enemies, and state-driven behavior

**Practise:** Separate combat rules from presentation; use hit/hurt areas, health, cooldowns, knockback, projectiles, simple enemy decision states, targeting, and encounter tuning. Introduce finite state machines where they reduce tangled conditionals.

- **Roguelike arena expedition** — Windows; survive distinct enemy waves and choose a temporary upgrade (roguelike action).
- **Museum after dark** — Android; avoid patrols, manipulate switches, and escape without combat (stealth puzzle).
- **Clockwork duel** — Windows; read a boss's telegraphs and defeat it with a small move set (action duel).

### 5. Game data, UI, progression, and saving

**Practise:** Model authored content with Resources and runtime collections; build menus, HUD, dialogue/inventory or equivalent systems, settings, progression, and robust save/load; distinguish current-session state from persistent state.

- **Wayfarer's guild** — Windows; finish a short RPG quest with dialogue, inventory, and a shop (RPG adventure).
- **Moonlit workshop** — Android; automate an idle production chain and keep progress across sessions (idle/incremental).
- **Last-case detective** — Windows; gather clues and resolve a branching investigation (narrative mystery).

### 6. Architecture, reuse, and debugging a growing game

**Practise:** Organize scene boundaries; choose composition, signals, direct references, groups, Resources, and Autoloads deliberately; keep data-driven systems manageable; diagnose defects, create reproducible checks, and refactor only where the project benefits.

- **Rune-draft roguelite** — Windows; assemble a small deck and resolve repeatable turn-based encounters (deckbuilding roguelike).
- **Harbor colony** — Windows; balance workers and resources across a small settlement (management simulation).
- **Puzzle-room toolkit** — Windows; build a short platform puzzle game from reusable room pieces and switches (construction/puzzle platformer).

### 7. Quality, accessibility, platform adaptation, and release

**Practise:** Plan and run a test checklist; tune difficulty and feedback; check readable UI, pause/settings and controls; profile only when measurements justify it; export and smoke-test the build on its intended target. Android projects use both the emulator and a physical device. Publishing remains optional.

- **Tiny terrarium** — Android; grow an idle collection with clear touch targets and saved settings (idle game).
- **Time-trial rooftop run** — Windows; polish keyboard/controller feel and make repeated runs readable (platformer).
- **Colorblind-friendly relic hunt** — Windows; solve a compact visual puzzle with redundant clues and accessibility options (puzzle adventure).

### 8. Capstone: integrate a complete 2D game

**Practise:** Scope a larger but bounded game, identify risk early, reuse prior systems appropriately, test a full playthrough, produce credits and release notes, and deliver an exported build. Select Windows or Android for this project; build only for the chosen target unless a later goal calls for a separate port.

- **Three-town RPG chapter** — Windows; a compact quest across linked areas with dialogue, inventory, and one progression arc (RPG).
- **Shattered gate expedition** — Android; replayable roguelike runs using touch-friendly combat and persistent unlocks (roguelike).
- **Citadel defense campaign** — Windows; several authored maps, tower upgrades, and a short meta-progression loop (tower defense).

## Optional advanced detours

Add these only when the learner wants them or a selected project needs them: procedural generation and navigation, advanced combat/animation trees, shaders and 2D lighting, larger content pipelines, localization, deeper accessibility, advanced profiling, multiplayer, custom editor tools, save migration, and store-specific release practice.

## Research basis and next step

The order follows the patterns found across the course landscape: efficient engine orientation, a complete first game, multiple projects with changing mechanics, repeated use of earlier concepts, debugging, and a capstone. Detailed technical objectives and source links are in the focused reports linked from the [research index](research/README.md).

This is a proposal, not final project acceptance. After review, convert agreed checkpoints and website features into GitHub issues. Create detailed project briefs only when a checkpoint option is selected.
