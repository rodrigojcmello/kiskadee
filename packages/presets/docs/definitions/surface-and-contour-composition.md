# Surface and Contour Composition

Status: recommended authoring direction for all presets, not a mandatory contract.

## Recommendation

Prefer opaque fills for ordinary surfaces and translucent paint for borders and
dividing lines. Opaque surfaces establish a predictable base color; translucent
contours incorporate the underlying surface color rather than imposing a fixed gray.
This applies as a starting point to new work and gradual review of existing presets.
It does not require immediate refactoring or make existing solid borders invalid.

Choose contour polarity for the actual surface: black alpha commonly suits light
surfaces, while white alpha commonly suits dark or vivid surfaces. Do not copy one
preset's alpha percentages into every preset or assume surface context alone proves
sufficient contrast. Preserve each design system's hierarchy and source evidence.

[Theme and Surface Context](../../../../docs/definitions/theme-and-surface-context.md) remain
independent: a vivid region does not automatically select Dark recipes. This guidance concerns
paint authorship within the chosen coordinates.

## Unfilled and filled variants

When the same intent and emphasis offer both an unfilled and an opaque treatment,
prefer Standard for the filled recipe and Alternative for the unfilled one. Fluent
Button Low and Card Lowest in Light illustrate this convention. Presets may choose
a different mapping. A filled default keeps the hierarchy visible when the host matches
another emphasis. Partial translucency and the Translucency effect are independent.

Use an explicit zero-alpha color to clear the fill. An omitted Alternative leaf
reuses the entire Standard state map. An authored leaf must carry any states it
needs to retain. See [Shared color variants](../../../core/docs/definitions/color-variants.md).

## Emphasis and the supporting surface

Use the [surface-relative emphasis guidance](component-intents.md#surface-relative-authoring-guidance)
as the starting point for all presets. Prefer a transparent/no-own-surface treatment for `lowest`
and an opaque base near or equal to the intended supporting surface for `low`. The latter can be
near-white on a light Card or the authored base color of a vivid Card; `low` is not a synonym for
white. A matching opaque fill remains an owned surface even when its visible color equals the
host.

This is a recommendation for authoring coherent hierarchies, not a ban on transparency at
`low`, `medium`, or `high`. Keep intentional alternatives and their evidence. A canonical host
color belongs in the preset recipe; Surface Context does not carry an arbitrary ancestor's
exact paint and must not trigger runtime color detection or automatic conversion.

## Exceptions and ownership

Source-defined opaque strokes, chromatic boundaries, interactive or accessibility
requirements, and translucent materials such as acrylic or glass can justify other
recipes. Retain and document those decisions in the preset's evidence; this guidance
does not override official fidelity or prohibit transparent surface fills.

Presets own paint recipes. Core contracts continue to accept supported color values;
Builders and platform components must not introduce automatic opacity conversion or
background-dependent color correction. Use existing shared contour references where
appropriate; Card and Separator retain their own geometry and intensity selection.
Apply alpha to the paint, not opacity to a container and all its descendants.
Permanent translucency belongs in that paint. For additional opt-in attenuation,
see the [translucency catalog](../../../../docs/definitions/global-effects.md#translucency).
Evaluate any future default activation individually for each effect.

## Compare recipes and rendered results separately

A sampled HEX is the final visible color, not proof of its source recipe. The same
visible gray may come from opaque paint or black alpha over a light surface. They
match on that surface but can diverge on another.

Compare surface fills by their intended role and color. Compare contours on the same
background, with equivalent line width, state and rendering conditions. Record source
paint, alpha, underlying surface and composited result separately. Inspect representative
white, gray, colored and dark surfaces where the recipe is intended to apply. Avoid
inferring a universal alpha from a single screenshot or confusing an outer surface
boundary with an internal divider. Small quantization differences follow
[color fidelity rounding](color-fidelity-rounding.md).

## Gradual adoption

Review existing presets when their colors or surface recipes are next revisited in
an authorized task. Identify the semantic role and source evidence, assess current
opaque/translucent behavior, and either adopt this recommendation or preserve an
explained exception. No repository-wide migration, mandatory validation rule or
runtime behavior change follows from this document.
