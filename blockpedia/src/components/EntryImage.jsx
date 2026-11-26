import { useState } from "react";

/**
 * Image from the API with a fallback: if the picture cannot load,
 * a small "missing texture" block is shown instead of a broken image icon.
 */
export default function EntryImage({ src, alt, pixelArt = false, className = "" }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={`${alt} (no picture)`}
        className={`grid place-items-center bg-[conic-gradient(#f0f_25%,#111_0_50%,#f0f_0_75%,#111_0)] bg-[length:50%_50%] ${className}`}
      />
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`object-contain ${pixelArt ? "pixelated" : ""} ${className}`}
    />
  );
}
