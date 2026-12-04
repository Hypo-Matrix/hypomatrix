import { cn } from "@/lib/utils";

type Props = { items: { value: string; label: string }[]; className?: string };

/** Big numbers in a ruled row. */
const Stats = ({ items, className }: Props) => (
  <dl
    className={cn(
      "grid border-l border-t sm:grid-flow-col sm:auto-cols-fr",
      className
    )}
  >
    {items.map((item) => (
      <div
        key={item.label}
        className="flex flex-col-reverse gap-2 border-b border-r p-7"
      >
        <dt className="text-sm text-muted-foreground">{item.label}</dt>
        <dd className="font-heading text-[clamp(3rem,6vw,4.5rem)] leading-none">
          {item.value}
        </dd>
      </div>
    ))}
  </dl>
);

export default Stats;
