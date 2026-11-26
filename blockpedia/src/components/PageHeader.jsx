/** Big title at the top of a page. */
export default function PageHeader({ icon, title, text, children }) {
  return (
    <header className="mb-6">
      <h1 className="flex items-center gap-3 font-pixel text-4xl font-bold text-white pixel-shadow sm:text-5xl">
        {icon && <span aria-hidden="true">{icon}</span>}
        {title}
      </h1>
      {text && <p className="mt-2 max-w-2xl text-lg font-semibold text-ink/80 dark:text-white/80">{text}</p>}
      {children}
    </header>
  );
}
