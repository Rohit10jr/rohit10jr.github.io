import { RocketScene } from '../components/RocketScene'
import { ROCKET_DESIGNS } from '../components/rocketDesigns'

// A workbench for the rocket, away from the home page: every candidate
// drawing on its own patch of sky, so one can be chosen for the hero. It is
// reachable by URL only and is not in the nav. Each rocket launches on click,
// the same as the one on the home page.
export function RocketPage() {
  return (
    <article className="page-shell rocket-page">
      <h1 className="visually-hidden">Rocket designs</h1>
      <ul className="rocket-gallery">
        {ROCKET_DESIGNS.map((design, index) => (
          <li key={design.id}>
            <figure className="rocket-card">
              <RocketScene design={design.id} />
              <figcaption>
                <span className="rocket-card-name">
                  {String.fromCharCode(65 + index)} · {design.name}
                </span>
                <span className="rocket-card-note">{design.note}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </article>
  )
}
