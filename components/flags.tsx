import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/i18n/config";

type FlagProps = { className?: string };

function FlagFrame({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 18"
      className={cn(
        "h-4 w-[1.42rem] shrink-0 overflow-hidden rounded-[3px] shadow-[0_0_0_1px_rgba(0,0,0,0.25)]",
        className,
      )}
      role="img"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      {children}
    </svg>
  );
}

export function BrazilFlag({ className }: FlagProps) {
  return (
    <FlagFrame className={className}>
      <rect width="24" height="18" fill="#009b3a" />
      <polygon points="12,1.6 22.6,9 12,16.4 1.4,9" fill="#ffdf00" />
      <circle cx="12" cy="9" r="3.7" fill="#002776" />
      <path
        d="M8.6 8.1c2.3-.6 5-.4 6.9.8"
        fill="none"
        stroke="#fff"
        strokeWidth="0.7"
      />
    </FlagFrame>
  );
}

export function USFlag({ className }: FlagProps) {
  const stripeHeight = 18 / 13;
  // Red stripes on a white field (stripes 1, 3, 5, 7, 9, 11, 13).
  const redStripes = [0, 2, 4, 6, 8, 10, 12];
  return (
    <FlagFrame className={className}>
      <rect width="24" height="18" fill="#fff" />
      {redStripes.map((i) => (
        <rect
          key={i}
          x="0"
          y={i * stripeHeight}
          width="24"
          height={stripeHeight}
          fill="#b22234"
        />
      ))}
      <rect width="10.2" height={stripeHeight * 7} fill="#3c3b6e" />
      <g fill="#fff">
        {[1.6, 3.9, 6.2, 8.5].map((cx) =>
          [1.5, 3.9, 6.3, 8.7].map((cy) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="0.55" />
          )),
        )}
      </g>
    </FlagFrame>
  );
}

export function SpainFlag({ className }: FlagProps) {
  return (
    <FlagFrame className={className}>
      <rect width="24" height="18" fill="#c60b1e" />
      <rect y="4.5" width="24" height="9" fill="#ffc400" />
      <rect x="4.2" y="7.4" width="2.4" height="3.2" rx="0.3" fill="#c8102e" />
    </FlagFrame>
  );
}

export const localeFlags: Record<Locale, (props: FlagProps) => React.JSX.Element> = {
  pt: BrazilFlag,
  en: USFlag,
  es: SpainFlag,
};
