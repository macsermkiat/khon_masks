/**
 * Maps characters to their watercolor background images.
 * Backgrounds are cropped from the original bg.png design file,
 * each panel matching the mood and color of the character's mask.
 */

export type CharacterBgKey =
  | "PHRA_RAM"
  | "SIDA"
  | "HANUMAN"
  | "TOSAKANTH"
  | "PHRA_RAK";

interface CharacterBackground {
  /** Path to the wide (1920px) background image */
  wide: string;
  /** Path to the original panel crop */
  panel: string;
  /** CSS fallback gradient matching the watercolor tones */
  fallbackGradient: string;
}

const characterBackgrounds: Record<CharacterBgKey, CharacterBackground> = {
  PHRA_RAM: {
    wide: "/images/backgrounds/bg-green-wide.webp",
    panel: "/images/backgrounds/bg-green.webp",
    fallbackGradient:
      "linear-gradient(135deg, #c5c896 0%, #b8c48a 40%, #d4cfa0 100%)",
  },
  SIDA: {
    wide: "/images/backgrounds/bg-coral-wide.webp",
    panel: "/images/backgrounds/bg-coral.webp",
    fallbackGradient:
      "linear-gradient(135deg, #e8b4a8 0%, #d4a5a5 40%, #dbb0a0 100%)",
  },
  HANUMAN: {
    wide: "/images/backgrounds/bg-mauve-wide.webp",
    panel: "/images/backgrounds/bg-mauve.webp",
    fallbackGradient:
      "linear-gradient(135deg, #c9a896 0%, #b89a88 40%, #d4b0a0 100%)",
  },
  TOSAKANTH: {
    wide: "/images/backgrounds/bg-mauve-wide.webp",
    panel: "/images/backgrounds/bg-mauve.webp",
    fallbackGradient:
      "linear-gradient(135deg, #b89a88 0%, #a08878 40%, #c4a898 100%)",
  },
  PHRA_RAK: {
    wide: "/images/backgrounds/bg-rose-wide.webp",
    panel: "/images/backgrounds/bg-rose.webp",
    fallbackGradient:
      "linear-gradient(135deg, #d4a5a5 0%, #c99a9a 40%, #dab0a8 100%)",
  },
};

export function getCharacterBackground(
  character: string
): CharacterBackground {
  const key = character.toUpperCase().replace(/-/g, "_") as CharacterBgKey;
  return (
    characterBackgrounds[key] ?? {
      wide: "/images/backgrounds/bg-rose-wide.webp",
      panel: "/images/backgrounds/bg-rose.webp",
      fallbackGradient:
        "linear-gradient(135deg, #D4A5A5 0%, #E8B4A8 50%, #C9A896 100%)",
    }
  );
}

export function getCharacterBgStyle(character: string): React.CSSProperties {
  const bg = getCharacterBackground(character);
  return {
    backgroundImage: `url(${bg.wide})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  };
}

/** Full watercolor strip for homepage hero */
export const heroBgPath = "/images/backgrounds/bg-full.webp";
