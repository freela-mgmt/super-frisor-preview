# First-composition opportunity sweep — find-animation-opportunities

Inspected the rendered static composition and page.tsx, motion-controller.tsx, design-system and token sources. CSS-first, no motion library. Purpose/frequency gate applied to each seam.

| # | Location | Current composition | Purpose | Frequency | Accepted recipe |
|---|---|---|---|---|---|
|1|app/page.tsx hero|Bold heading leads; intro and wide photo support|Hierarchy / first-visit delight|Rare|Heading12px rise600ms; intro8px rise500ms/60ms delay; image scale1.025→1/700ms/100ms delay, cubic-bezier(.23,1,.32,1); overlapping, no CTA delay|
|2|motion-controller.tsx content headings|Section groups enter on scroll once|Discovery / preventing jarring change|Occasional|translateY12px+opacity500ms same curve; unobserve; reduced opacity160ms/no movement|
|3|design-system Action|Contact buttons need immediate confirmation|Feedback|Occasional|Pointer scale.97 press100ms/release160ms; keyboard immediate; reduce static|
|4|page.tsx Facebook link/photo|Pointer affirms a linked/inspectable surface|Feedback|Occasional|Arrow4px180ms/photo1.02 240ms, transitions, fine-pointer only, reduce static|

Rejected:6B/address animation (functional location must remain available); rating count-up (functional data); hour transitions (information density); barber-pole loops (repeated distraction); gesture/auto carousel (no content justification). Native FAQ and anchor navigation instant. No action blocked by a group entrance. Verdict: targeted first-view hierarchy and one-shot section discovery are sufficient; do not add a library or perpetual effects. Review using review-animations follows browser checks.
