# Motion plan — Emil and ask-emil

Personality: confident, precise, light rhythm. Choreograph handles one first-visit group; animate handles feedback and one-shot section reveals. CSS plus IntersectionObserver, no motion dependency.

| Element | Role / purpose / frequency | Trigger | Exact recipe | Mobile / reduce |
|---|---|---|---|---|
| Main heading | Lead; first-visit hierarchy/delight; rare | Initial render | translateY12px+opacity0→1,600ms cubic-bezier(.23,1,.32,1),0ms |12px maximum; reduce opacity160ms/no delay |
| Intro | Support; explain offer; rare | Load | rise8px+opacity,500ms after60ms | reduce no transform/delay |
| Photo | Support; first-visit visual context; rare | Load | scale1.025→1, opacity;700ms after100ms | reduce fade160ms |
| Content groups | Support; discovery; occasional | Viewport once | rise12px+opacity500ms same curve | reduce opacity160ms; no nested reveals |
| CTA | Feedback; occasional | Pointer press | scale.97 press100ms/release160ms | keyboard immediate; reduced static transform |
| Link arrow/photo | Feedback/discovery; occasional | Fine pointer hover | arrow4px180ms, photo1.02/240ms | hover gated; reduced static |

Timeline: heading0–600, intro60–560, photo100–800 overlapping. CTA/static facts have no entrance delay. Native menu links and FAQ instant. No re-triggered keyframes. No-JS leaves content visible; focus reveals any offscreen group immediately.

Rejected: moving6B address (needed immediately), opening-hour motion (functional information), rating counter (readable fact), barber-pole loops (distraction), auto carousel (no content justification), parallax and scroll locking (no explanatory role). Do not create extra movement just to display a library.
