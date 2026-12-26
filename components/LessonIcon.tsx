/**
 * Chapter marks. A filled shape plus a dashed ghost of itself: the same
 * language as the pixel sprites on the guide thumbnails, drawn flat.
 */
const TONES: Record<string, { solid: string; soft: string }> = {
  purple: { solid: "#3f2a52", soft: "#cdb8ec" },
  pink: { solid: "#b56075", soft: "#f6c6dc" },
  amber: { solid: "#c78a1e", soft: "#f0d79a" },
  green: { solid: "#5f7f52", soft: "#cadcbf" },
  blue: { solid: "#3c5a8a", soft: "#c3d2e8" },
  rose: { solid: "#a4484e", soft: "#f0c3c4" },
};

export type LessonIconName =
  | "compass"
  | "stack"
  | "cards"
  | "hex"
  | "spark"
  | "pencil"
  | "grid"
  | "clock"
  | "play"
  | "note";

export function LessonIcon({
  name,
  tone = "purple",
  size = 34,
}: {
  name: LessonIconName;
  tone?: keyof typeof TONES;
  size?: number;
}) {
  const c = TONES[tone] ?? TONES.purple;
  const dash = { stroke: c.soft, strokeWidth: 2, strokeDasharray: "3 2.6", fill: "none" };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 34 34"
      fill="none"
      aria-hidden
      className="shrink-0"
    >
      {name === "compass" && (
        <>
          <circle cx="17" cy="17" r="11.5" {...dash} />
          <circle cx="17" cy="17" r="8.5" fill={c.solid} />
          <path d="M21 13 15.5 15.5 13 21l5.5-2.5L21 13Z" fill="#fff" />
        </>
      )}
      {name === "stack" && (
        <>
          <rect x="9" y="6" width="16" height="6" rx="1.6" {...dash} />
          <rect x="7" y="14" width="20" height="6" rx="1.6" fill={c.soft} />
          <rect x="7" y="22" width="13" height="6" rx="1.6" fill={c.solid} />
        </>
      )}
      {name === "cards" && (
        <>
          <rect x="7" y="8" width="9" height="18" rx="2" {...dash} />
          <rect
            x="15"
            y="7"
            width="9"
            height="19"
            rx="2"
            fill={c.soft}
            transform="rotate(7 19.5 16.5)"
          />
          <rect
            x="19"
            y="8"
            width="9"
            height="18"
            rx="2"
            fill={c.solid}
            transform="rotate(13 23.5 17)"
          />
        </>
      )}
      {name === "hex" && (
        <>
          <path
            d="M17 5.5 25.5 10.5v10L17 25.5 8.5 20.5v-10L17 5.5Z"
            fill={c.solid}
          />
          <circle cx="14.5" cy="15" r="1.7" fill="#fff" />
          <circle cx="19.5" cy="15" r="1.7" fill="#fff" />
          <path d="M26 17 31 20v6l-5 3-5-3v-6l5-3Z" {...dash} />
        </>
      )}
      {name === "spark" && (
        <>
          <path d="M11 6 14 13l7 3-7 3-3 7-3-7-7-3 7-3 3-7Z" fill={c.soft} transform="translate(6 2)" />
          <path d="M24 5.5 25.6 9l3.4 1.6-3.4 1.6L24 15.6 22.4 12.2 19 10.6l3.4-1.6L24 5.5Z" fill={c.solid} />
        </>
      )}
      {name === "pencil" && (
        <>
          <path d="M8 26.5 9.5 21l12-12 4.5 4.5-12 12-6 1Z" fill={c.solid} />
          <path d="M20 8 24.5 3.5 30.5 9.5 26 14" {...dash} />
        </>
      )}
      {name === "grid" && (
        <>
          <rect x="6" y="6" width="9" height="9" rx="1.8" fill={c.solid} />
          <rect x="19" y="6" width="9" height="9" rx="1.8" fill={c.soft} />
          <rect x="6" y="19" width="9" height="9" rx="1.8" fill={c.soft} />
          <rect x="19" y="19" width="9" height="9" rx="1.8" {...dash} />
        </>
      )}
      {name === "clock" && (
        <>
          <circle cx="17" cy="17" r="11" {...dash} />
          <circle cx="17" cy="17" r="8" fill={c.soft} />
          <path
            d="M17 12v5.6l3.6 2.2"
            stroke={c.solid}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </>
      )}
      {name === "play" && (
        <>
          <rect x="5" y="9" width="17" height="14" rx="2.4" fill={c.solid} />
          <path d="M12 13.5 17.5 16 12 18.5v-5Z" fill="#fff" />
          <rect x="23" y="11" width="7" height="10" rx="2" {...dash} />
        </>
      )}
      {name === "note" && (
        <>
          <rect x="8" y="5" width="16" height="21" rx="2.2" fill={c.soft} />
          <rect x="11" y="10" width="10" height="2" rx="1" fill={c.solid} />
          <rect x="11" y="15" width="10" height="2" rx="1" fill={c.solid} />
          <rect x="11" y="20" width="6" height="2" rx="1" fill={c.solid} />
          <rect x="13" y="9" width="16" height="21" rx="2.2" {...dash} />
        </>
      )}
    </svg>
  );
}
