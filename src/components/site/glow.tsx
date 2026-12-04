import { cn } from "@/lib/utils";

/** The soft sunrise behind dark sections. Decoration only. */
const Glow = ({ className }: { className?: string }) => (
  <div
    aria-hidden
    className={cn(
      "pointer-events-none absolute inset-0 overflow-hidden",
      className
    )}
  >
    <div className="absolute -bottom-[45%] left-1/2 h-[70%] w-[120%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,var(--glow-a),transparent)] opacity-45 blur-3xl" />
    <div className="absolute -bottom-[30%] left-[8%] h-[55%] w-[55%] rounded-[50%] bg-[radial-gradient(closest-side,var(--glow-b),transparent)] opacity-40 blur-3xl" />
    <div className="absolute -bottom-[35%] right-[4%] h-[50%] w-[45%] rounded-[50%] bg-[radial-gradient(closest-side,var(--glow-c),transparent)] opacity-30 blur-3xl" />
  </div>
);

export default Glow;
