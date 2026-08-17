interface LogoProps {
  size?: number
}

/** Hive brand mark — a rounded white hexagon holding a monogram "H". */
export function Logo({ size = 32 }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Hive"
    >
      <path
        d="M15.02 2.2a2 2 0 0 1 1.96 0l10 5.62A2 2 0 0 1 28 9.57v12.86a2 2 0 0 1-1.02 1.75l-10 5.62a2 2 0 0 1-1.96 0l-10-5.62A2 2 0 0 1 4 22.43V9.57a2 2 0 0 1 1.02-1.75l10-5.62Z"
        fill="#ffffff"
      />
      <path
        d="M12 10.5v11M20 10.5v11M12 16h8"
        stroke="#5202fd"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  )
}
