import { useInView } from '../hooks/useInView'
import { Rocket } from './Rocket'
import type { RocketDesignId } from './rocketDesigns'
import { StarField } from './StarField'

/**
 * The rocket on a stage of its own, with the star field as a separate layer
 * behind it. The stage is what clips the launch, so the rocket leaves and
 * re-enters through the sky rather than taking the sky with it.
 */
export function RocketScene({ design }: { design?: RocketDesignId }) {
  // The twinkle loops forever, so it stops while the stage is off screen.
  const { ref, inView } = useInView<HTMLDivElement>()

  return (
    <div
      className="rocket-stage"
      ref={ref}
      data-animate={inView ? 'run' : 'pause'}
    >
      <StarField />
      <div className="hero-art">
        <Rocket stars={false} design={design} />
      </div>
    </div>
  )
}
