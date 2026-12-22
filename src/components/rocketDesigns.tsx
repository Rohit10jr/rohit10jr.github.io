import type { ReactNode } from 'react'

/**
 * The rocket drawings on the /rocket workbench, so one can be chosen for the
 * home page. Every design shares the same 220x340 canvas, is centred on
 * x = 110 and rests its nozzle near y = 260, so they are interchangeable
 * inside `Rocket` without touching its layout or its launch.
 *
 * The class names are what the animations hang off, not decoration:
 * `rocket-draw` draws a shape in, the `rocket-hull` / `-fin` / `-skirt` /
 * `-window` / `-seam` names set the order it is drawn in, and
 * `rocket-flame-1..3` are the plumes. A new design that reuses them is
 * animated for free.
 */
export type RocketDesignId = 'classic' | 'dart' | 'bulb' | 'heavy' | 'lander'

export type RocketDesign = {
  id: RocketDesignId
  name: string
  /** One line on what sets the shape apart, shown under it on the workbench. */
  note: string
  exhaust: ReactNode
  body: ReactNode
}

export const ROCKET_DESIGNS: RocketDesign[] = [
  {
    id: 'classic',
    name: 'Classic',
    note: 'The one on the home page today.',
    exhaust: (
      <>
        <path className="rocket-flame rocket-flame-1" pathLength="1" d="M92 282 C 88 300, 94 314, 90 330" />
        <path className="rocket-flame rocket-flame-2" pathLength="1" d="M110 286 C 106 306, 114 322, 110 340" />
        <path className="rocket-flame rocket-flame-3" pathLength="1" d="M128 282 C 132 300, 126 314, 130 330" />
      </>
    ),
    body: (
      <>
        <path
          className="rocket-draw rocket-hull"
          pathLength="1"
          d="M110 16 C 132 54, 146 104, 146 152 L146 232 L74 232 L74 152 C 74 104, 88 54, 110 16 Z"
        />
        <path className="rocket-draw rocket-fin" pathLength="1" d="M74 176 C 52 192, 40 214, 38 246 L74 226" />
        <path className="rocket-draw rocket-fin" pathLength="1" d="M146 176 C 168 192, 180 214, 182 246 L146 226" />
        <path className="rocket-draw rocket-skirt" pathLength="1" d="M84 232 L80 262 L140 262 L136 232" />
        <circle className="rocket-draw rocket-window" pathLength="1" cx="110" cy="118" r="20" />
        <circle
          className="rocket-draw rocket-window-inner"
          pathLength="1"
          cx="110"
          cy="118"
          r="12"
          strokeWidth="1.4"
          opacity="0.5"
        />
        <path className="rocket-draw rocket-seam" pathLength="1" d="M74 196 L146 196" strokeWidth="1.4" />
        <path className="rocket-draw rocket-seam" pathLength="1" d="M74 214 L146 214" strokeWidth="1.4" />
      </>
    ),
  },
  {
    id: 'dart',
    name: 'Dart',
    note: 'Slim needle body with swept-back wings.',
    exhaust: (
      <>
        <path className="rocket-flame rocket-flame-1" pathLength="1" d="M101 280 C 98 296, 103 310, 100 324" />
        <path className="rocket-flame rocket-flame-2" pathLength="1" d="M110 284 C 106 304, 114 322, 110 340" />
        <path className="rocket-flame rocket-flame-3" pathLength="1" d="M119 280 C 122 296, 117 310, 120 324" />
      </>
    ),
    body: (
      <>
        <path
          className="rocket-draw rocket-hull"
          pathLength="1"
          d="M110 10 C 122 48, 131 100, 131 150 L131 238 L89 238 L89 150 C 89 100, 98 48, 110 10 Z"
        />
        <path className="rocket-draw rocket-fin" pathLength="1" d="M89 152 C 70 182, 54 216, 46 258 L89 236" />
        <path className="rocket-draw rocket-fin" pathLength="1" d="M131 152 C 150 182, 166 216, 174 258 L131 236" />
        <path className="rocket-draw rocket-skirt" pathLength="1" d="M97 238 L93 262 L127 262 L123 238" />
        <circle className="rocket-draw rocket-window" pathLength="1" cx="110" cy="98" r="11" />
        <circle
          className="rocket-draw rocket-window-inner"
          pathLength="1"
          cx="110"
          cy="130"
          r="6"
          strokeWidth="1.4"
          opacity="0.6"
        />
        <path className="rocket-draw rocket-seam" pathLength="1" d="M89 176 L131 176" strokeWidth="1.4" />
        <path className="rocket-draw rocket-seam" pathLength="1" d="M110 190 L110 238" strokeWidth="1.4" />
      </>
    ),
  },
  {
    id: 'bulb',
    name: 'Bulb',
    note: 'Round, retro teardrop standing on three fins.',
    exhaust: (
      <>
        <path className="rocket-flame rocket-flame-1" pathLength="1" d="M98 280 C 94 296, 100 310, 96 324" />
        <path className="rocket-flame rocket-flame-2" pathLength="1" d="M110 284 C 106 304, 114 322, 110 340" />
        <path className="rocket-flame rocket-flame-3" pathLength="1" d="M122 280 C 126 296, 120 310, 124 324" />
      </>
    ),
    body: (
      <>
        <path
          className="rocket-draw rocket-hull"
          pathLength="1"
          d="M110 14 C 150 58, 162 128, 150 188 C 144 214, 134 230, 124 240 L96 240 C 86 230, 76 214, 70 188 C 58 128, 70 58, 110 14 Z"
        />
        <path className="rocket-draw rocket-fin" pathLength="1" d="M71 168 C 44 188, 32 228, 36 270 C 46 250, 60 238, 82 226" />
        <path className="rocket-draw rocket-fin" pathLength="1" d="M149 168 C 176 188, 188 228, 184 270 C 174 250, 160 238, 138 226" />
        <path className="rocket-draw rocket-skirt" pathLength="1" d="M99 240 L95 262 L125 262 L121 240" />
        <circle className="rocket-draw rocket-window" pathLength="1" cx="110" cy="108" r="19" />
        <circle
          className="rocket-draw rocket-window-inner"
          pathLength="1"
          cx="110"
          cy="108"
          r="11"
          strokeWidth="1.4"
          opacity="0.5"
        />
        <path className="rocket-draw rocket-seam" pathLength="1" d="M85 56 C 100 64, 120 64, 135 56" strokeWidth="1.4" />
        <path className="rocket-draw rocket-seam" pathLength="1" d="M110 176 L110 240" strokeWidth="1.4" />
      </>
    ),
  },
  {
    id: 'heavy',
    name: 'Heavy',
    note: 'A core stage with a booster strapped to each side.',
    exhaust: (
      <>
        <path className="rocket-flame rocket-flame-1" pathLength="1" d="M70 272 C 67 286, 72 298, 69 312" />
        <path className="rocket-flame rocket-flame-2" pathLength="1" d="M110 282 C 106 302, 114 322, 110 340" />
        <path className="rocket-flame rocket-flame-3" pathLength="1" d="M150 272 C 153 286, 148 298, 151 312" />
      </>
    ),
    body: (
      <>
        <path
          className="rocket-draw rocket-hull"
          pathLength="1"
          d="M110 16 C 124 42, 132 74, 132 108 L132 240 L88 240 L88 108 C 88 74, 96 42, 110 16 Z"
        />
        <path
          className="rocket-draw rocket-fin"
          pathLength="1"
          d="M70 112 C 78 124, 82 138, 82 152 L82 240 L58 240 L58 152 C 58 138, 62 124, 70 112 Z"
        />
        <path
          className="rocket-draw rocket-fin"
          pathLength="1"
          d="M150 112 C 158 124, 162 138, 162 152 L162 240 L138 240 L138 152 C 138 138, 142 124, 150 112 Z"
        />
        <path className="rocket-draw rocket-skirt" pathLength="1" d="M97 240 L93 262 L127 262 L123 240" />
        <path className="rocket-draw rocket-skirt" pathLength="1" d="M62 240 L60 254 L80 254 L78 240" />
        <path className="rocket-draw rocket-skirt" pathLength="1" d="M142 240 L140 254 L160 254 L158 240" />
        <circle className="rocket-draw rocket-window" pathLength="1" cx="110" cy="84" r="12" />
        <path className="rocket-draw rocket-seam" pathLength="1" d="M88 128 L132 128" strokeWidth="1.4" />
        <path className="rocket-draw rocket-seam" pathLength="1" d="M82 172 L88 172 M132 172 L138 172" strokeWidth="1.4" />
        <path className="rocket-draw rocket-seam" pathLength="1" d="M82 216 L88 216 M132 216 L138 216" strokeWidth="1.4" />
      </>
    ),
  },
  {
    id: 'lander',
    name: 'Lander',
    note: 'Modern booster with grid fins, and landing legs that fold away in flight.',
    exhaust: (
      <>
        <path className="rocket-flame rocket-flame-1" pathLength="1" d="M94 264 C 91 280, 96 294, 93 308" />
        <path className="rocket-flame rocket-flame-2" pathLength="1" d="M110 266 C 106 290, 114 314, 110 338" />
        <path className="rocket-flame rocket-flame-3" pathLength="1" d="M126 264 C 129 280, 124 294, 127 308" />
      </>
    ),
    body: (
      <>
        {/* Legs first, so the hull is drawn over the hinge ends. Each leg is
            wrapped in a group because two animations act on it: the path
            draws itself in on load, and the group swings it up against the
            hull during a launch. On one element the second would replace the
            first, and the leg would redraw itself after every flight. The
            hinge coordinates here must match the transform-origin in
            main.css. */}
        <g className="rocket-strut">
          <path className="rocket-draw rocket-fin" pathLength="1" d="M83 196 L50 266" strokeWidth="1.4" />
          <path className="rocket-draw rocket-fin" pathLength="1" d="M137 196 L170 266" strokeWidth="1.4" />
        </g>
        <g className="rocket-leg rocket-leg-left">
          <path className="rocket-draw rocket-fin" pathLength="1" d="M83 230 L50 266" />
          <g className="rocket-foot">
            <path className="rocket-draw rocket-fin" pathLength="1" d="M41 266 L59 266" />
          </g>
        </g>
        <g className="rocket-leg rocket-leg-right">
          <path className="rocket-draw rocket-fin" pathLength="1" d="M137 230 L170 266" />
          <g className="rocket-foot">
            <path className="rocket-draw rocket-fin" pathLength="1" d="M161 266 L179 266" />
          </g>
        </g>

        <path
          className="rocket-draw rocket-hull"
          pathLength="1"
          d="M110 14 C 126 30, 137 52, 137 78 L137 236 L83 236 L83 78 C 83 52, 94 30, 110 14 Z"
        />

        {/* Three engine bells, one under each plume. */}
        <path className="rocket-draw rocket-skirt" pathLength="1" d="M89 236 L87 248 L101 248 L99 236" />
        <path className="rocket-draw rocket-skirt" pathLength="1" d="M103 236 L101 251 L119 251 L117 236" />
        <path className="rocket-draw rocket-skirt" pathLength="1" d="M121 236 L119 248 L133 248 L131 236" />

        <circle className="rocket-draw rocket-window" pathLength="1" cx="110" cy="54" r="10" />
        <circle
          className="rocket-draw rocket-window-inner"
          pathLength="1"
          cx="110"
          cy="54"
          r="5.5"
          strokeWidth="1.4"
          opacity="0.5"
        />

        {/* Grid fins: a box either side with one bar of lattice. */}
        <path
          className="rocket-draw rocket-window-inner"
          pathLength="1"
          d="M83 90 L65 90 L65 104 L83 104 M74 90 L74 104"
          strokeWidth="1.4"
        />
        <path
          className="rocket-draw rocket-window-inner"
          pathLength="1"
          d="M137 90 L155 90 L155 104 L137 104 M146 90 L146 104"
          strokeWidth="1.4"
        />

        {/* Fairing joint, the band between the two stages, and the engine bay. */}
        <path className="rocket-draw rocket-seam" pathLength="1" d="M83 78 L137 78" strokeWidth="1.4" />
        <path className="rocket-draw rocket-seam" pathLength="1" d="M83 146 L137 146 M83 154 L137 154" strokeWidth="1.4" />
        <path className="rocket-draw rocket-seam" pathLength="1" d="M83 214 L137 214" strokeWidth="1.4" />
      </>
    ),
  },
]

const BY_ID = new Map(ROCKET_DESIGNS.map((design) => [design.id, design]))

export function rocketDesign(id: RocketDesignId): RocketDesign {
  // Every id in the union has an entry, so this only guards a future typo.
  return BY_ID.get(id) ?? ROCKET_DESIGNS[0]
}
