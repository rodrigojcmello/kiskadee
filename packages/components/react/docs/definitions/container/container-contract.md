# Container Contract

`Container` is a public passive `div` for a continuous themed surface. It forwards its ref and
ordinary HTML `div` attributes, and accepts `children`, `className`, `intent`, `emphasis`, and
`surfaceContext`. Its default selection is `neutral.medium`. It has no Headless behavior, focus,
keyboard contract, padding, corner radius, border, or shadow.

The component loads its generated Container artifact and applies the class for its Rest surface.
It consumes the explicit `surfaceContext` or the inherited context, then publishes the resulting
context to descendants. A transparent surface can publish `inherit`. A missing preset recipe is
unsupported; Container does not substitute a literal color or another emphasis.

Append `-alt` to request Alternative, for example `intent="neutral-alt"` with
`emphasis="lowest"`. The published class and the context for children use the same
variant. When the alternative class is unavailable, both use Standard.

Container's Schema owns the canonical surface catalog. The Web Builder also keeps a resolved
copy in the Card artifact for existing Card/Showcase consumers; this does not alter Container's
authorship or require Card to load Container at runtime.

Container may fill a page, section, or a region inside a Card. A Container within a static Card
represents a second surface, not an implementation detail of Card. The Card remains a single
`div`, and `CardAction` remains a single native `button`. The shared context-resolution hook is
private to the React implementation; it is not a third public component.

`neutralComplementary` and `primaryComplementary` are optional intents for companion regions.
Their emphasis is the recommended base pairing, not a restriction on ancestry. Layout and inner
spacing belong to the consumer composition. Card has no internal padding, so an internal band
can occupy its full width. Use `Card.clipContent` when the band should be clipped to its corners,
and compose Layout inside the Container for token-based spacing.

See the [cross-package surface decision](../../../../../../docs/definitions/container-and-card-surfaces.md)
and [Card contract](../card/card-contract.md).

## Optional translucency

Use `translucencyEffect="low"`, `"medium"` or `"high"` for an opted-in root.
Use `backdropBlurEffect="low" | "medium" | "high"` to soften the scene behind the root.
Omitted or false blur leaves explicit translucency independent. With blur active,
omitting translucency uses the optional preset preference where available.
Pass `translucencyEffect={false}` to keep the original fill even with blur.
An opaque fill hides the blur. See [Backdrop blur](../../../../../../docs/definitions/global-effects.md#backdrop-blur).
The shared CSS bridge changes only background alpha and keeps the original output
context. See [Translucency](../../../../../../docs/definitions/global-effects.md#translucency).
