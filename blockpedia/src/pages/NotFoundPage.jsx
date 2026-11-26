import { Link } from "react-router-dom";

/** Shown for any URL that does not match a route. */
export default function NotFoundPage() {
  return (
    <section className="mc-panel mx-auto max-w-lg p-8 text-center">
      <p className="bob text-7xl" aria-hidden="true">🕳️</p>
      <h1 className="mt-4 font-pixel text-5xl">404</h1>
      <p className="mt-2 text-lg">You fell into the void. This page does not exist.</p>
      <Link to="/" className="mc-btn mc-btn-green mt-6 inline-block px-5 py-2 text-lg">Respawn at Home</Link>
    </section>
  );
}
