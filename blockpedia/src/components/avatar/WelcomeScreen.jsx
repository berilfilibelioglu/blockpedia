import { useEffect, useRef, useState } from "react";
import AvatarSprite from "./AvatarSprite";
import { AVATAR_OPTIONS, DEFAULT_AVATAR, randomAvatar } from "../../data/avatarOptions";

const MAX_NAME_LENGTH = 16;

/** A row of color squares to pick from */
function ColorPicker({ label, options, value, onChange }) {
  return (
    <fieldset>
      <legend className="mb-1 font-pixel text-lg">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            aria-pressed={value === option.value}
            aria-label={`${label}: ${option.label}`}
            title={option.label}
            className={`h-9 w-9 border-[3px] transition hover:-translate-y-0.5 ${
              value === option.value ? "scale-110 border-gold shadow-[0_0_0_3px_#1e1e1e]" : "border-ink"
            }`}
            style={{ background: option.value }}
          />
        ))}
      </div>
    </fieldset>
  );
}

/** A row of text buttons to pick from (hair style, accessory) */
function ChoicePicker({ label, options, value, onChange }) {
  return (
    <fieldset>
      <legend className="mb-1 font-pixel text-lg">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            aria-pressed={value === option.value}
            className={`mc-btn px-3 py-1 text-sm ${value === option.value ? "bg-gold! text-ink! [text-shadow:none]!" : ""}`}
          >
            {option.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

/**
 * Full-screen welcome screen with the character maker.
 *   step "welcome" → greeting with "Create your explorer" and "Skip"
 *   step "create"  → the character maker
 * onDone(avatar) saves the explorer; onDone(null) means skipped / cancelled.
 */
export default function WelcomeScreen({ initialAvatar, startStep = "welcome", onDone }) {
  const [step, setStep] = useState(startStep);
  const [avatar, setAvatar] = useState(initialAvatar || DEFAULT_AVATAR);
  const [friend] = useState(() => ({ ...randomAvatar(), hairStyle: "long" })); // second explorer on the greeting
  const primaryButtonRef = useRef(null);
  const nameInputRef = useRef(null);
  const isEditing = Boolean(initialAvatar);

  // Change one property of the avatar, e.g. update("hairColor", "#2b2b2b")
  const update = (key, value) => setAvatar((current) => ({ ...current, [key]: value }));

  // Lock page scrolling while the screen is open, and let Escape close it
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const handleKey = (event) => event.key === "Escape" && onDone(null);
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [onDone]);

  // Put keyboard focus on the first thing to use in each step
  useEffect(() => {
    if (step === "welcome") primaryButtonRef.current?.focus();
    else nameInputRef.current?.focus({ preventScroll: true });
  }, [step]);

  function finish(event) {
    event.preventDefault();
    const name = avatar.name.trim() || DEFAULT_AVATAR.name;
    onDone({ ...avatar, name });
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-title"
      className="fixed inset-0 z-[60] overflow-y-auto bg-[#0b1230]/80 px-4 py-6 backdrop-blur-sm"
    >
      <div className="page-enter mx-auto max-w-4xl">
        {/* Skip is always available */}
        <div className="mb-3 flex justify-end">
          <button type="button" onClick={() => onDone(null)} className="mc-btn px-4 py-1">
            {isEditing ? "✕ Cancel" : "Skip ⏭"}
          </button>
        </div>

        {step === "welcome" ? (
          /* ---------- Step 1: greeting ---------- */
          <section className="mc-panel flex flex-col items-center gap-6 p-8 text-center sm:p-12">
            <div className="flex items-end gap-6" aria-hidden="true">
              <AvatarSprite avatar={DEFAULT_AVATAR} className="bob h-40 w-20" />
              <AvatarSprite avatar={friend} className="bob h-32 w-16 opacity-80 [animation-delay:.5s]" />
            </div>
            <div>
              <h1 id="welcome-title" className="font-pixel text-5xl font-bold sm:text-6xl">
                Welcome to Block<span className="text-grass dark:text-gold">Pedia</span>
              </h1>
              <p className="mx-auto mt-3 max-w-lg text-lg">
                Before you start, make your own blocky explorer. It will travel with you around the wiki and cheer when
                you earn XP.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              <button ref={primaryButtonRef} type="button" onClick={() => setStep("create")} className="mc-btn mc-btn-green px-6 py-3 text-xl">
                ✏️ Create your explorer
              </button>
              <button type="button" onClick={() => onDone(null)} className="mc-btn px-6 py-3 text-xl">
                Skip for now
              </button>
            </div>
          </section>
        ) : (
          /* ---------- Step 2: character maker ---------- */
          <form onSubmit={finish} className="mc-panel grid gap-6 p-5 sm:p-8 md:grid-cols-[260px_1fr]">
            <h1 id="welcome-title" className="font-pixel text-4xl font-bold md:col-span-2">
              {isEditing ? "Edit your explorer" : "Create your explorer"}
            </h1>

            {/* Live preview */}
            <div className="flex flex-col items-center gap-3">
              <div className="mc-slot relative flex w-full flex-col items-center px-4 pb-0 pt-12">
                <span className="absolute left-1/2 top-3 max-w-[90%] -translate-x-1/2 truncate bg-black/55 px-2 font-pixel text-white">
                  {avatar.name.trim() || DEFAULT_AVATAR.name}
                </span>
                <AvatarSprite avatar={avatar} className="bob h-40 w-20 md:h-56 md:w-28" />
                <div className="grass-strip w-full" aria-hidden="true" />
              </div>
              <div className="flex gap-2">
                <button type="button" onClick={() => setAvatar(randomAvatar(avatar.name))} className="mc-btn px-3 py-1 text-sm">
                  🎲 Randomize
                </button>
                <button type="button" onClick={() => setAvatar({ ...DEFAULT_AVATAR, name: avatar.name })} className="mc-btn px-3 py-1 text-sm">
                  ↺ Reset
                </button>
              </div>
            </div>

            {/* Options */}
            <div className="space-y-4">
              <label className="block">
                <span className="mb-1 block font-pixel text-lg">Name</span>
                <input
                  ref={nameInputRef}
                  type="text"
                  value={avatar.name}
                  maxLength={MAX_NAME_LENGTH}
                  onChange={(e) => update("name", e.target.value)}
                  placeholder="Your explorer's name"
                  className="mc-slot w-full max-w-xs px-3 py-2 text-lg font-semibold text-ink outline-none focus:ring-4 focus:ring-gold dark:text-white"
                />
              </label>
              <ColorPicker label="Hair color" options={AVATAR_OPTIONS.hairColor} value={avatar.hairColor} onChange={(v) => update("hairColor", v)} />
              <ChoicePicker label="Hair style" options={AVATAR_OPTIONS.hairStyle} value={avatar.hairStyle} onChange={(v) => update("hairStyle", v)} />
              <ColorPicker label="Skin" options={AVATAR_OPTIONS.skin} value={avatar.skin} onChange={(v) => update("skin", v)} />
              <ColorPicker label="Eyes" options={AVATAR_OPTIONS.eyes} value={avatar.eyes} onChange={(v) => update("eyes", v)} />
              <ColorPicker label="Shirt" options={AVATAR_OPTIONS.shirt} value={avatar.shirt} onChange={(v) => update("shirt", v)} />
              <ColorPicker label="Pants" options={AVATAR_OPTIONS.pants} value={avatar.pants} onChange={(v) => update("pants", v)} />
              <ChoicePicker label="Accessory" options={AVATAR_OPTIONS.accessory} value={avatar.accessory} onChange={(v) => update("accessory", v)} />
            </div>

            <div className="flex justify-end md:col-span-2">
              <button type="submit" className="mc-btn mc-btn-green px-8 py-3 text-xl">
                {isEditing ? "Save ✔" : "Start exploring ▶"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
