import { cn } from "@/lib/utils";

const widths = {
  narrow: "max-w-4xl",
  default: "max-w-6xl",
  wide: "max-w-7xl",
};

export function Section({
  id,
  children,
  className,
  width = "default",
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
  width?: keyof typeof widths;
}) {
  return (
    <section
      id={id}
      className={cn(
        "mx-auto scroll-mt-24 px-5 py-20 sm:px-8 sm:py-24 md:py-28",
        widths[width],
        className,
      )}
    >
      {children}
    </section>
  );
}
