/**
 * Small views for the three "special" states of a page:
 *   <Loader />      while data is loading
 *   <ErrorBox />    when the request failed (with a "Try again" button)
 *   <EmptyState />  when a search/filter finds nothing
 */

export function Loader({ text = "Generating terrain…" }) {
  return (
    <div className="flex flex-col items-center gap-4 py-16" role="status">
      <div className="flex gap-2" aria-hidden="true">
        {["bg-grass", "bg-dirt", "bg-stone", "bg-diamond", "bg-gold"].map((color, i) => (
          <span
            key={color}
            className={`loading-block block h-6 w-6 border-2 border-ink ${color}`}
            style={{ animationDelay: `${i * 0.12}s` }}
          />
        ))}
      </div>
      <p className="font-pixel text-xl">{text}</p>
    </div>
  );
}

export function ErrorBox({ message, onRetry }) {
  return (
    <div className="mc-panel mx-auto max-w-lg p-6 text-center" role="alert">
      <p className="text-5xl" aria-hidden="true">💥</p>
      <h2 className="mt-2 font-pixel text-2xl">Failed to load data</h2>
      <p className="mt-2 opacity-80">{message}</p>
      {onRetry && (
        <button onClick={onRetry} className="mc-btn mc-btn-green mt-4 px-5 py-2">
          ↻ Try again
        </button>
      )}
    </div>
  );
}

export function EmptyState({ title, children }) {
  return (
    <div className="mc-panel mx-auto max-w-lg p-6 text-center">
      <p className="bob text-5xl" aria-hidden="true">🕳️</p>
      <h2 className="mt-2 font-pixel text-2xl">{title}</h2>
      <div className="mt-2 opacity-80">{children}</div>
    </div>
  );
}
