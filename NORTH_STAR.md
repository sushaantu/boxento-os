# Boxento North Star

## One Sentence

**Apps, widgets, and icons are the same thing—just at different sizes.**

---

## The Concept

Boxento is a design provocation for spatial computing. It applies semantic zoom to an entire operating system, creating unified surfaces that scale continuously from icon to app.

This isn't about fixing something broken. It's about extending an elegant existing idea—semantic zoom—into AR/VR, rather than inventing a new paradigm.

---

## The Gap Today

Apple already has icons, widgets, and apps. But they're **disconnected**.

You can't drag the corner of a widget and watch it smoothly become an app. You can't shrink an app into a glanceable widget. The genie effect exists precisely because icons and apps are fundamentally separate—it tries to create a visual bridge between disconnected things.

**Continuity is what's missing.**

Windows Phone Live Tiles got some things right:
- Live, glanceable information on tiles
- Resizable (small/medium/large)

But they were:
- Grid-locked (no spatial freedom)
- Still disconnected from apps (tapping opened a separate thing)

---

## Who This Is For

**AR/VR early adopters**—people using Vision Pro, Quest, or waiting for future glasses.

Not because current AR is broken, but because spatial computing is the natural home for this idea. In physical space, the ability to pinch-resize a calendar on your wall, pin it where you want, and have it reveal more as you give it space—that feels right.

---

## Core Principles

### 1. One Surface
Your calendar as an icon, widget, or full app is the same thing—just at different sizes. No mental model switching.

### 2. Continuity
Resize to reveal more. Shrink to glance. The transition is smooth, not a jump between modes.

### 3. Spatial Freedom
Pin surfaces anywhere in your environment. A clock on the wall. Notes beside your workspace. Video filling your view.

### 4. Cross-Device Consistency
Move between watch, phone, glasses, display—same interaction model everywhere. Learn it once.

### 5. Everything Participates
Even complex apps (Photoshop, code editors) have useful minimum states. No exceptions to the mental model.

---

## The Model

### Minimum State
Pure icon—a visual identifier. Tap to begin expanding.

### Maximum State
Depends on the app:
- Video becomes immersive (fills your view, becomes environmental)
- Calendar just goes fullscreen (more detail, same paradigm)

### Surfaces Are Independent
Each surface is self-contained. No complex interconnections. Simple model.

### State Persistence
App decides. Some preserve state when shrunk, others reset. Flexibility for developers.

### Resize Behavior
User preference. Some people want snapping, others want fluid. Let users choose.

---

## Interaction

### Input: Eye + Hand Hybrid
- Look to select
- Gesture to act
- Works at any size

### Notifications
Temporary surfaces. A notification appears, you tap it, it spawns the actual surface or expands to full. Notifications aren't a separate system—they're just ephemeral surfaces.

### Multiple Spaces
User-defined. Create spaces for any purpose:
- Physical locations (home, office)
- Contexts (work, personal, focus)
- Projects (trip planning, home renovation)
- Anything

---

## For Developers

**One responsive component.** Like responsive web design—one codebase that adapts to available space.

Not discrete views for icon/widget/app. Progressive disclosure: what shows at each size is a function of the space available.

This requires:
1. **OS support** — the platform must enable continuous resizing
2. **Developer tools** — frameworks that make building scalable surfaces natural

Both are needed.

---

## Why Not Just Use Apps?

Three reasons that reinforce each other:

1. **Context switching cost** — Opening apps breaks flow. You lose your place. You have to remember where you were.

2. **Binary states are limiting** — Sometimes you want 30% of an app, not 0% or 100%. A glance at your calendar. A bit more than the weather icon shows. Not the full app.

3. **Spatial makes it obvious** — In AR, floating rectangles that open and close feel wrong. The physical world doesn't work that way. Surfaces that scale feel natural.

---

## The Feeling

**Fluid power.**

"I can shape my environment to my needs."

Not calm minimalism. Not playful discovery. The feeling of having control—of an interface that responds to your intent, that gives you exactly as much as you need, where you need it.

---

## Success

Boxento is a design provocation. Success means:

- **Influences a real OS** — Apple, Meta, or others adopt these ideas
- **Starts a conversation** — People discuss, debate, build on the concept
- **Developer adoption** — Devs start thinking in surfaces, not apps
- **Personal clarity** — Crystallizes thinking on what spatial computing should be

---

## Prior Art

This idea isn't new. Boxento builds on:

- **[Semantic Zoom](https://github.com/prathyvsh/semantic-zoom)** — Information reveals progressively as you zoom in
- **[Alexander Obenauer's explorations](https://alexanderobenauer.com/labnotes/038/)** — Semantic zoom applied to email, fitness tracking, personal data
- **Windows Phone Live Tiles** — Live info, resizable tiles (missing: continuity and spatial freedom)
- **iOS Widgets** — Glanceable info, multiple sizes (missing: continuity to apps)

---

## Open Questions

1. **Immersive transition** — How do you go from a surface to fully immersive content? Does the surface expand until it surrounds you? Is there a portal/doorway metaphor? Explicit mode switch? TBD.

2. **Complex app minimums** — What's a useful icon-sized state for Photoshop? For a code editor? Needs exploration.

3. **Performance** — Can a single responsive component render efficiently at 48px and fullscreen? Engineering challenges.

---

## The Name

**Boxento** = Box + ento (container)

Boxes that contain information. Surfaces that hold your digital life. Containers that scale.

---

*This is a living document. The vision evolves as we explore.*
