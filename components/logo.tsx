import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "font-sans font-bold leading-[0.82] tracking-[-0.04em] select-none",
        className,
      )}
    >
      <span className="block text-[1.6rem] text-[#f5efe4]">summit</span>
      <span className="ml-0.5 block text-[1.25rem] text-gold-deep">visa</span>
      <span className="sr-only">Summit Visa</span>
    </span>
  );
}
