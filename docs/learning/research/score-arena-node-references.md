# Godot 4.7 reference: score-attack arena building blocks

This focused reference maps the official Godot 4.7 API and editor concepts to a small learner-built 2D top-down score-attack arena. The “Teaching application” notes are recommendations for this exercise; API facts and caveats are supported by the linked official documentation. Use documentation version 4.7 alongside a 4.7 project.

## Stage map

| Stage | Useful official references |
| --- | --- |
| Project and scene composition | [Nodes and scenes](https://docs.godotengine.org/en/4.7/getting_started/step_by_step/nodes_and_scenes.html), [scene organization](https://docs.godotengine.org/en/4.7/tutorials/best_practices/scene_organization.html) |
| CharacterBody2D movement and `Input.get_vector()` | [CharacterBody2D class](https://docs.godotengine.org/en/4.7/classes/class_characterbody2d.html), [using CharacterBody2D](https://docs.godotengine.org/en/4.7/tutorials/physics/using_character_body_2d.html), [Input class](https://docs.godotengine.org/en/4.7/classes/class_input.html) |
| Area2D pickup overlaps and signals | [Area2D class](https://docs.godotengine.org/en/4.7/classes/class_area2d.html), [CollisionObject2D class](https://docs.godotengine.org/en/4.7/classes/class_collisionobject2d.html), [using signals](https://docs.godotengine.org/en/4.7/getting_started/step_by_step/signals.html) |
| Timer-driven enemy spawns | [Timer class](https://docs.godotengine.org/en/4.7/classes/class_timer.html), [using signals](https://docs.godotengine.org/en/4.7/getting_started/step_by_step/signals.html) |
| PackedScene instantiate and add_child | [PackedScene class](https://docs.godotengine.org/en/4.7/classes/class_packedscene.html), [Node class](https://docs.godotengine.org/en/4.7/classes/class_node.html), [nodes and scene instances](https://docs.godotengine.org/en/4.7/tutorials/scripting/nodes_and_scene_instances.html) |
| Cleanup with queue_free and VisibleOnScreenNotifier2D | [Node class](https://docs.godotengine.org/en/4.7/classes/class_node.html), [VisibleOnScreenNotifier2D class](https://docs.godotengine.org/en/4.7/classes/class_visibleonscreennotifier2d.html) |
| HUD with Control and CanvasLayer | [Control class](https://docs.godotengine.org/en/4.7/classes/class_control.html), [CanvasLayer class](https://docs.godotengine.org/en/4.7/classes/class_canvaslayer.html), [canvas layers](https://docs.godotengine.org/en/4.7/tutorials/2d/canvas_layers.html) |
| State, restart, debugger | [SceneTree class](https://docs.godotengine.org/en/4.7/classes/class_scenetree.html), [Node class](https://docs.godotengine.org/en/4.7/classes/class_node.html), [Debugger panel](https://docs.godotengine.org/en/4.7/tutorials/scripting/debug/debugger_panel.html) |
| Windows export | [Exporting projects](https://docs.godotengine.org/en/4.7/tutorials/export/exporting_projects.html), [Exporting for Windows](https://docs.godotengine.org/en/4.7/tutorials/export/exporting_for_windows.html) |

## Project and scene composition

**Official facts.** A Godot scene is a tree of nodes that can be saved as a reusable `PackedScene`; nodes are attached to a parent and participate in the scene tree. The project main scene is the entry point when running the project. `Node.add_child(node, force_readable_name=false, internal=0)` adds a node to the child list and scene tree; `Node.get_node(path)` resolves a node path. See [Nodes and scenes](https://docs.godotengine.org/en/4.7/getting_started/step_by_step/nodes_and_scenes.html), [Node](https://docs.godotengine.org/en/4.7/classes/class_node.html), and [scene organization](https://docs.godotengine.org/en/4.7/tutorials/best_practices/scene_organization.html).

**Teaching application.** A compact starting tree could be `Main (Node2D)`, with `Player`, spawn `Timer`, world/container for enemies and pickups, and a separate HUD scene. Make player, enemy, and pickup their own scenes when they have independent behavior or repeated instances. Keep ownership and node paths visible to the learner before introducing more architecture.

**Common traps.** A node reference/path depends on the actual scene hierarchy and node name. Moving or renaming a node can break a hard-coded path. A node created with `.new()` is not in the live scene until added to the tree. Choose a parent deliberately: a spawned object's transform is interpreted relative to its parent, so adding a world object under a moving player can make it inherit player transforms.

## CharacterBody2D movement and Input.get_vector()

**Official facts.** `CharacterBody2D` is a code-controlled physics body; the engine does not apply gravity or move it automatically. Its `velocity: Vector2` is in pixels per second. `move_and_slide()` uses and may modify `velocity`; call movement methods in `_physics_process()`. `motion_mode` distinguishes grounded movement from floating movement; `MOTION_MODE_FLOATING` treats collisions as walls. `Input.get_vector(negative_x, positive_x, negative_y, positive_y, deadzone=-1.0)` returns a normalized directional `Vector2` with a circular deadzone, which avoids faster diagonal motion. See [CharacterBody2D](https://docs.godotengine.org/en/4.7/classes/class_characterbody2d.html), [using CharacterBody2D](https://docs.godotengine.org/en/4.7/tutorials/physics/using_character_body_2d.html), and [Input](https://docs.godotengine.org/en/4.7/classes/class_input.html).

**Teaching application.** Define four actions in Project Settings → Input Map, then read them in order with `Input.get_vector("move_left", "move_right", "move_up", "move_down")`. Multiply the result by a speed to assign `velocity`, and call `move_and_slide()` in `_physics_process()`. For a top-down character, set `motion_mode` to floating in the Inspector or script.

**Common traps.** Do not multiply velocity by `delta` before `move_and_slide()`; the method consumes velocity in pixels per second and applies the physics timestep. Do not assign `position` directly for collision-aware movement. Input action order determines vector signs. A missing or misspelled Input Map action means the intended controls do not work. The `ui_*` actions exist by default, but custom `move_*` actions make project controls explicit.

## Area2D pickup overlaps and signals

**Official facts.** `Area2D` detects bodies and areas entering, exiting, and overlapping it. Relevant properties include `monitoring` (whether it detects overlaps), `monitorable` (whether other areas can detect it), and `collision_layer` / `collision_mask` inherited from `CollisionObject2D`. Signals include `body_entered(body: Node2D)`, `body_exited(body: Node2D)`, `area_entered(area: Area2D)`, and `area_exited(area: Area2D)`. `body_entered` requires `monitoring` enabled and a configured collision shape; area overlap signals likewise require monitoring. See [Area2D](https://docs.godotengine.org/en/4.7/classes/class_area2d.html), [CollisionObject2D](https://docs.godotengine.org/en/4.7/classes/class_collisionobject2d.html), and [signals](https://docs.godotengine.org/en/4.7/getting_started/step_by_step/signals.html).

**Teaching application.** Make the pickup an `Area2D` with a `CollisionShape2D`; connect `body_entered` to its script and check that the body is the player before awarding score and calling `queue_free()` on the pickup. Put player and pickup on intentional collision layers/masks.

**Common traps.** A visible sprite is not itself a collision shape. Confirm the shape is enabled and layer/mask bits allow detection. Use `body_entered` for a `CharacterBody2D` player; use `area_entered` only if the player interaction shape is itself an `Area2D`. If multiple overlapping bodies are possible, filter the callback instead of assuming every body is the player. A signal callback receives the body/area argument.

## Timer-driven enemy spawns

**Official facts.** `Timer` emits `timeout` when its `wait_time` elapses. `start(time_sec=-1.0)` starts or restarts its countdown; `stop()` stops it; `one_shot` controls whether it stops after one timeout; `autostart` starts it when it enters the scene tree. `time_left` reports the remaining time. Timer updates are affected by `Engine.time_scale`; very short wait times can be inconsistent, so the docs recommend processing-mode alternatives for very short intervals. See [Timer](https://docs.godotengine.org/en/4.7/classes/class_timer.html) and [signals](https://docs.godotengine.org/en/4.7/getting_started/step_by_step/signals.html).

**Teaching application.** Put a `Timer` under a game controller, set a readable initial `wait_time`, connect `timeout`, and instantiate one enemy per callback. Adjust the interval later to express score-attack escalation.

**Common traps.** `timeout` occurs only if the timer is running. `one_shot` defaults to false (repeating). Calling `start()` restarts an already running timer. `autostart` defaults to false and resets to false after the Timer enters the tree. Be deliberate about pausing and time scale; a timer's process callback mode affects whether it runs while the tree is paused.

## PackedScene instantiate and add_child

**Official facts.** `PackedScene` is a packed scene resource. `instantiate(edit_state=0)` creates a node hierarchy from the packed scene and returns its root node; the instance must be added to the active tree to participate in the running scene. `Node.add_child(node)` attaches it under a parent. See [PackedScene](https://docs.godotengine.org/en/4.7/classes/class_packedscene.html), [Node](https://docs.godotengine.org/en/4.7/classes/class_node.html), and [nodes and scene instances](https://docs.godotengine.org/en/4.7/tutorials/scripting/nodes_and_scene_instances.html).

**Teaching application.** Preload or export a `PackedScene` reference for the enemy, call `instantiate()`, set any spawn position/configuration, then `add_child()` to the world container. This makes the Timer callback a clear reusable-scene example.

**Common traps.** `instantiate()` does not add the result to the tree. Ensure the resource points to the intended `.tscn` and that the instantiated root supports the properties/methods the caller uses. Set a global position after choosing a parent if the spawn location is in world coordinates; local and global coordinates differ under transformed parents.

## Cleanup: queue_free and VisibleOnScreenNotifier2D

**Official facts.** `Node.queue_free()` queues a node and its children for deletion at the end of the current frame; it is safer than immediate deletion while callbacks or scene-tree iteration are in progress. `VisibleOnScreenNotifier2D` is a rectangular `Node2D` region and emits `screen_entered` / `screen_exited` when any part becomes visible / no longer visible. It uses render culling and will not function if `CanvasItem.visible` is false. Its `rect` defines the detection rectangle. See [Node](https://docs.godotengine.org/en/4.7/classes/class_node.html) and [VisibleOnScreenNotifier2D](https://docs.godotengine.org/en/4.7/classes/class_visibleonscreennotifier2d.html).

**Teaching application.** Call `queue_free()` when an enemy/pickup is defeated or collected. Optionally add a `VisibleOnScreenNotifier2D` to fast projectiles or disposable enemies and use `screen_exited` to clean them up after they leave the view.

**Common traps.** Queued nodes remain valid until end-of-frame, so avoid assuming deletion has happened synchronously. A notifier only observes its rectangle, not arbitrary children or collision bounds. If the node is hidden, notifier signals do not work. Off-screen cleanup is inappropriate for enemies that should re-enter view or projectiles that can hit targets outside the camera.

## HUD: Control and CanvasLayer

**Official facts.** `Control` is the base class for UI nodes, with anchors and offsets for sizing/positioning relative to its parent control or viewport. `CanvasLayer` draws its CanvasItem descendants on an independent 2D layer; the default world is layer 0, and a higher layer draws above lower layers. CanvasLayer transforms do not follow the world canvas transform, making it suitable for fixed-screen HUDs. See [Control](https://docs.godotengine.org/en/4.7/classes/class_control.html), [CanvasLayer](https://docs.godotengine.org/en/4.7/classes/class_canvaslayer.html), and [canvas layers](https://docs.godotengine.org/en/4.7/tutorials/2d/canvas_layers.html).

**Teaching application.** Build a HUD scene rooted at `CanvasLayer`, with `Control` containers and labels for score/time. Keep game-world nodes under `Node2D` and screen UI under the canvas layer; update labels from a score/state owner through a signal or a direct reference appropriate to this small project.

**Common traps.** A `Control` uses anchors/offsets and layout rules; treating its position exactly like a `Node2D` can lead to confusing resizing behavior. CanvasLayer controls canvas placement and layer order, not normal sibling draw order; for world objects use scene order or `CanvasItem.z_index`. Test anchors at the target window size/aspect ratio.

## State, restart, and debugger

**Official facts.** `SceneTree` owns the running scene tree and provides `paused`, `current_scene`, `change_scene_to_packed(packed_scene)`, and `reload_current_scene()`. Scene changes are deferred; `change_scene_to_packed()` returns an `Error`, and `current_scene` can be temporarily null during the change. `Node` provides `_ready()`, `_process(delta)`, `_physics_process(delta)`, and `process_mode`. The debugger panel exposes errors/warnings, stack traces, breakpoints, and an expression evaluator. See [SceneTree](https://docs.godotengine.org/en/4.7/classes/class_scenetree.html), [Node](https://docs.godotengine.org/en/4.7/classes/class_node.html), and [Debugger panel](https://docs.godotengine.org/en/4.7/tutorials/scripting/debug/debugger_panel.html).

**Teaching application.** Keep a simple run state such as playing/game-over and score in a main controller. On game over, stop spawning, show a HUD overlay, then restart with `get_tree().reload_current_scene()` from a button callback. Pause can be represented with `get_tree().paused = true` and a UI process mode that remains active.

**Common traps.** A paused scene tree pauses nodes according to their `process_mode`; ensure the pause/restart UI can still process input. A scene change is deferred, so do not assume `current_scene` updates immediately on the same line. Read the debugger's first error and stack trace, and inspect the Remote tree for runtime instances rather than relying only on the editor's Local tree.

## Windows export

**Official facts.** Export requires an export preset and matching export templates. The Windows preset produces a Windows executable and project data package; x86_64 is the default architecture. The exported optimized binary does not contain the editor/debugger. The editor supports debug and release export, and command-line export still requires a named preset. See [Exporting projects](https://docs.godotengine.org/en/4.7/tutorials/export/exporting_projects.html) and [Exporting for Windows](https://docs.godotengine.org/en/4.7/tutorials/export/exporting_for_windows.html).

**Teaching application.** Add a Windows Desktop preset, install the matching 4.7 export templates, export a release build, and run the resulting executable from its output folder as a smoke test. Keep the executable and its generated PCK together unless choosing an export option that embeds the PCK.

**Common traps.** A PCK-only export is game data, not a standalone executable. Editor play success does not prove that the exported folder is complete or that the release preset runs. Architecture must match the target machine. Export templates must correspond to the Godot editor version used for the project.

## Official source index

All API and workflow links above use the versioned official Godot 4.7 manual. The separation between “Official facts” and “Teaching application” is intentional: proposed node trees and learner sequencing are exercise-specific advice, not engine requirements.
