import { useState, type CSSProperties } from 'react'
import { useInView } from '../hooks/useInView'

/**
 * Line-art rocket for the hero: a booster with grid fins and landing legs.
 * Drawn in `currentColor` so it inherits the page palette, matching the
 * flourish and the nav icons.
 *
 * Every stroked element carries `pathLength="1"`, which normalises its length
 * regardless of the real geometry. That lets one CSS keyframe draw all of them
 * from `stroke-dashoffset: 1` to `0` without measuring anything in JS.
 *
 * The class names are what the animations hang off, not decoration:
 * `rocket-draw` draws a shape in, the `rocket-hull` / `-fin` / `-skirt` /
 * `-window` / `-seam` names set the order it is drawn in, and
 * `rocket-flame-1..3` are the plumes.
 */
// How long one launch takes. The CSS animations read it as --rocket-launch
// and the timer below clears the launching state after the same interval.
const LAUNCH_MS = 2600

export function Rocket() {
  // The float and exhaust loops run forever, so stop paying for them once the
  // hero has scrolled away.
  const { ref, inView } = useInView<HTMLButtonElement>()
  const [launching, setLaunching] = useState(false)

  function launch() {
    // Ignore repeat clicks mid-flight, or the animation restarts halfway and
    // the rocket appears to teleport.
    if (launching) {
      return
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    setLaunching(true)
    window.setTimeout(() => setLaunching(false), LAUNCH_MS)
  }

  return (
    <button
      type="button"
      className="rocket-wrap"
      ref={ref}
      onClick={launch}
      aria-label="Launch the rocket"
      data-animate={inView ? 'run' : 'pause'}
      data-launching={launching ? 'true' : 'false'}
      style={{ '--rocket-launch': `${LAUNCH_MS}ms` } as CSSProperties}
    >
      <svg
        className="rocket"
        viewBox="0 0 220 340"
        role="img"
        aria-label="Line drawing of a rocket"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Body and exhaust float together, or the nozzle drifts away from
            the flame at the top of each cycle. */}
        <g className="rocket-float">
          <g className="rocket-exhaust">
            <path
              className="rocket-flame rocket-flame-1"
              pathLength="1"
              d="M94 272 C 91 286, 96 298, 93 312"
            />
            <path
              className="rocket-flame rocket-flame-2"
              pathLength="1"
              d="M110 274 C 106 296, 114 318, 110 340"
            />
            <path
              className="rocket-flame rocket-flame-3"
              pathLength="1"
              d="M126 272 C 129 286, 124 298, 127 312"
            />
          </g>

          <g className="rocket-body">
            {/* Legs first, so the hull is drawn over the hinge ends. Each leg is
                wrapped in a group because two animations act on it: the path
                draws itself in on load, and the group swings it up against the
                hull during a launch. On one element the second would replace the
                first, and the leg would redraw itself after every flight. The
                hinge coordinates here must match the transform-origin in
                main.css. */}
            <g className="rocket-strut">
              <path
                className="rocket-draw rocket-fin"
                pathLength="1"
                d="M83 204 L50 276"
                strokeWidth="1.4"
              />
              <path
                className="rocket-draw rocket-fin"
                pathLength="1"
                d="M137 204 L170 276"
                strokeWidth="1.4"
              />
            </g>
            <g className="rocket-leg rocket-leg-left">
              <path
                className="rocket-draw rocket-fin"
                pathLength="1"
                d="M83 240 L50 276"
              />
              <g className="rocket-foot">
                <path
                  className="rocket-draw rocket-fin"
                  pathLength="1"
                  d="M41 276 L59 276"
                />
              </g>
            </g>
            <g className="rocket-leg rocket-leg-right">
              <path
                className="rocket-draw rocket-fin"
                pathLength="1"
                d="M137 240 L170 276"
              />
              <g className="rocket-foot">
                <path
                  className="rocket-draw rocket-fin"
                  pathLength="1"
                  d="M161 276 L179 276"
                />
              </g>
            </g>

            <path
              className="rocket-draw rocket-hull"
              pathLength="1"
              d="M110 4 C 126 22, 137 46, 137 74 L137 246 L83 246 L83 74 C 83 46, 94 22, 110 4 Z"
            />

            {/* Three engine bells, one under each plume. */}
            <path
              className="rocket-draw rocket-skirt"
              pathLength="1"
              d="M89 246 L87 258 L101 258 L99 246"
            />
            <path
              className="rocket-draw rocket-skirt"
              pathLength="1"
              d="M103 246 L101 261 L119 261 L117 246"
            />
            <path
              className="rocket-draw rocket-skirt"
              pathLength="1"
              d="M121 246 L119 258 L133 258 L131 246"
            />

            <circle
              className="rocket-draw rocket-window"
              pathLength="1"
              cx="110"
              cy="48"
              r="10"
            />
            <circle
              className="rocket-draw rocket-window-inner"
              pathLength="1"
              cx="110"
              cy="48"
              r="5.5"
              strokeWidth="1.4"
              opacity="0.5"
            />

            {/* Grid fins: a box either side with one bar of lattice. */}
            <path
              className="rocket-draw rocket-window-inner"
              pathLength="1"
              d="M83 86 L65 86 L65 100 L83 100 M74 86 L74 100"
              strokeWidth="1.4"
            />
            <path
              className="rocket-draw rocket-window-inner"
              pathLength="1"
              d="M137 86 L155 86 L155 100 L137 100 M146 86 L146 100"
              strokeWidth="1.4"
            />

            {/* Fairing joint, the band between the two stages, and the engine bay. */}
            <path
              className="rocket-draw rocket-seam"
              pathLength="1"
              d="M83 74 L137 74"
              strokeWidth="1.4"
            />
            <path
              className="rocket-draw rocket-seam"
              pathLength="1"
              d="M83 148 L137 148 M83 156 L137 156"
              strokeWidth="1.4"
            />
            <path
              className="rocket-draw rocket-seam"
              pathLength="1"
              d="M83 224 L137 224"
              strokeWidth="1.4"
            />
          </g>
        </g>
      </svg>
    </button>
  )
}
