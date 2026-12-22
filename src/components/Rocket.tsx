import { useState } from 'react'
import { useInView } from '../hooks/useInView'
import { rocketDesign, type RocketDesignId } from './rocketDesigns'

/**
 * Line-art rocket for the hero. Drawn in `currentColor` so it inherits the
 * page palette, matching the flourish and the nav icons.
 *
 * Every stroked element carries `pathLength="1"`, which normalises its length
 * regardless of the real geometry. That lets one CSS keyframe draw all of them
 * from `stroke-dashoffset: 1` to `0` without measuring anything in JS.
 *
 * `stars` draws the handful of dots that sit inside this drawing in the dark
 * theme. They move with the rocket, so a caller that supplies its own sky
 * behind the rocket (RocketScene) turns them off.
 */
type RocketProps = {
  stars?: boolean
  /** Which drawing to show. The artwork lives in rocketDesigns.tsx. */
  design?: RocketDesignId
}

export function Rocket({ stars = true, design = 'classic' }: RocketProps) {
  const art = rocketDesign(design)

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
    window.setTimeout(() => setLaunching(false), 1700)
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
        {/* Only shown in the dark theme, where the off-white ground that
            carries the drawing in light mode turns into night sky. */}
        {stars && (
          <g className="hero-stars">
            <circle cx="26" cy="52" r="2.2" opacity="0.55" />
            <circle cx="196" cy="88" r="1.6" opacity="0.4" />
            <circle cx="204" cy="30" r="1.3" opacity="0.3" />
            <circle cx="18" cy="148" r="1.5" opacity="0.35" />
            <circle cx="188" cy="196" r="2" opacity="0.45" />
            <circle cx="40" cy="292" r="1.4" opacity="0.3" />
          </g>
        )}

        {/* Body and exhaust float together, or the nozzle drifts away from
            the flame at the top of each cycle. */}
        <g className="rocket-float">
          <g className="rocket-exhaust">{art.exhaust}</g>

          <g className="rocket-body">{art.body}</g>
        </g>
      </svg>
    </button>
  )
}
