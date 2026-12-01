# Motion review — review-animations

Inspected final page/controller/system/token sources and built static composition, using STANDARDS.md. Direct browser review at1440×900,390×844 and768×1024. No automated suite/lint/Storybook enabled.

| Before / candidate | After / observed | Why |
|---|---|---|
| One heavy first-view group | Heading600ms, intro500ms after60ms, photo700ms after100ms | One rare overlapping introduction; static CTA never waits |
| Blue focus outline on blue section |2px white outline confirmed by browser on the blue section | Keyboard focus remains visible without added motion |
| All content moving |6B, phone, rating and hours remain static | Functional information immediately readable |
| Reduced-motion transforms | Browser reports fade and transform none | Removes movement/delays while retaining a short opacity cue |
| Native FAQ toggle | Pointer and keyboard both open the native details | Immediate accessible state change, no unnecessary animated layout |

Accessibility follow-up: the published audit flagged a wordmark aria-label overriding its visible wording. Removed that unnecessary label; visible text now supplies the name. This changes no motion recipe.

Verdict: Approve. First-view marketing group is purpose-limited; contact press100/release160ms and arrow180ms/photo240ms remain within UI budgets. One-shot heading reveals500ms unobserve after entry; no repeated group keyframes, loops, scroll lock or parallax. Only transform/opacity animate, no scale(0), ease-in or transition-all. Fine-pointer hover gating and reduced motion included. No physical-device gesture review claimed; there are no gesture controls.

The static artifact builds web/docs sequentially with one worker. Both images load; no horizontal overflow at390/768/1440. Native FAQs open by pointer and keyboard. Focus on blue verified white2px; reduced motion verified opacity-only. Publishing and Lighthouse are separate checks, recorded in private research.
