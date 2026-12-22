import type { CSSProperties } from 'react'

type Star = {
  /** Position, as a percentage of the stage's width and height. */
  x: number
  y: number
  /** Radius for a dot, half-width for a spark. */
  size: number
  /** Dimmest and brightest opacity the star moves between. */
  low: number
  high: number
  /** Seconds for one full twinkle. */
  duration: number
  /** Seconds into the cycle the star starts, so no two move together. */
  offset: number
  /** Sparks are the four-pointed ones that flare rather than pulse. */
  spark?: boolean
}

// Positions are percentages of the stage, so the field spreads to fill a wide
// desktop stage and a narrow phone one alike, while each star keeps its size.
// The middle third is left empty at rocket height: the rocket rests there and
// its hull is an unfilled outline, so a star behind it would show through.
const STARS: Star[] = [
  // Sparks: the four-pointed ones that twinkle. Most of the field.
  {
    x: 7,
    y: 12.1,
    size: 5,
    low: 0.18,
    high: 0.95,
    duration: 3.6,
    offset: 0.4,
    spark: true,
  },
  {
    x: 29.3,
    y: 9.2,
    size: 3.5,
    low: 0.15,
    high: 0.8,
    duration: 4.4,
    offset: 2.9,
    spark: true,
  },
  {
    x: 22.3,
    y: 44.6,
    size: 6.5,
    low: 0.15,
    high: 1,
    duration: 5.2,
    offset: 1.5,
    spark: true,
  },
  {
    x: 10.7,
    y: 62,
    size: 3.5,
    low: 0.15,
    high: 0.75,
    duration: 3.9,
    offset: 3.0,
    spark: true,
  },
  {
    x: 26.3,
    y: 74,
    size: 4.5,
    low: 0.18,
    high: 0.9,
    duration: 4.7,
    offset: 0.9,
    spark: true,
  },
  {
    x: 33,
    y: 91.2,
    size: 3.5,
    low: 0.15,
    high: 0.75,
    duration: 3.3,
    offset: 1.7,
    spark: true,
  },
  {
    x: 67.3,
    y: 10.8,
    size: 4,
    low: 0.15,
    high: 0.85,
    duration: 4.1,
    offset: 2.4,
    spark: true,
  },
  {
    x: 83,
    y: 30,
    size: 7,
    low: 0.15,
    high: 1,
    duration: 5.6,
    offset: 4.2,
    spark: true,
  },
  {
    x: 91.3,
    y: 13.3,
    size: 3.5,
    low: 0.15,
    high: 0.7,
    duration: 3.7,
    offset: 3.4,
    spark: true,
  },
  {
    x: 72,
    y: 52,
    size: 4,
    low: 0.15,
    high: 0.8,
    duration: 4.9,
    offset: 1.1,
    spark: true,
  },
  {
    x: 87.3,
    y: 66,
    size: 5,
    low: 0.18,
    high: 0.9,
    duration: 3.5,
    offset: 2.8,
    spark: true,
  },
  {
    x: 66.3,
    y: 90,
    size: 4.5,
    low: 0.15,
    high: 0.85,
    duration: 4.3,
    offset: 3.1,
    spark: true,
  },
  {
    x: 93.7,
    y: 89.2,
    size: 3.5,
    low: 0.15,
    high: 0.7,
    duration: 5.0,
    offset: 1.9,
    spark: true,
  },
  // Dots: a few faint ones for depth. They change brightness, barely size.
  {
    x: 19.7,
    y: 27.5,
    size: 1.3,
    low: 0.15,
    high: 0.55,
    duration: 4.6,
    offset: 2.1,
  },
  {
    x: 15.3,
    y: 84.2,
    size: 1.2,
    low: 0.12,
    high: 0.5,
    duration: 5.3,
    offset: 2.6,
  },
  {
    x: 78.7,
    y: 44,
    size: 1.3,
    low: 0.15,
    high: 0.55,
    duration: 4.0,
    offset: 0.2,
  },
  {
    x: 74.3,
    y: 79.6,
    size: 1.2,
    low: 0.12,
    high: 0.5,
    duration: 5.6,
    offset: 0.6,
  },
]

// A four-pointed star one unit from centre to tip; each spark scales it.
const SPARK_PATH =
  'M0 -1 C 0.1 -0.25, 0.25 -0.1, 1 0 C 0.25 0.1, 0.1 0.25, 0 1 C -0.1 0.25, -0.25 0.1, -1 0 C -0.25 -0.1, -0.1 -0.25, 0 -1 Z'

/**
 * The night sky behind the rocket, shown in the dark theme only. It is its own
 * layer rather than part of the rocket's drawing, so the stars stay put while
 * the rocket lifts on hover or flies off on launch.
 *
 * Every star runs the same keyframes; what makes the field look alive is that
 * each has its own range, speed and starting point, passed in as custom
 * properties. The negative delay starts each one part-way through its cycle,
 * so the field is already out of step on the first frame.
 */
export function StarField() {
  return (
    <svg className="star-field" aria-hidden="true">
      {STARS.map((star) => {
        const style = {
          '--star-low': star.low,
          '--star-high': star.high,
          '--star-duration': `${star.duration}s`,
          '--star-delay': `-${star.offset}s`,
        } as CSSProperties

        // A nested <svg> is the only SVG element that takes a percentage
        // position and still lets its contents be drawn in plain units. The
        // scale sits on a group of its own because the twinkle animates the
        // path's transform, which would otherwise replace it.
        return star.spark ? (
          <svg
            key={`${star.x}-${star.y}`}
            x={`${star.x}%`}
            y={`${star.y}%`}
            overflow="visible"
          >
            <g transform={`scale(${star.size})`}>
              <path className="star star-spark" d={SPARK_PATH} style={style} />
            </g>
          </svg>
        ) : (
          <circle
            key={`${star.x}-${star.y}`}
            className="star"
            cx={`${star.x}%`}
            cy={`${star.y}%`}
            r={star.size}
            style={style}
          />
        )
      })}
    </svg>
  )
}
