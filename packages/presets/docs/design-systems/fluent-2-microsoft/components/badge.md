# Fluent 2 Microsoft Badge Evidence

This file records source evidence and Kiskadee adaptations for the Badge authored in
`packages/presets/src/presets/fluent-2-microsoft/components/badge.schema.ts`.

## Sources

- [Fluent 2 Badge usage](https://fluent2.microsoft.design/components/web/react/core/badge/usage)
- [Fluent React Badge public contract](https://github.com/microsoft/fluentui/blob/master/packages/react-components/react-badge/library/src/components/Badge/Badge.types.ts)
- [Fluent React Badge styles](https://github.com/microsoft/fluentui/blob/master/packages/react-components/react-badge/library/src/components/Badge/useBadgeStyles.styles.ts)
- [Fluent Figma Badge frame](https://www.figma.com/design/qdtPPQysSX0kHGGcDpEXzw/Microsoft-Fluent-2-Web--Community-?node-id=9329-22680)
  - node: `9329:22680`
- [Fluent Figma Badge set](https://www.figma.com/design/qdtPPQysSX0kHGGcDpEXzw/Microsoft-Fluent-2-Web--Community-?node-id=9202-10100)
  - node: `9202:10100`
- [Fluent Figma presence-mark inspiration](https://www.figma.com/design/qdtPPQysSX0kHGGcDpEXzw/Microsoft-Fluent-2-Web--Community-?node-id=9329-24127)
  - node: `9329:24127`
- [Preset tonal evidence](../colors/fluent-tonal-scale-evidence.md)

## Source Coverage

| Source area | Node or reference | Inspected | Status |
| --- | --- | --- | --- |
| Badge appearances and sizes | `9329:22680`, `9202:10100` | Filled, Tint, Outline, Ghost and six React sizes | Official adapted |
| Icon-only presence artwork | `9329:24127` | Eight 28 px source vectors | Kiskadee extension |
| Presence status semantics | Presence Badge documentation | Availability status vocabulary | Deferred |

## Semantic boundary

Fluent documents Badge as compact, passive status or description attached to another object.
Kiskadee narrows that boundary further: Badge is a dot, short text or number, or an icon-only mark.
Icon-plus-label compositions belong to Chip. Badge has no activation, selection, removal, focus,
live-region behavior, or inherited host-interaction state. Dynamic content remains in Rest.

Fluent exposes `filled`, `tint`, `outline`, and `ghost` appearances. Kiskadee preserves Filled and
Tint directly, replaces Outline with a quieter metadata treatment, and does not author Ghost in
this preset:

| Fluent appearance | Kiskadee emphasis | Status |
| --- | --- | --- |
| Filled | `high` | Official adapted |
| Tint | `medium` | Official adapted and Kiskadee text default |
| Outline | — | Deferred; no outline Badge is emitted |
| — | `low` | Kiskadee extension using a quiet black overlay and intent foreground |
| Ghost | `lowest` | Deferred; the Core vocabulary remains valid but Fluent authors no value |

The upstream React contract exposes Brand, Danger, Important, Informative, Severe, Subtle, Success,
and Warning. The inspected Figma Badge set provides four sizes and does not expose Severe, while the
React contract provides six sizes and does. Kiskadee does not mirror the entire upstream semantic
catalog. It exposes six passive metadata intents:

| Kiskadee intent | Tonal family | Source/adaptation |
| --- | --- | --- |
| `neutral` | Neutral/Black | Kiskadee convention for non-urgent counts and metadata |
| `primary` | Blue | Fluent Brand, official adapted |
| `novelty` | Berry/Purple | Kiskadee convention for new or novel functionality |
| `positive` | Green | Fluent Success, official adapted |
| `warning` | Orange | Fluent orange visual, renamed as a Kiskadee warning convention |
| `attention` | Cranberry/Red | Fluent Danger visual, renamed to remove destructive-action semantics |

`informative`, `severe`, `destructive`, and `important` are intentionally not Badge intents.
Orange remains available through `warning`; Kiskadee does not add a second Severe-orange role.
`neutral`, `novelty`, `warning`, and `attention` use Kiskadee semantic names and must not be
presented as literal Fluent intent aliases.

## Size and shape

Historical mapping before the 2026-09-10 composition calibration (current Text and Dot values are specified below):

| Fluent size | Kiskadee scale | Text minimum | Dot/Mark viewport | Contained glyph | Text profile | Text metrics |
| --- | --- | --- | --- | --- | --- | --- |
| Tiny | `s:sm:3` | 8 px | 6 px | 6 px | `caption-tiny-strong` | Semibold 6/6 px |
| Extra-small | `s:sm:2` | 12 px | 10 px | 6 px | `caption-extra-small-strong` | Semibold 8/8 px |
| Small | `s:sm:1` | 16 px | 16 px | 10 px | `caption-small-strong` | Semibold 10/14 px |
| Medium | `s:md:1` | 20 px | 20 px | 12 px | `caption-medium-strong` | Semibold 12/16 px |
| Large | `s:lg:1` | 24 px | 24 px | 16 px | `caption-medium-strong` | Semibold 12/16 px |
| Extra-large | `s:lg:2` | 32 px | 32 px | 20 px | `caption-medium-strong` | Semibold 12/16 px |

Text Badge authors only its nominal height. Web structure consumes that token as both the minimum
block size and minimum inline size, so a short count forms a circle while `12`, `99+`, and short
text can grow into a pill. The textual surface does not author `boxWidth`; typography, vertical
padding, and content must fit inside the nominal height. The Fluent Badge surface authors no border;
the optional separation ring is an independent external layer. Root-font changes and browser zoom
may still enlarge content without clipping. Dot and Mark continue authoring equal width and height
because they own fixed icon-only viewports.

Text Badge supports `square`, `rounded`, and `pill`; `pill` is the default. Dot and Mark are always
`pill`. The framework does not introduce a separate `circular` radius term. Shape remains a
secondary compatibility capability; `pill` is the recommended and primary Badge presentation.

The original sm, md and lg contained Mark glyphs reference existing
10/12/16 px global icon profiles; full-bleed Mark uses 16/20/24 px viewports.
These icon references do not introduce additional Badge sizes.

The Showcase displays all published sizes in named cards. Metadata composition examples follow
density by default and offer explicit Button/Badge sizes for calibration.

### Current Text and Dot composition calibration (2026-09-10)

User-approved Kiskadee adaptation, using existing recipes rather than new size identifiers or
new upstream evidence. Number and Text share these recipes; Mark geometry remains unchanged.

| Scale | Text minimum | Text profile | Vertical / horizontal padding | Dot diameter |
| --- | --- | --- | --- | --- |
| sm | 14 px | caption-extra-small-strong | 0 / 3 px | 10 px |
| md | 16 px | caption-small-strong | 0 / 4 px | 10 px |
| lg | 16 px | caption-small-strong | 0 / 4 px | 10 px |

Badge density maps compact to md and spacious to lg. Both now use the approved 16 px
Text/Number recipe and 10 px Dot. Explicit sm, md, and lg intentionally share the same Dot
dimensions; lg shares the complete md Text/Number recipe, including typography and padding.
The sm Text/Number minimum is increased to 14 px while retaining its existing typography and padding.
The optional separation ring retains its existing size-specific widths. Repeated values keep
semantic size selection without host-specific mappings; the Builder reuses identical style keys.
The original reduction kept sm, md and lg. The field-marker extension below adds
an explicit sm2 recipe. The density defaults and the three existing sizes stay unchanged.

### Form field dots

**Kiskadee extension.** Kiskadee Sandbox, Fluent 2, FL28 nodes `707728458:6465`
and `707728458:6486` show 6 px muted and changed dots. FL21 nodes
`707728458:5489` and `707728458:5493` use the same diameter in the option list.
These measurements come from the sandbox, independently of the Fluent kit.

- The existing `s:sm:2` size now gives e5 a 6 px diameter and 3 px pill radius.
  Since Badge publishes one size catalog, text and full-bleed artwork reuse Small
  metrics, the e4 contained icon uses the 6 px `s:sm:5` viewport and e6 keeps
  a 1 px ring. The field and list dots omit the ring and shadow.
- FL28 muted uses `#252525` at 32% opacity. Light onSubtle e5 Alternative supplies
  `badge.neutral`, `reference` Vivid +0 at 32% (`n.black.v1` L85, `#25252552`).
  Only requiredness requests this treatment. Ordinary neutral dots and contained
  marks continue to use Standard. The pale mark is decorative and has limited
  contrast on white. Always communicate requiredness through the field and its label.
- FL28 changed and FL21 Last saved match Microsoft Primary `#0064b4`.
  They use the existing Primary High recipe, including the Teams brand override.
  Warning and Error reuse Warning and Attention. The FL21 Default sample
  `#8046b4` maps to the existing Novelty Berry/Purple family, whose Light Vivid
  reference is `p.purple.v1` L35. This deliberate substitution keeps the same
  identity on the text Badge and dot. The two reference labels use Medium text
  Badges at md with the 4 px Rounded corners from FL21. Their height stays at
  the published 16 px instead of the study's 20 px. Vivid contexts keep the
  existing inverse Badge palette.

#### Light warning marker contrast

For both segments, the Light `onSubtle` field dot uses `e5` Alternative High
with `badge.warning.v2`, Orange `yr.orange.v1` Vivid +2 (L28, `#e55900`).
This is the first darker stop that reaches 3:1 against all three
[Standard Outline Select fills](select.md#light-standard-interaction-feedback).
The ratios are 3.52:1 at Rest, 3.37:1 on Hover and 3.26:1 while open.
TextField shares this field ink. Standard Warning dots and text badges retain
the original Vivid reference (L24, `#f7630c`).

#### Dark field and list marker contrast

**Kiskadee extension.** The [field studies](../../../../../../docs/definitions/form-field-indicators.md#fluent-2-design-decisions)
establish the meaning of each signal. The Dark and Darker `onSubtle` field and
option dots need greater contrast against the control's own Hover fill. Their
`e5` Alternative High Rest colors reuse the [existing Low foreground](#color-and-token-provenance)
for each intent. All four mappings below use `reference` Vivid +8 on the Dark
track (D40 to D80) of the [promoted assets](../colors/fluent-tonal-scale-evidence.md).
Standard Badge.Dot, contained marks and text badges keep their original colors.

| Signal | Badge intent | Tonal asset | Standard High | Field or option dot |
| --- | --- | --- | --- | --- |
| Changed and Last saved, Microsoft | `primary` | `b.blue.v1` | `#0064b4` | `#79b9ff` |
| Changed and Last saved, Teams | `primary` | `pb.indigo.v2` | `#5357b9` | `#a4aeff` |
| Error | `attention` | `r.red.v1` | `#b6302f` | `#ff958b` |
| System default | `novelty` | `p.purple.v1` | `#9a348e` | `#eb94dd` |

Across both segments, the minimum contrast for Changed and Error is 7.70:1
on Dark Outline Select at Rest (`#202020`), 9.12:1 on Darker (`#0e0e0e`) and
5.80:1 on Hover (`#353535` in both themes). For the two option references,
the minimum across the panel, hovered, pressed and selected rows is 5.15:1
on Dark Hover (`#3c3c3c`). Only the host surface changes between these states.

## Badge anatomy adaptations

- Text/number Badge owns its surface and content.
- Dot is always a filled intent surface and has no content.
- Contained Mark uses the Dot surface plus one consumer-provided icon.
- Full-bleed Mark has no authored semantic surface, border, or padding. Its single
  consumer-provided artwork fills the viewport and may be bi-color. With separation disabled, its
  transparent regions continue to expose the host.
- Mark never accepts text or numbers. Badge never combines icon and label.
- An optional separation treatment belongs to Badge and visually separates an overlaid Badge from
  its host. Text Badge, Dot, and contained Mark receive only the external ring. Full-bleed Mark also
  receives an opaque backing behind the artwork, allowing transparent negative-space glyphs from
  the inspected vectors to resolve against a controlled surface instead of exposing an arbitrary
  host image. The backing and ring colors, 1 px/2 px width, and radius are Schema-owned.
  Structural CSS keeps the separation layer equal to the Badge viewport and paints the ring as an
  external zero-blur spread, so the ring neither participates in layout nor reduces the visible
  intent surface. Text Badge rings follow `square`, `rounded`, or `pill`, while Dot and Mark rings
  remain `pill`.

The Mark model is inspired by the inspected Fluent presence examples, but it is not a claim of
support for Fluent's complete PresenceBadge status catalog. The eight inspected vectors are copied
only into Showcase fixtures and passed as consumer-provided full-bleed artwork. They are not
published by `@kiskadee/icons`, do not create canonical icon names, and do not introduce
`in-office`, `out-of-office`, or presence-status semantics into Kiskadee. Mark and the configurable
separation ring are Kiskadee extensions.

## Color And Token Provenance

All colors use approved tonal families; no source literal is copied into the schema. Rest is the
only state. Filled and family-colored full-bleed artwork resolve the active intent's functional
`vivid` reference instead of sharing one fixed L/D position. The exception is Fluent Warning in
Dark/Darker, whose inspected Orange Tint 20 maps to D75 `#e68962`; Light resolves Orange Primary
through the ordinary vivid reference at L24 `#f7630c`. Both warning surfaces use a dark neutral
foreground. This is authored per theme in the preset and is never inferred at runtime.

Tint resolves each intent from its own `subtle` reference with a shared theme-relative offset:
`subtle +4` in Light and `subtle +14` in Dark/Darker. Low instead uses the absolute-black cap from
`primitive.black.v1` at 8% alpha for every theme and intent. The authored value is `#00000014`;
over the canonical Neutral Low surface it composites to `#ebebeb` in Light and approximately
`#23272f` in Dark/Darker, while Medium remains unchanged. Low keeps the intent-specific foreground
and authors no surface border. Its foreground starts at the same functional `vivid` reference used
by High, then moves only as far toward the contrast-safe side of the intent family as needed to
reach at least 4.5:1 against the composited canonical Low surface. Light resolves
Neutral/Primary/Attention at `vivid`, Novelty at `vivid +2`, Positive at `vivid +1`, and Warning at
`vivid +6`. Dark/Darker resolves Neutral at `vivid`, Primary/Novelty/Positive/Attention at
`vivid +8`, and the source-backed Warning exception at D80. This creates a quiet filled Badge with
a clearly identifiable intent rather than an Outline Badge. `lowest` is absent from all Fluent
Badge element palettes, including the separation element; no transparent fallback is emitted. The
absolute-white separation ring and full-bleed backing use `primitive.black.v1` L0 in Light and D100
in Dark.

The canonical `onVivid` canvas is Card Primary Highest: Light `#0064b4` and Dark/Darker `#005ba4`.
Repeating `onSubtle` colors on that canvas causes the Primary High surface to collapse into its
background, so Badge authors an independent inverse hierarchy from the approved Light tonal track
in every theme:

| Emphasis | Surface recipe | Minimum contrast against the canonical canvas |
| --- | --- | --- |
| textual `high` (`e1`) | each intent `subtle +7` | 3.52:1 Light; 4.04:1 Dark/Darker |
| indicator `high` (`e5`) | each intent `subtle +8` | 3.16:1 Light; 3.63:1 Dark/Darker |
| `medium` | each intent `subtle +1` | 4.88:1 Light; 5.60:1 Dark/Darker |
| `low` | physical dark cap at 12% alpha | 1.20:1 Light; 1.19:1 Dark/Darker, intentionally discreet |

High and Medium text and contained-Mark foregrounds use each intent's Light L65 tone. The darker
indicator High keeps at least 5.26:1 between its contained glyph and surface. Low uses the
same intent's Light-track `subtle +2` as a light foreground over the translucent-black surface. On
the canonical canvas, Low composites to `#00589e` in Light and `#005090` in Dark/Darker. The minimum
foreground-to-surface contrast is 5.70:1 for High, 7.47:1 for Medium, and 5.64:1 Light / 6.39:1
Dark/Darker for Low. Dot therefore retains its semantic family without requiring a ring, while text
and contained Marks remain legible. Full-bleed Mark artwork remains consumer-owned and keeps its
existing active-theme `vivid` color channel; the optional separation backing remains the explicit
treatment for transparent negative space.

| Intent | Low foreground Light | Low foreground Dark/Darker | `onVivid` textual High | `onVivid` indicator High | `onVivid` Medium | `onVivid` High/Medium foreground | `onVivid` Low foreground |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Neutral | `#21242d` | `#d2d6e3` | `#c6cbd7` | `#bec2ce` | `#e4e9f5` | `#434650` | `#e0e5f1` |
| Primary | `#0064b4` | `#79b9ff` | `#a4cfff` | `#94c7ff` | `#daebff` | `#0d477e` | `#d3e7ff` |
| Novelty | `#a82d9a` | `#eb94dd` | `#faaded` | `#fe99ee` | `#f9e0f4` | `#6b2762` | `#f8daf2` |
| Positive | `#09760a` | `#7ec879` | `#a1dd9c` | `#91d78c` | `#dbf0d9` | `#155513` | `#d4edd2` |
| Warning | `#ae450c` | `#f49d79` | `#ffb89b` | `#ffaa89` | `#ffe2d7` | `#6f3217` | `#ffdccf` |
| Attention | `#c50f1f` | `#ff958b` | `#ffb5ad` | `#ffa89f` | `#ffe1de` | `#811819` | `#ffdbd7` |

| Source concept | Source value | Lookup | Kiskadee mapping | Rationale |
| --- | --- | --- | --- | --- |
| Tint surface | Fluent Tint adapted to the Kiskadee tonal families | `reference`: each intent `subtle +4` Light / `subtle +14` Dark | `e1.boxColor` and `e5.boxColor`, `medium` | The recipe must follow each participating family instead of copying one raw tonal position. |
| Quiet Low surface | Kiskadee metadata adaptation | `cap: dark`, 8% alpha | `e1.boxColor` and `e5.boxColor`, every `onSubtle` intent `low` | All intents and themes share one neutral translucent surface while their foreground retains semantic identity; no border is authored. |
| Contrast-safe Low foreground | Kiskadee metadata adaptation | `reference`: each intent `vivid` plus the smallest documented contrast-safe offset; Dark Warning uses `exact` D80 under `component.badge` | `e2.textColor` and `e4.textColor`, `low` on `onSubtle` | Preserves the semantic family while maintaining at least 4.5:1 against the composited canonical Low surface. |
| Inverse vivid-context hierarchy | Kiskadee vivid-surface adaptation | `reference`: intent `subtle +7/+8/+1`; `cap: dark`, 12% alpha for Low | `e1.boxColor` and `e5.boxColor`, every `onVivid` theme | Keeps Dot and contained Mark one position more prominent than text without separating their shared `e5`; Medium remains lighter, while Low gains slightly more separation from the vivid host. |
| Vivid-context foreground | Kiskadee vivid-surface adaptation | `exact`: Light L65 under `component.badge` for High/Medium; `reference: subtle +2` for Low | `e2.textColor` and `e4.textColor`, every `onVivid` theme | Preserves intent hue and compact-text contrast across opaque light surfaces and the translucent dark Low surface. |
| Full-bleed negative-space separation | Transparent source artwork inspected over a light Figma stage | `cap: light` | `e6.boxColor`, active only for full-bleed with `separation="ring"` | Absolute structural separation must not follow the artwork intent family or expose arbitrary host imagery. |
| External separation ring | Kiskadee extension | `cap: light` | `e6.borderColor` | Uses the same approved absolute-white family as the backing while retaining independent Schema ownership. |

Badge consumes the nearest Surface Context but remains in Rest even when its host is Hover,
Pressed, Selected, or Disabled. `Button.Badge` keeps inline content on Button's produced surface and
republishes Button's consumed surrounding surface for external placements; an explicit Badge
override retains precedence.

## Optional static shadow

The Fluent preset exposes one opt-in outer-shadow recipe only for `Badge.Dot` without a separation
ring. It reuses the preset's smallest global shadow profile (`s:sm:1`, Fluent Shadow 02), is
disabled by default, and remains constant in Rest. Text Badge and contained/full-bleed Mark do not
consume the recipe. It does not add Hover, Pressed, Focus, Selected, or Disabled states to Badge.

This recipe is a Kiskadee extension, not a claim that Fluent Badge normatively requires a shadow.
The motivation includes an observed recent iPad/iOS Badge treatment, but that observation is visual
inspiration rather than Apple source evidence. Presets remain free to omit the recipe.

## Kiskadee extensions

- `onVivid` palette authorship.
- `neutral` for non-urgent passive metadata.
- `novelty` as a Berry/Purple passive-metadata convention.
- `Badge.Mark`, including contained and full-bleed presentation.
- The optional Schema-authored separation ring and full-bleed backing.
- The optional, default-off smallest static shadow recipe for an unringed Dot.
- The disabled-host rule: Badge remains visible and in Rest when its host is disabled. This
  preserves information but may leave a vivid Badge over muted host chrome; the known gap remains
  documented in the normative Badge definition.

## Exact pill geometry (2026-09-10)

Kiskadee adaptation: pill radius is authored per size as half the nominal surface height,
without oversized CSS sentinel values. Square and rounded retain their existing recipes.
Button external Badge anchors consume the Button radius in structural CSS; Badge radius
remains independent. Separation outlines follow the actual Badge surface.
