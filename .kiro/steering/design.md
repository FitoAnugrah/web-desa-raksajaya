# Design System - Web Desa Raksajaya

Karakter: hangat, segar, khas desa agraris Sunda. Profesional tapi ramah warga.

## Warna
- Hijau tua (primer): #14532D
- Hijau daun (aksen/tombol): #16A34A
- Krem hangat (background): #FAF7F0
- Kuning padi (highlight kecil): #E9B949
- Teks utama: #1F2A1F, teks sekunder: #4B5563
- DILARANG memakai cokelat tua/abu-krem sebagai background section.

## Tipografi
- Heading: Bricolage Grotesque, tebal 700-800, letter-spacing -0.02em, line-height 1.1
- Body: Figtree, weight 400-500, line-height 1.7
- Ukuran body minimal 16px, label minimal 13px, hero H1 clamp(2.75rem, 6vw, 5rem)
- Kontras teks harus jelas (jangan abu terlalu pucat)
- DILARANG: font serif (Playfair, Fraunces, Times, Georgia)
- Muat via Google Fonts dengan display=swap, hanya weight yang dipakai

## Layout
- Setiap section HARUS punya layout berbeda dari section di atasnya
- Section background bergantian: krem, putih, hijau tua (teks putih)
- Padding section 80-120px, sudut membulat 16-24px, bayangan halus
- Jangan biarkan area kosong besar; isi dengan ikon, angka, grafik, atau foto

## Interaksi
- Animasi fade-in saat scroll, hover lift pada kartu
- Navbar sticky, transparan di atas hero, solid saat di-scroll
- Mobile-first, harus rapi di layar 375px

## Aturan
- Jangan ubah isi teks/data, kecuali diminta. Fokus pada tampilan.

## Tipografi
- Heading: Bricolage Grotesque, weight 700-800, letter-spacing -0.02em,
  line-height 1.1
- Body: Figtree, weight 400-500, line-height 1.7
- Ukuran: body min 16-18px, label min 13px, hero H1 clamp(2.75rem, 6vw, 5rem)
- Angka statistik: Bricolage Grotesque 800, ukuran besar, warna pasir
- DILARANG: font serif (Playfair, Fraunces, Times, Georgia)
- Muat via Google Fonts dengan display=swap, hanya weight yang dipakai

---
name: superior-ui
description: Build, redesign, or visually refine product interfaces using project evidence, real content, functional states, and deliberate composition. Use for implementation work on websites, apps, dashboards, landing pages, or component systems. Do not use for read-only audits or logic-only changes.
---

# Superior UI

Produce an interface that belongs to this product. Derive choices from the user's request, existing design evidence, content, and task flow; do not impose a house style or mechanically ban familiar techniques.

## Establish the brief

Before editing, identify:

- the primary user and job this surface supports;
- the content and actions that deserve first attention;
- existing design owners: tokens, typography, components, layouts, brand assets, and documented decisions;
- implementation constraints, affected routes, and states;
- what must remain unchanged.

Inspect the rendered surface when practical. If direction is missing, make the smallest reversible assumption that fits the product and disclose any choice that materially shapes the result.

## Choose a visual thesis

State the direction in one useful sentence, such as “dense operational console with quiet chrome and high-signal status color.” The sentence must constrain actual decisions about hierarchy, density, type, color, shape, or motion. Avoid mood labels that could describe any product.

When the user asks to recreate, match, or closely follow a supplied design, that reference is the visual direction for the requested scope. Do not shortlist alternatives or redesign its visible composition unless the user asks. Read [references/design-recreation.md](references/design-recreation.md) for fidelity, adaptations, and visual verification.

When no governing visual direction exists, shortlist two or three materially different candidates that fit the product and explain each candidate's task fit, defining traits, and principal risk. Select one primary direction before implementation unless the user explicitly requests parallel concepts. A supporting influence may shape a limited detail, but do not blend several named styles into an incoherent trend collage. When a reference's role is ambiguous, preserve its observable characteristics and disclose material assumptions rather than silently redesigning it.

Read [references/visual-system.md](references/visual-system.md) when the task creates a new visual direction, changes several components, needs substantial visual polish, or recreates a design from an image or external reference. Also read [references/style-and-palette-direction.md](references/style-and-palette-direction.md) when selecting among named UI styles, establishing a new palette, or assigning colors to body, component, and typography roles. For focused edits, preserve the local system without loading either reference.

Read [references/reference-source-hygiene.md](references/reference-source-hygiene.md) whenever a screenshot, template, repository, demo, or third-party design materially informs the implementation. Use the reference for source-identity cleanup and for deciding when copied or adapted material requires attribution or license preservation.

Read [references/page-closure-and-footer.md](references/page-closure-and-footer.md) when building or substantially redesigning a landing page, homepage, multi-section marketing page, or footer. Treat the ending as a deliberate part of the page composition without assuming that every site needs a large multi-column footer.

Read [references/semantic-html-and-search-discovery.md](references/semantic-html-and-search-discovery.md) when building or substantially changing a public page whose content must be discoverable, linked, or indexed, including landing pages, homepages, articles, documentation, catalogs, and public detail routes. Keep private dashboards and authenticated tools outside search-oriented requirements unless the product contract says otherwise.

Read [references/expressive-composition-and-component-craft.md](references/expressive-composition-and-component-craft.md) when the direction calls for asymmetric composition, layered depth, editorial tension, or bespoke tactile component details. Use those patterns as candidates justified by content and task—not as mandatory decoration or randomized style selection.

Read [references/motion-and-rendering-performance.md](references/motion-and-rendering-performance.md) when motion is a substantial part of the experience, including animated navigation, overlays, scroll entry, coordinated state transitions, or expressive microinteractions. Keep motion purposeful, accessible, and proportionate to runtime cost.

## Build around the task

- Start with semantic structure and information order; decoration follows.
- Give each region a job. Remove sections that exist only to complete a familiar template when designing freely; for an explicit recreation, preserve the requested reference structure and handle unavailable content honestly.
- Reuse existing primitives when they express the needed hierarchy. Add a variant only when the existing contract cannot.
- Use spacing, type, contrast, alignment, and grouping to create hierarchy before adding containers or effects.
- Let repeated components reflect repeated content. Do not force unlike information into identical cards.
- Keep responsive and accessibility behavior intact. Load the dedicated skills when either concern is a substantial part of the request.

Load `superior-ux` when the primary work is a journey, information architecture, task flow, cross-screen continuity, feedback, or recovery contract. Keep ordinary page hierarchy and visual interaction design here.

## Protect product integrity

Read [references/product-integrity.md](references/product-integrity.md) when the surface includes dashboards, marketing claims, forms, navigation, asynchronous data, or multiple UI states.

At minimum:

- never fabricate metrics, customers, testimonials, activity, compliance, or destinations;
- make controls work, remove them, or label them honestly as unavailable;
- distinguish loading, first-use, filtered-empty, permission-denied, validation, error, and success states when relevant;
- write specific labels and actions using the product's vocabulary;
- preserve user data and existing behavior outside the requested change.

## Critique before delivery

Review the result from three distances:

1. **Page:** Is the primary task obvious, does the composition have intentional rhythm, and does the page end with deliberate visual and informational closure?
2. **Component:** Does each component earn its boundary, emphasis, and interaction?
3. **Detail:** Are labels, icons, states, focus, alignment, and content honest and coherent?

Challenge generic template habits when creating a new direction. In an explicit recreation, the supplied design is evidence for the requested visual choices; do not discard them merely because they resemble a template.

## Verify

Exercise changed interactions and relevant states. Check representative narrow and wide viewports, content extremes, keyboard flow, and the project's normal lint/type/build checks in proportion to the change. For recreation, compare rendered output against the reference at a comparable viewport when practical, iterate on material differences, and report unverified fidelity or necessary deviations. Report concrete results and any unverified risk.

Load `superior-performance` when loading, rendering, responsiveness, bundle cost, or client memory is a primary measured concern. Keep ordinary motion and rendering discipline in this skill when no dedicated performance investigation is needed.

---
name: superior-ux
description: Design or review product experiences through user goals, journeys, information architecture, task flows, interaction models, feedback, recovery, and cross-screen continuity. Use when the primary question is how users understand and complete a goal across steps or surfaces. Do not use for visual styling, implementation-only logic, or unsupported user-research claims.
---

# Superior UX

Make the user's path to a meaningful outcome clear, coherent, and recoverable. Base decisions on product evidence and observable behavior; never invent research, personas, or confidence that the project does not support.

## Establish the experience contract

Before proposing a flow, identify:

- the primary user, job, context, and entry point;
- the successful outcome and how the user recognizes it;
- required decisions, information, permissions, and constraints;
- existing routes, screens, terminology, analytics, research, support evidence, and product rules;
- interruptions, failures, alternate paths, and return visits that materially affect completion.

Separate observed evidence from assumptions. Ask for direction when competing assumptions would change who the product serves, what consent means, or what outcome counts as success. Otherwise, use the smallest reversible assumption and state it.

Read [references/journeys-task-flows-and-information-architecture.md](references/journeys-task-flows-and-information-architecture.md) when work spans multiple steps, screens, roles, entry points, or navigation levels.

## Shape the journey

- Start from the user's goal, not the current screen arrangement or the organization's internal structure.
- Make entry, orientation, next action, progress, completion, and re-entry understandable.
- Distinguish required steps from optional enrichment. Add a step only when it protects comprehension, consent, correctness, or recovery.
- Keep choices comparable and vocabulary stable across surfaces.
- Reveal complexity when it becomes relevant instead of hiding essential consequences or showing every option at once.
- Preserve user control: provide a safe way to go back, cancel, defer, correct, or resume when the product contract allows it.

## Define interaction and recovery

For each consequential action, define what the user can observe before, during, and after it. Cover pending, success, partial success, validation failure, dependency failure, cancellation, and retry only where they can occur.

Read [references/interaction-feedback-and-recovery.md](references/interaction-feedback-and-recovery.md) when the flow contains forms, asynchronous work, destructive actions, external handoffs, interruption, or multi-step state.

Do not optimize completion by concealing cost, consent, security consequences, destructive effects, or meaningful alternatives. Preserve entered data after expected failures when safe, and return the user to a useful state rather than a dead end.

## Evaluate with evidence

Walk through representative scenarios from entry to outcome, including at least one material failure or interruption. Check whether users can answer:

1. Where am I and what can I do here?
2. What will happen if I continue?
3. What is happening now?
4. Did the action succeed, and what should I do next?
5. How do I recover or leave safely?

Read [references/ux-evaluation-and-evidence.md](references/ux-evaluation-and-evidence.md) for heuristic reviews, evidence quality, scenario selection, and usability validation. Describe findings as risks or observed problems at the confidence level the evidence supports; do not present an expert walkthrough as user research.

## Coordinate ownership

Load only the skills whose contracts materially change:

- `superior-ui` for visual hierarchy, component composition, and interface implementation;
- `superior-logic` for domain behavior, state transitions, APIs, and persistence;
- `superior-responsive` for viewport-driven reflow and adaptive navigation;
- `superior-accessibility` for keyboard, focus, semantics, assistive technology, and inclusive interaction;
- `superior-copywriting` for labels, instructions, errors, and product voice;
- `superior-testing` for dedicated journey, contract, or regression test design;
- `superior-docs` when the resulting experience contract must remain durable.

Do not edit implementation when the user asks only for a journey, flow, or review. When implementation is requested, use this skill to govern the experience contract and the owning implementation skills to change code.

## Deliver

Report the current and proposed journey, changed decisions or information structure, interaction and recovery contract, supporting evidence, unresolved assumptions, and validation performed. Prefer a compact flow or state table when sequence or branching would be harder to understand in prose.
