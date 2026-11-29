type LogoProps = {
  className?: string;
  markOnly?: boolean;
  color?: string;
};

export function LogoMark({ className = "", color = "currentColor" }: LogoProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      fill="none"
      stroke={color}
      strokeWidth="1.4"
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="24" />
      <path d="M32 40 V22" strokeLinecap="round" />
      <path d="M32 22 C 27 24, 24 20, 25 15 C 29 16, 32 19, 32 22 Z" />
      <path d="M32 27 C 37 29, 40 25, 39 20 C 35 21, 32 24, 32 27 Z" />
      <path d="M14 38 C 20 32, 26 36, 32 32 C 38 36, 44 32, 50 38" strokeLinecap="round" />
      <path d="M14 44 C 20 38, 26 42, 32 38 C 38 42, 44 38, 50 44" strokeLinecap="round" />
    </svg>
  );
}

export default function Logo({ className = "", markOnly = false, color = "currentColor" }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark className="w-7 h-7 sm:w-8 sm:h-8 shrink-0" color={color} />
      {!markOnly && (
        <span
          className="font-display tracking-[0.12em] text-xl sm:text-2xl"
          style={{ color }}
        >
          WEAVORA
        </span>
      )}
    </span>
  );
}
