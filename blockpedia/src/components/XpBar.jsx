import { usePlayer, XP_PER_LEVEL } from "../context/PlayerContext";

/** Thin green experience bar under the navbar with the current level in the middle. */
export default function XpBar() {
  const { xp, level } = usePlayer();
  const progress = ((xp % XP_PER_LEVEL) / XP_PER_LEVEL) * 100;

  return (
    <div className="relative h-3 border-t-2 border-ink bg-[#1d2a10]" title={`${xp} XP total`}>
      <div className="h-full bg-xp transition-all duration-500" style={{ width: `${progress}%` }} />
      <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-ink bg-[#1d2a10] px-2 font-pixel text-xs leading-none text-xp">
        LV {level}
      </span>
    </div>
  );
}
