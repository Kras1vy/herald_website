import { cn } from "@/lib/cn";

export function WordmarkRail({ className }: { className?: string }) {
  return (
    <aside
      aria-hidden="true"
      className={cn(
        "pointer-events-none hidden select-none lg:block",
        "border-r hairline",
        className,
      )}
    >
      <div className="flex h-full items-center justify-center px-10">
        <div className="caps text-[4.5rem] font-semibold tracking-[0.34em] text-black/15 [writing-mode:vertical-rl]">
          HERALD
        </div>
      </div>
    </aside>
  );
}
