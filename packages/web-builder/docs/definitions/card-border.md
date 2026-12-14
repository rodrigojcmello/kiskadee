# Static Card Border Compilation

Card declares `options.border[segment][theme][surfaceContext][emphasis]`. Each
published intent at the same emphasis shares the boolean and keeps its own Standard
Rest color. Validation checks coverage, border paint, width and style.

Phase 5 moves only the opted-in Card e1 Rest border class out of `c` into the
palette-local `b[contextBucket][colorVariantBucket][intent][emphasisBucket]` leaf:

```ts
{ on: 'recipe-class', off: 'transparent-class', adaptive: false }
```

The `off` class is a shared, build-emitted transparent border declaration. It is
mechanical paint suppression, not a new preset color. Width and style remain in
their existing scale/decoration classes. Other palette states remain in `c`.
The component metadata artifact publishes the authored map. The internal `adaptive`
field on the compiled leaf holds the resolved boolean alongside each intent's classes.
It requires no runtime walk of the authored map. It applies to each emitted color variant.

Card and CardAction use the compiled boolean unless the instance supplies a boolean
override. A hidden Rest border allows authored CardAction interaction deltas.
Explicit false suppresses paint in every state. Shadow remains independent.

Schemas without the map retain their existing `c` artifact unchanged. Missing
capabilities never cause the renderer to fabricate a border. Component resource merging preserves
`b`; build-only aggregates are not a runtime fallback.
