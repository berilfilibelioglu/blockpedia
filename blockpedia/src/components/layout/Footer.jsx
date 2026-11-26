import { API_ORIGIN } from "../../services/api";

/** Page footer with a grass strip, data source and disclaimer. */
export default function Footer() {
  return (
    <footer className="mt-12">
      <div className="grass-strip" aria-hidden="true" />
      <div className="bg-dirt-dark px-4 py-6 text-center text-sm text-amber-100">
        <p className="font-pixel text-lg">BlockPedia · SE 3355 Midterm Project</p>
        <p className="mt-1">
          Data from the{" "}
          <a href={API_ORIGIN} target="_blank" rel="noreferrer" className="underline hover:text-gold">
            Minecraft API
          </a>
          . Built with React, React Router and Tailwind CSS.
        </p>
        <p className="mt-1 opacity-70">Unofficial fan project. Not affiliated with Mojang or Microsoft.</p>
      </div>
    </footer>
  );
}
