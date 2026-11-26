/**
 * All choices for the "Create your explorer" character maker.
 * Colors are hex strings; styles are names the AvatarSprite knows how to draw.
 */

export const AVATAR_OPTIONS = {
  hairColor: [
    { label: "Black", value: "#2b2b2b" },
    { label: "Brown", value: "#6b3e1f" },
    { label: "Ginger", value: "#c8561c" },
    { label: "Blonde", value: "#e8c15a" },
    { label: "Pink", value: "#ff7fbf" },
    { label: "Blue", value: "#3f7fff" },
    { label: "Green", value: "#4caf50" },
    { label: "White", value: "#e8e8e8" },
  ],
  hairStyle: [
    { label: "Spiky", value: "spiky" },
    { label: "Short", value: "short" },
    { label: "Long", value: "long" },
    { label: "Side fringe", value: "fringe" },
    { label: "Buzz cut", value: "buzz" },
  ],
  skin: [
    { label: "Light", value: "#ffdbac" },
    { label: "Fair", value: "#f1c27d" },
    { label: "Medium", value: "#e0ac69" },
    { label: "Tan", value: "#c68642" },
    { label: "Brown", value: "#8d5524" },
    { label: "Dark", value: "#5c3a21" },
  ],
  eyes: [
    { label: "Green", value: "#22a34a" },
    { label: "Brown", value: "#5a3a1a" },
    { label: "Blue", value: "#3b82f6" },
    { label: "Purple", value: "#8b5cf6" },
    { label: "Black", value: "#111111" },
  ],
  shirt: [
    { label: "Purple", value: "#8b5cf6" },
    { label: "Red", value: "#e0352b" },
    { label: "Orange", value: "#ff8a1f" },
    { label: "Yellow", value: "#fcd34d" },
    { label: "Green", value: "#5b8c32" },
    { label: "Pink", value: "#ff6fb5" },
    { label: "White", value: "#f2f2f2" },
    { label: "Black", value: "#2b2b2b" },
  ],
  pants: [
    { label: "Dark gray", value: "#3a3a3a" },
    { label: "Black", value: "#1c1c1c" },
    { label: "Brown", value: "#6b4423" },
    { label: "Khaki", value: "#b59b6b" },
    { label: "Forest", value: "#3d5a2a" },
    { label: "Plum", value: "#4b2a7a" },
  ],
  accessory: [
    { label: "None", value: "none" },
    { label: "Glasses", value: "glasses" },
    { label: "Headband", value: "headband" },
    { label: "Crown", value: "crown" },
  ],
};

/** The look a new explorer starts with */
export const DEFAULT_AVATAR = {
  name: "Explorer",
  hairColor: "#c8561c",
  hairStyle: "spiky",
  skin: "#f1c27d",
  eyes: "#22a34a",
  shirt: "#8b5cf6",
  pants: "#3a3a3a",
  accessory: "none",
};

/** A completely random explorer (keeps the current name) */
export function randomAvatar(name = DEFAULT_AVATAR.name) {
  const pick = (list) => list[Math.floor(Math.random() * list.length)].value;
  return {
    name,
    hairColor: pick(AVATAR_OPTIONS.hairColor),
    hairStyle: pick(AVATAR_OPTIONS.hairStyle),
    skin: pick(AVATAR_OPTIONS.skin),
    eyes: pick(AVATAR_OPTIONS.eyes),
    shirt: pick(AVATAR_OPTIONS.shirt),
    pants: pick(AVATAR_OPTIONS.pants),
    accessory: pick(AVATAR_OPTIONS.accessory),
  };
}
