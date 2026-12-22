import { RocketScene } from '../components/RocketScene'

// A workbench for the rocket, away from the home page: the drawing and its
// sky on their own, so they can be changed without the hero around them. It
// is reachable by URL only and is not in the nav.
export function RocketPage() {
  return (
    <article className="page-shell rocket-page">
      <h1 className="visually-hidden">Rocket</h1>
      <RocketScene />
    </article>
  )
}
