# Brochesia B Step — Designing a Workflow Builder That Survives Real-World Execution

**Context:** Brochesia  
**My role:** End-to-end responsibility for major frontend/workflow functionality, with connected Android execution considerations  
**Stack:** Web workflow editor, graph traversal, Android/Kotlin ecosystem, Realm local database, synchronization

## The problem

A procedural workflow is easy to describe as a linear checklist and much harder to represent once users can create branches, repeat steps and rejoin paths. B Step let organizations define workflows and run them in a connected operational environment, including Android devices.

The engineering challenge was to align **what an administrator can draw** with **what a device can actually execute**. A graph that looks reasonable in an editor may contain an unreachable node, a cycle or a transition that produces ambiguous execution behavior.

## How I approached it

I worked on the workflow-building experience and the underlying logic needed to move through a graph of steps. Rather than treating the editor as a canvas with arrows, I considered the workflow a typed graph: nodes have meaning, edges represent valid transitions, and the engine must traverse those relationships predictably.

Cycles were a meaningful part of the problem. The correct solution is not always to forbid them; some real procedures repeat until a condition changes. The implementation needs to distinguish legitimate looping behavior from accidental infinite traversal or invalid references.

The Android side introduced offline and synchronization constraints through Realm. A workflow definition is useful only if it remains understandable when it crosses the web-to-device boundary and is executed outside the editor.

## Decisions and tradeoffs

### Graph model versus a rigid sequence of steps

**Gain:** branching and repeated workflows represent real procedures more faithfully.

**Cost:** validation, traversal and debugging are substantially more complex than an ordered list. The application has to reason about edges, entry/exit states, unreachable nodes and cycles.

### Allowing cycles versus guaranteeing termination

Some procedural loops are valid, but uncontrolled cycles can trap a user or a traversal algorithm.

**Tradeoff:** expressive workflows versus clear execution rules, bounded/conditional loops where relevant, and validation of transitions.

I approached cycles as a domain question to be defined explicitly, not as a side effect of a graphical editor.

### Visual editor versus executable source of truth

A visually attractive node editor can mislead if its stored representation differs from what the executor consumes.

**Tradeoff:** editing convenience versus schema rigor. The graph data model should be authoritative; the UI is a projection of that model.

### Offline execution versus always-online coordination

On-device storage and synchronization improve usability in operational environments with imperfect connectivity.

**Cost:** versioning, conflict behavior, and partial sync now matter. The workflow must remain internally consistent even when the device has a previously downloaded definition.

## How I think about verification

Important checks are graph-level, not just UI-level: missing targets, duplicate identifiers, invalid transitions, paths that never reach a terminal state, cycles with no plausible exit, and execution after updating a workflow. On the editor side, users need immediate understandable feedback when they construct an invalid graph.

The most useful test inputs are *small adversarial graphs*: a self-loop, two nodes pointing to each other, a disconnected branch, a conditional path, a deeply nested chain. Those reveal more than a large happy-path example.

## Lesson

Workflow builders are miniature programming environments. Once users can define control flow, the product needs a language model, validation semantics and an execution model — even if the interface looks like a drag-and-drop designer.

> **Portfolio angle:** I developed workflow-building and graph-traversal functionality for B Step, handling branching/cycles and connecting web-authored procedures to an Android/Realm execution environment.

## Details to verify

- The exact cycle-validation and loop-termination policies implemented in the released version.
- Conflict resolution/versioning behavior of workflow synchronization.
- Product usage counts and responsibility split across editor, backend and Android.
