/** Labelled dropdown used for filters and sorting. options = [{ value, label }] */
export default function SelectBox({ id, label, value, options, onChange }) {
  return (
    <label htmlFor={id} className="flex flex-col gap-1 text-sm font-bold">
      {label}
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mc-slot cursor-pointer px-2 py-2 font-semibold text-ink outline-none focus:ring-4 focus:ring-gold dark:text-white"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value} className="text-ink">
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
