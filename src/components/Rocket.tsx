import { useState, type CSSProperties } from 'react'
import { useInView } from '../hooks/useInView'
import { rocketDesign, type RocketDesignId } from './rocketDesigns'

/**
 * Line-art rocket for the hero. Drawn in `currentColor` so it inherits the
 * page palette, matching the flourish and the nav icons.
 *
 * Every stroked element carries `pathLength="1"`, which normalises its length
 * regardless of the real geometry. That lets one CSS keyframe draw all of them
 * from `stroke-dashoffset: 1` to `0` without measuring anything in JS.
 */
// How long one launch takes. The CSS animations read it as --rocket-launch
// and the timer below clears the launching state after the same interval.
const LAUNCH_MS = 2600

type RocketProps = {
  /** Which drawing to show. The artwork lives in rocketDesigns.tsx. */
  design?: RocketDesignId
}

export function Rocket({ design = 'classic' }: RocketProps) {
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
          <g className="rocket-exhaust">{art.exhaust}</g>

          <g className="rocket-body">{art.body}</g>
        </g>
      </svg>
    </button>
  )
}
