/**
 * College Universe crest logo mark.
 * `onDark` swaps to a gold shield with navy lettering for navy backgrounds.
 * Source file: public/logos/college-universe-crest.svg
 */
export default function CrestMark({ onDark = false, className = "size-11" }: { onDark?: boolean; className?: string }) {
  const shield = onDark ? "#F4B942" : "#142B4A";
  const accent = onDark ? "#142B4A" : "#F4B942";
  const letters = onDark ? "#142B4A" : "#FFFFFF";
  return (
    <svg viewBox="0 0 64 64" className={`shrink-0 ${className}`} aria-hidden focusable="false">
      <path d="M32 4 55 12v19c0 15-10 24-23 29C19 55 9 46 9 31V12Z" fill={shield} />
      <path d="M32 9 50 15.5V31c0 12-8 19.5-18 24-10-4.5-18-12-18-24V15.5Z" fill="none" stroke={accent} strokeWidth="1.6" />
      <path d="M32 13l1.6 4.4L38 19l-4.4 1.6L32 25l-1.6-4.4L26 19l4.4-1.6Z" fill={accent} />
      <text
        x="32"
        y="45"
        textAnchor="middle"
        fontFamily="var(--font-playfair), Georgia, serif"
        fontWeight="700"
        fontSize="19"
        fill={letters}
      >
        CU
      </text>
    </svg>
  );
}
