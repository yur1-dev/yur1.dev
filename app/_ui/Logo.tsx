// The y1 mark: a "y" whose stem doubles as the stroke of a short "1". Exported files live in /public/brand.
import type { CSSProperties } from "react";

export function LogoMark({ size = 32, className, style, id = "y1g" }: { size?: number; className?: string; style?: CSSProperties; id?: string }) {
  return (
    <svg width={size * 0.868} height={size} viewBox="0 8 46 53" className={className} style={style} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="6" y1="12" x2="40" y2="58" gradientUnits="userSpaceOnUse">
          <stop stopColor="#a3e635" />
          <stop offset="1" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      <g fill="none" stroke={`url(#${id})`} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M36 15V35Q36 39 33.5 42L19 55" />
        <path d="M36 15L25 22" />
        <path d="M10 25V32Q10 42 20 42H33.5" />
      </g>
    </svg>
  );
}

export default function Logo({ size = 34 }: { size?: number }) {
  return <LogoMark size={size} className="logo" />;
}
