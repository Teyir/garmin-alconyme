---
name: Garmin AlcoNyme
description: A parody endurance-athletes' association presented as a night-flight instrument panel.
colors:
  radium: "#7cff9e"
  radium-band: "#5fd67a"
  radium-rim: "#3f9a5c"
  amber: "#ffb000"
  red: "#ff4b3e"
  red-text: "#ff8377"
  panel: "#06080a"
  plate: "#0f1318"
  plate-hi: "#141a21"
  face: "#090b0e"
  well: "#07090b"
  control: "#0a0d10"
  field: "#050608"
  edge: "#262c34"
  edge-hi: "#3a424d"
  scale-white: "#f2efe8"
  bone: "#e6dfd2"
  text: "#c6c1b6"
  dim: "#9d998f"
typography:
  display:
    fontFamily: "League Gothic, Arial Narrow, sans-serif"
    fontSize: "clamp(2.9rem, 15cqi, 6rem)"
    fontWeight: 400
    lineHeight: 0.9
    letterSpacing: "0.012em"
  headline:
    fontFamily: "League Gothic, Arial Narrow, sans-serif"
    fontSize: "clamp(2.3rem, 4.4vw, 3.6rem)"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "0.012em"
  title:
    fontFamily: "League Gothic, Arial Narrow, sans-serif"
    fontSize: "clamp(1.9rem, 3vw, 2.5rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.012em"
  body:
    fontFamily: "B612, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.62
  label:
    fontFamily: "Routed Gothic, B612, sans-serif"
    fontSize: "0.7rem"
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: "0.1em"
  label-heading:
    fontFamily: "Routed Gothic, B612, sans-serif"
    fontSize: "0.86rem"
    fontWeight: 400
    letterSpacing: "0.1em"
  control:
    fontFamily: "Routed Gothic, B612, sans-serif"
    fontSize: "0.82rem"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "0.06em"
  status:
    fontFamily: "Routed Gothic, B612, sans-serif"
    fontSize: "clamp(1.2rem, 5.4vw, 1.5rem)"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "0.05em"
rounded:
  placard: "2px"
  inset: "3px"
  control: "4px"
  plate: "6px"
  tile: "9px"
  round: "50%"
spacing:
  hairline: "2px"
  rivet-inset: "5px"
  screw-inset: "8px"
  tight: "8px"
  plate-gap: "10px"
  gauge-gap: "12px"
  console: "14px"
  section: "clamp(48px, 7vw, 104px)"
components:
  button-primary:
    backgroundColor: "{colors.control}"
    textColor: "{colors.radium}"
    typography: "{typography.control}"
    rounded: "{rounded.control}"
    padding: "11px 18px 10px"
    height: "46px"
  button-primary-hover:
    backgroundColor: "#0d1b13"
    textColor: "{colors.radium}"
  button-secondary:
    backgroundColor: "{colors.control}"
    textColor: "{colors.bone}"
    typography: "{typography.control}"
    rounded: "{rounded.control}"
    padding: "11px 18px 10px"
    height: "46px"
  button-secondary-hover:
    backgroundColor: "#12171d"
    textColor: "{colors.bone}"
  button-disabled:
    backgroundColor: "{colors.control}"
    textColor: "{colors.dim}"
  placard:
    backgroundColor: "{colors.well}"
    textColor: "{colors.dim}"
    typography: "{typography.label}"
    rounded: "{rounded.placard}"
    padding: "5px 10px 4px"
  lamp:
    backgroundColor: "#12161b"
    textColor: "{colors.dim}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "6px 8px"
    height: "50px"
  lamp-ok-lit:
    backgroundColor: "{colors.radium}"
    textColor: "#0a0703"
  lamp-caution-lit:
    backgroundColor: "{colors.amber}"
    textColor: "#0a0703"
  lamp-warn-lit:
    backgroundColor: "{colors.red}"
    textColor: "#0a0703"
  input:
    backgroundColor: "{colors.field}"
    textColor: "{colors.bone}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "10px 12px"
    height: "48px"
  plate:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.text}"
    rounded: "{rounded.plate}"
  gauge-tile:
    backgroundColor: "{colors.plate}"
    rounded: "{rounded.tile}"
    padding: "10px 10px 9px"
  dataplate:
    backgroundColor: "{colors.well}"
    textColor: "{colors.bone}"
    rounded: "{rounded.inset}"
    padding: "9px 12px 8px"
  console:
    backgroundColor: "{colors.control}"
    rounded: "{rounded.plate}"
    padding: "12px"
---

# Design System: Garmin AlcoNyme

## Overview

**Creative North Star: "The Night-Flight Panel"**

Every surface is a piece of cockpit hardware seen with the cabin lights down. The page is a stack of matte blue-black plates held on by corner screws, separated by a 10 px strip of the darker panel behind them. Information is reported, never sold: dials with white tick scales and radium needles, annunciator lamps that light amber or red, engraved placards that name each instrument in small capitals. The register is the one PRODUCT.md demands, institutional and deadpan, and the visual system carries that seriousness by treating a bar session as telemetry.

Density is high in the first viewport and calm below. The deck (brief plate, instrument panel) is a working surface: six gauges, four lamps, a dimmer knob and a console all live at once. The sheets that follow are document plates: one heading in condensed display capitals, prose in B612, data in ruled lists and dataplates. Colour is almost entirely absent; light is the accent. Radium green, amber and red appear as emitted light (needles, lit lamps, status text), never as paint on large surfaces.

The system rejects the club-site arrangement of hero photo plus benefit cards. Photographs exist, but they sit inside inset viewing wells with an engraved caption, as exhibits on a plate, not as atmosphere.

**Key Characteristics:**
- Matte blue-black plates with grain, a top-left lit gradient, a 1 px seam edge and four slotted screws.
- Light as the only accent: radium for nominal, amber for caution, red for warning.
- Three faces with fixed jobs: League Gothic for headings, Routed Gothic for engraving, B612 for reading and every numeral.
- Instruments are live SVG driven by a damped spring; motion is physical, never decorative.
- French typography throughout: typographic apostrophes, non-breaking spaces before colons and inside guillemets.

## Colors

A near-black, slightly blue panel palette with one emitted green and two annunciator colours, used as light rather than fill.

### Primary
- **Radium Green** (#7cff9e): the nominal-state light. Needle glow, attitude bank pointer and compass lubber line, the lit "ok" lamp, the status readout when nominal, the primary button's text and lamp, checklist responses, article numbers, step counters, focus outlines, the text caret and text selection.
- **Radium Band** (#5fd67a): the green arc on dial scales marking the nominal range; also zone 3 in the effort-zone chips. Slightly duller than Radium so the needle stays the brightest green on the face.
- **Radium Rim** (#3f9a5c): the border of the primary button at rest and of the form's result notice; the unlit outline of something that can go green.

### Secondary
- **Caution Amber** (#ffb000): caution lamps, the caution arc on dials, the trend triangle that appears when a reading moves, the attitude indicator's reference aircraft, the status readout at caution.

### Tertiary
- **Warning Red** (#ff4b3e): the warning lamp, the warning arc on dials, the invalid-field border.
- **Warning Red Text** (#ff8377): red lightened for type. Used wherever red must be read as text (the status readout at warning, form error messages), because pure Warning Red is too dark for small text on the panel.

### Neutral
- **Night Panel** (#06080a): the page itself, visible only as the 10 px gaps between plates and as the scrollbar track.
- **Matte Plate** (#0f1318) with **Plate Highlight** (#141a21): the plate gradient (170deg, highlight to plate at 38%, then #0c1014). Every top-level section is a plate.
- **Dial Face** (#090b0e): the face of every gauge and the compass shroud.
- **Inset Well** (#07090b): recessed surfaces cut into a plate: placards, dataplates, photo viewing wells.
- **Control Black** (#0a0d10): raised controls and their trays: buttons, the console below 980 px, the admission form, the notice.
- **Field Black** (#050608): the deepest fill, reserved for text inputs and the checkbox, so a field reads as a hole.
- **Seam Edge** (#262c34): the 1 px border of plates, tiles, placards, lamps and every ruled divider.
- **Raised Edge** (#3a424d): borders on things a hand touches: buttons, inputs, the console.
- **Scale White** (#f2efe8): major ticks, dial numerals, horizon line and pitch ladder. Brighter than any text so the scales read first.
- **Engraving Bone** (#e6dfd2): headings, links, button text, dataplate values, readouts.
- **Panel Text** (#c6c1b6): body copy.
- **Unlit Legend** (#9d998f): placards, labels, unlit lamps, hints, the synthetic-data note. About 6.8:1 on the plate.

### Named Rules
**The Emitted Light Rule.** Radium, amber and red are light sources. They colour needles, lamps, readouts, small type and 1 px rims; they never fill a plate, a section or a large background. The only full-colour fills are a lit lamp and the form's result tint (#0c1810).

**The Annunciator Order Rule.** Green, amber, red mean nominal, caution, warning, in that order, everywhere: dial bands, lamps, status text. Never use amber or red decoratively.

## Typography

**Display Font:** League Gothic (with Arial Narrow, sans-serif)
**Body Font:** B612 (with system-ui, sans-serif)
**Label/Mono Font:** Routed Gothic (with B612, sans-serif)

**Character:** A tall condensed poster gothic for the institution's voice, a pantograph-engraving gothic for every placard and control, and B612, the Airbus cockpit face, for reading and for numbers. The pairing makes the page read as an instrument panel with a statute pinned to it.

### Hierarchy
- **Display** (400, clamp(2.9rem, 15cqi, 6rem), 0.9): the single h1 in the brief plate. Uppercase, Engraving Bone, balanced wrap. Sized on the brief plate's container width, not the viewport.
- **Headline** (400, clamp(2.3rem, 4.4vw, 3.6rem), 0.95): one h2 per sheet, uppercase, 0.42em bottom margin.
- **Title** (400, clamp(1.9rem, 3vw, 2.5rem), 1): League Gothic h3 inside the three-sector strip; the footer wordmark (2.1rem) is the same voice.
- **Body** (400, 1.0625rem, 1.62): B612 prose, Panel Text, capped at 64ch (article definitions at 60ch, footer lines at 78ch). Lede 1.06rem; journal and smaller notes 0.8 to 0.92rem.
- **Label** (400, 0.7rem, 0.1em, uppercase): Routed Gothic placards, dataplate keys, status label, lamp legends (0.06em). Engraved h3 sub-heads use 0.86rem at 0.1em; controls (buttons) 0.82rem at 0.06em; nav links 0.78rem at 0.1em; dataplate values 0.8rem at 0.04em.
- **Status** (400, clamp(1.2rem, 5.4vw, 1.5rem), 1.1, 0.05em, uppercase): the training-status readout in the console, coloured by level.
- **Instrument type** (SVG): dial numerals 13.5px, unit legend 12.5px, digital readout 15px with tabular figures, all in the engraving stack.

### Named Rules
**The Numerals Fall Through Rule.** Routed Gothic is declared with `unicode-range: U+0-2F, U+3A-10FFFF`, which excludes the ASCII digits 0 to 9. Every numeral set in the engraving stack therefore renders in B612, whose 1 has a flag and whose 0 is distinct from O. Keep the range; never let the engraving face draw a figure.

**The Tight Engraving Rule.** Engraved capitals are tracked between 0.03em and 0.1em; the narrow I detaches from its neighbours beyond that. Long or narrow placards (gauge placards) drop to 0.04em. The only wider value in the build is the header wordmark (0.14em, 0.09em below 760 px).

**The Three Jobs Rule.** League Gothic only for headings and the wordmark; Routed Gothic only for engraved labels, controls and readouts; B612 for everything read as sentences. No face crosses into another's job.

## Layout

The page is a column of plates inside a 1560 px maximum width, with `clamp(8px, 1.4vw, 20px)` side padding. Plates never touch: every gap between them is 10 px of Night Panel, both in the deck grid and between stacked sheets. There are no drawn seams; the gap is the seam.

**Header rail.** Sticky at the top, at least 58 px tall, 34 px side padding (28 px below 760 px), wordmark left, five section links centred, an Admission button at right. The section links are hidden below 760 px; the wordmark and Admission remain.

**The deck (first viewport).** At 980 px and up it is a two-column grid, `minmax(340px, 1fr)` and `minmax(0, 1.8fr)`, at least `100svh - 78px` tall. Left: the brief plate (headline, lede, two actions, dataplate pinned to the bottom with `margin-top: auto`). Right: the instrument panel, a grid with areas `"six lamps" / "console console" / "note note"`: the six-pack, a 122 px column of four stacked lamps and the dimmer knob, then the console across the full width beneath. The six-pack is capped at `max(430px, (100svh - 400px) * 1.5)` so the deck fits one screen.

Below 980 px the deck stacks. In source order the console precedes the gauges, and below 980 px it is sticky at `top: 64px` (under the rail) with its own Control Black tray and a drop shadow (`0 10px 18px #000d`), so the gauges stay in view while rounds are served. At 980 px and up it becomes static, loses its tray and sits beneath the gauges behind a 1 px black rule with a faint highlight.

**Six-pack.** Two columns, 10 px gap, below 760 px; three columns, 12 px gap, from 760 px (the 3x2 arrangement). Lamps are 2 across below 560 px, 4 across from 560 px, and a vertical stack of 4 at 980 px and up.

**Sheets.** Single column below 980 px, padded `clamp(48px, 7vw, 104px) clamp(22px, 5.5vw, 88px)` with a `clamp(28px, 4.5vw, 72px)` column gap. At 980 px each sheet gets its own asymmetric two-column split (1.3/1, 0.7/1.3, 1/1, 1.25/0.75, 0.85/1.15); in the statutes, protocol and admission sheets the shorter column is sticky at `top: 88px`.

**Breakpoints.** 480 px (lists collapse to one column below), 560 px (console compacts below; form goes two-up above), 760 px (six-pack to 3 columns; nav shows; steps go two-column; sectors go three-up), 980 px (deck becomes the flight-deck grid).

**Below 560 px (compact console).** Padding 10 px, gap 8 px, the status label is visually hidden, status and round counter share one row, the journal drops to 0.84rem/1.35, gauge tiles tighten.

### Named Rules
**The Ten-Pixel Seam Rule.** Plates are separated by exactly 10 px of panel showing through. Do not draw seam lines between plates and do not let two plates touch.

**The Instruments Stay in View Rule.** On narrow screens the control that changes the instruments sticks just under the header, so the user always sees the gauges respond.

## Elevation & Depth

Depth is physical and shallow: plates are raised slightly off the panel, controls are raised slightly off plates, and wells, fields and dial faces are recessed. Every surface gets the same two-part treatment: a 1 px inner top highlight (white at 4 to 20 % alpha) and a 1 px inner bottom shadow in black, plus a short blurred drop shadow. Recesses invert it with an inset top shadow. All shadows are blurred and fall straight down; there are no offset hard shadows and no coloured shadows except the glow of lit lamps.

### Shadow Vocabulary
- **Plate** (`box-shadow: inset 0 1px 0 #ffffff0f, inset 0 -1px 0 #000, 0 3px 10px #000a`): every section plate.
- **Gauge tile** (`box-shadow: inset 0 1px 0 #ffffff12, inset 0 -1px 0 #000, 0 3px 7px #000b`): the six instrument tiles.
- **Bezel** (`box-shadow: inset 0 0 0 1px #000, inset 0 4px 7px #000d, 0 1px 0 #ffffff14, 0 5px 9px #000c`): the metal ring around each dial; the face inside adds `0 0 0 2px #000, inset 0 6px 14px #000`.
- **Control** (`box-shadow: inset 0 1px 0 #ffffff12, 0 2px 4px #000a`): buttons at rest; pressed becomes `inset 0 2px 4px #000` with a 1 px downward shift.
- **Recess** (`box-shadow: inset 0 1px 2px #000` to `inset 0 2px 8px #000`): placards (1px/2px), inputs (2px/4px), lamps (2px/5px), photo wells (2px/6px), the form tray (2px/8px).
- **Lamp glow** (`box-shadow: inset 0 1px 0 #ffffff80, 0 2px 16px <lamp colour at 35 %>`): lit lamps only; red glows at 18px and 40 %.
- **Rail** (`box-shadow: inset 0 -1px 0 #ffffff0a, 0 4px 14px #000c`): the sticky header.

### Named Rules
**The Lit-From-Above Rule.** Highlights sit on the top edge and shadows on the bottom edge, everywhere, including the screw heads (highlight arc upper left). Never light a surface from another direction.

**The Only Glow Rule.** Glow is reserved for emitted light: needles (`drop-shadow(0 0 2.2px #7cff9ecc)`), lit lamps, the primary button's lamp on hover. Nothing else glows.

## Shapes

Hardware corners: small, consistent radii that read as machined plate rather than soft UI. Placards are nearly square (2px), insets 3px, controls, lamps and inputs 4px, plates and the console 6px, gauge tiles 9px. The instrument itself is a perfect circle: bezel, face and knob are all 50%.

Fasteners mark the hierarchy. Large plates carry a slotted screw in each corner (15 px at 8 px inset, slots at alternating angles of -28deg and 52deg so no two neighbours match); the header carries two screws of the same 15 px size at mid-height. The small gauge tiles carry plain domed rivets instead (8 px at 5 px inset). Screws and rivets are inline SVG data URIs layered as background images, not elements.

Plate surfaces carry a fractal-noise grain (6 % white, 160 px tile) over the gradient. Ruled lists use 1 px Seam Edge rules; the checklist uses a dotted leader between item and response.

### Named Rules
**The Fastener Rule.** Slotted screws on plates and the header, rivets on gauge tiles, nothing on controls. A new top-level surface is a plate and gets four screws.

## Components

### Buttons
Engraved panel switches: dark, ruled, uppercase, with a pilot lamp when they act.
- **Shape:** gently squared (4px), 46 px minimum height (44 px in the header).
- **Primary ("go"):** Control Black with Radium text and a Radium Rim border, preceded by a 9 px hollow round pilot lamp in the text colour. Used for the actions that move the story forward: request admission, serve a round, submit.
- **Hover / Focus:** border goes to full Radium, background to #0d1b13, and the pilot lamp fills and glows (`0 0 8px 1px #7cff9e99`). Focus also shows the global 2 px Radium outline at 3 px offset. Pressed shifts 1 px down with an inset shadow.
- **Secondary:** the same switch with Bone text and a Raised Edge border; hover turns the border Bone and the fill #12171d. Used for reading the statutes, Admission in the header, sharing, reset.
- **Disabled / Done:** disabled drops to Unlit Legend on a Seam Edge border with no shadow. A completed action ("Séance terminée", "Demande déposée") is disabled but keeps Radium text and a lit lamp.
- **Icon-only below 560 px:** the reset button collapses to a 46 px square with an inline SVG return arrow; its label stays for screen readers.

### Inputs / Fields
- **Style:** Field Black, 1 px Raised Edge, 4px radius, inset shadow, 48 px minimum height, B612 at 1rem in Bone. Labels above in engraved 0.76rem capitals at 0.09em. The select uses a drawn Bone chevron.
- **Focus:** 2 px Radium outline at 1 px offset and a Radium border. Hover lightens the border to Unlit Legend.
- **Error:** red border; message below in Warning Red Text at 0.88rem. Hints below in Unlit Legend at 0.84rem.
- **Checkbox:** a 24 px recessed square that fills with a Radium check (clip-path shape, scales in over 0.18s).
- **Result:** a green-tinted notice (#0c1810, Radium Rim border) with Radium emphasis.

### Navigation
The header rail: a sticky brushed bar (#161c23 to #0e1216) with two screws, the wordmark (a 26 px SVG dial mark with a radium needle, then the name in engraved capitals at 0.95rem), section links in Unlit Legend engraved 0.78rem capitals that turn Bone on hover, 44 px targets. Below 760 px the links hide and the wordmark shrinks to 0.84rem.

### Placards
Engraved name plates: a recessed Inset Well strip, 2px radius, Seam Edge border, engraved 0.7rem capitals in Unlit Legend. They name every gauge, caption every photograph ("… · Image générée par IA"), label each sector and the dimmer. They sit below or beside what they name, never above a heading.

### Dataplates
A recessed key/value table: Inset Well, 3px radius, rows split by Seam Edge rules, key in engraved 0.7rem Unlit Legend, value in engraved 0.8rem Bone. Used for the brief plate's facts and the founders' bureau.

### Gauge (signature)
The six-pack instrument. A tile (9px, rivets) holds a metal bezel (145deg gradient ring, 5 % padding) around a 200-unit SVG face.
- **Dial geometry:** 270 degree sweep starting at -135 degrees. Coloured range bands at r 68 (4 px stroke); minor ticks from r 64 to 58, major ticks from r 64 to 52 (Scale White, 2 px); numerals at r 83, outside the tick ring; the needle runs from the hub to r 60 and stops inside the ring, so it never crosses a numeral. A unit legend at the bottom, a recessed digital readout window (48 x 25) with tabular figures, and an amber trend triangle that points up or down when the last round moved the reading.
- **Attitude indicator:** sky #243a54 over ground #4a3421, horizon and pitch ladder in Scale White, clipped to r 88 under a face-coloured shroud; bank scale ticks at r 87 to 98, a radium bank pointer, an amber reference aircraft.
- **Compass ("cap de retour"):** a rotating card with ticks every 5 degrees and cardinal/heading labels every 30, a radium lubber mark, a pale walker silhouette in place of an aircraft.
- **Motion:** every needle, the horizon and the compass card ride a damped spring (acceleration = 70 x displacement - 12 x velocity, frame step capped at 33 ms), so needles overshoot slightly and settle. On load the needles sweep full scale and all lamps light for 750 ms (power-on test), then return to rest. The compass wanders on a two-sine drift that grows with each round. The loop stops when the panel is off screen or the tab is hidden. With reduced motion, values snap and no test sweep runs.

### Annunciator Lamps
Recessed engraved tiles (#12161b, 4px, inset shadow) with an Unlit Legend caption. When lit the tile fills with its colour (ok Radium, caution Amber, warn Red), the text goes near-black (#0a0703) and a soft glow appears below. Transitions 0.25s.

### Dimmer Knob
A 52 px knurled knob (repeating conic gradient) with a domed cap and a Bone index line. Three positions (plein, réduit, nuit) rotate the cap +50, 0, -50 degrees and dim gauges and lamps to 100, 74 and 50 % brightness.

### Console
The round-serving station: an engraved status label, a round counter ("Tournées 0 / 8") in tabular figures, the status readout coloured by level, a polite live journal line in Bone, and a primary "Servir une tournée" button stretched beside a secondary reset.

### Sheet Content Patterns
- **Articles:** ruled definition list, engraved Radium article number above a Bone title, 10.5rem key column from 560 px.
- **Checklists:** engraved sub-head over a rule, each line item then dotted leader then engraved Radium response right-aligned; leaders hide below 760 px.
- **Steps:** numbered list with engraved Radium counters (1.55rem, B612 figures), ruled, two columns from 760 px.
- **Zones table:** 1.5rem zone numbers with a 10 x 22 px colour chip (zone scale #8d949e, #4aa3ff, #5fd67a, #ffa51f, #ff4b3e, used only here); collapses to stacked rows below 760 px.
- **Photo wells:** a recessed frame (Inset Well, 6px, 9 px padding) with the image at 3px radius and a placard caption below; wide images crop to 16:9, then 21:9 from 760 px.

## Do's and Don'ts

### Do:
- **Do** build every new top-level section as a plate: Matte Plate gradient with grain, 1 px Seam Edge, 6px radius, four slotted screws, separated from its neighbours by a 10 px gap.
- **Do** report state with instruments and lamps (dials, readouts, annunciators) before reaching for prose or cards.
- **Do** keep green, amber and red in nominal, caution, warning order, and use them only as emitted light.
- **Do** set every numeral in B612, through the engraving stack's unicode-range fall-through, with tabular figures in readouts and counters.
- **Do** keep engraved capitals between 0.03em and 0.1em tracking.
- **Do** keep needles inside the tick ring and numerals outside it.
- **Do** drive instrument motion with the damped spring (stiffness 70, damping 12) and `cubic-bezier(.16, 1, .3, 1)` for CSS state changes, and snap values under reduced motion.
- **Do** write copy in French with typographic apostrophes (’) and non-breaking spaces before colons and inside guillemets.

### Don't:
- **Don't** fill a plate, section or large area with radium, amber or red.
- **Don't** draw seam lines between plates or let plates touch; the 10 px panel gap is the seam.
- **Don't** let Routed Gothic draw digits, and don't widen engraving tracking past 0.1em.
- **Don't** put screws on gauge tiles or rivets on plates.
- **Don't** add a hero photograph or a row of benefit cards; photographs go in recessed wells with a placard caption.
- **Don't** use hard offset shadows, gradient text, coloured side stripes, kicker labels above headings, glyph icons or system display faces.
- **Don't** light surfaces from any direction but above.
