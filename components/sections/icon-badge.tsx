import { cn } from "@/lib/utils";

/** The recurring gold, rounded-square icon container used across the page. */
export function IconBadge({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "grid size-14 place-items-center rounded-2xl bg-gold/[0.09] text-gold ring-1 ring-gold/10 [&_svg]:size-6",
        className,
      )}
    >
      {children}
    </span>
  );
}
