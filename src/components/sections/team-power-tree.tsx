"use client";

import { team } from "@/content/team";
import type { Member } from "@/content/types";
import { cn } from "@/lib/utils";
import paths from "@/router/paths";
import {
  BrainCircuit,
  Cloud,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Globe,
  Layers,
  type LucideIcon,
  Megaphone,
  Palette,
  PenTool,
  Rocket,
  Smartphone,
  Sparkles,
  Terminal,
  TrendingUp,
  Workflow,
  Zap,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import {
  CSSProperties,
  RefObject,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

// ----------------------------------------------------------------------
// The tree: who powers whom. Sagar powers two hubs; the advisor powers the
// engineers, the manager powers design and growth.

const tree: Record<string, string[]> = {
  "sagar-dey": ["jishan-hossain", "krishnapriya-deb"],
  "jishan-hossain": ["prodip-karati-druvo", "tonmoy-deb"],
  "prodip-karati-druvo": ["saikat-dey", "joy-das"],
  "tonmoy-deb": ["digontha-das", "bijoy-das"],
  "krishnapriya-deb": ["maruf-sheikh", "ovi-dey", "nayan-bhowmik"],
};
const ROOT = "sagar-dey";

/** Where each card sits in the desktop grid (8 columns; column 5 is a gap). */
const place: Record<string, string> = {
  "sagar-dey": "col-span-8 row-start-1",
  "jishan-hossain": "col-start-1 col-span-4 row-start-2",
  "krishnapriya-deb": "col-start-6 col-span-3 row-start-2",
  "prodip-karati-druvo": "col-start-1 col-span-2 row-start-3",
  "tonmoy-deb": "col-start-3 col-span-2 row-start-3",
  "maruf-sheikh": "col-start-6 row-start-3",
  "ovi-dey": "col-start-7 row-start-3",
  "nayan-bhowmik": "col-start-8 row-start-3",
  "saikat-dey": "col-start-1 row-start-4",
  "joy-das": "col-start-2 row-start-4",
  "digontha-das": "col-start-3 row-start-4",
  "bijoy-das": "col-start-4 row-start-4",
};

const member = (slug: string) => team.find((m) => m.slug === slug)!;

/** Every parent-to-child link, with its depth (1 = from the root). */
const edges: { from: string; to: string; depth: number }[] = [];
/** Everyone in tree order (parent before children), with their depth. */
const outline: { slug: string; depth: number }[] = [{ slug: ROOT, depth: 0 }];
const depthOf: Record<string, number> = { [ROOT]: 0 };
const walk = (slug: string, depth: number) => {
  for (const child of tree[slug] ?? []) {
    edges.push({ from: slug, to: child, depth: depth + 1 });
    outline.push({ slug: child, depth: depth + 1 });
    depthOf[child] = depth + 1;
    walk(child, depth + 1);
  }
};
walk(ROOT, 0);
const maxDepth = Math.max(...outline.map((o) => o.depth));

/**
 * Pulses leave Sagar one after another and run down every line forever. A line
 * at depth d starts its pulse when the pulse above it arrives, so the light
 * looks like one current flowing through the whole tree. TRAVEL matches the
 * time a pulse takes to cross a line in styles/index.css (power-flow).
 */
const TRAVEL = 1.96;
const delayFor = (depth: number) => `${depth * TRAVEL}s`;

// ----------------------------------------------------------------------
// Cards. Every card in a layout is exactly the same size; long names and roles
// wrap inside it.

type CardProps = {
  member: Member;
  layout: "tile" | "row";
  /** Flashes each time a pulse arrives, starting after this many seconds. */
  flashDelay: string;
  className?: string;
};

const Card = ({ member, layout, flashDelay, className }: CardProps) => {
  const source = member.slug === ROOT;
  return (
    <Link
      href={paths.team.details(member.slug)}
      style={{ "--flash-delay": flashDelay } as CSSProperties}
      className={cn(
        "power-card group relative flex rounded-2xl border bg-gradient-to-b from-card to-background shadow-[0_1px_2px_rgb(0_0_0/0.3)] transition-colors hover:border-foreground/30",
        // The source of the power keeps a faint blue edge.
        source && "ring-1 ring-brand/30",
        layout === "tile"
          ? "h-[9.25rem] w-[8.75rem] flex-col items-center justify-center gap-2.5 px-3 text-center"
          : "h-16 items-center gap-3 px-3",
        className,
      )}
    >
      <span
        className={cn(
          "power-ring relative block shrink-0 overflow-hidden rounded-full bg-muted",
          layout === "tile" ? "size-12" : "size-10",
        )}
      >
        <Image
          src={member.image}
          alt={`${member.name}, ${member.role} at HypoMatrix`}
          fill
          sizes="56px"
          className="object-cover"
        />
      </span>
      <span className="min-w-0">
        <span
          className={cn(
            "block text-[0.9375rem] font-medium leading-tight tracking-[-0.01em]",
            layout === "tile" ? "line-clamp-2" : "truncate",
          )}
        >
          {member.name}
        </span>
        <span
          className={cn(
            "mt-1 line-clamp-2 block text-xs leading-snug text-muted-foreground",
          )}
        >
          {member.role}
        </span>
      </span>
    </Link>
  );
};

// ----------------------------------------------------------------------
// Lines, measured from where the cards actually are.

type Line = { from: string; to: string; depth: number; d: string };
type Rect = DOMRect;
type Shape = (a: Rect, b: Rect) => string;

/** Desktop: a smooth curve from the parent's bottom to the child's top. */
const curve: Shape = (a, b) => {
  const x1 = a.left + a.width / 2;
  const y1 = a.bottom;
  const x2 = b.left + b.width / 2;
  const y2 = b.top;
  const mid = (y1 + y2) / 2;
  return `M ${x1} ${y1} C ${x1} ${mid}, ${x2} ${mid}, ${x2} ${y2}`;
};

/** Phones: down the parent's left side, then a rounded turn into the child. */
const INDENT = 28;
const elbow: Shape = (a, b) => {
  const x1 = a.left + INDENT / 2;
  const y1 = a.bottom;
  const y2 = b.top + b.height / 2;
  const x2 = b.left;
  const r = 8;
  return `M ${x1} ${y1} V ${y2 - r} Q ${x1} ${y2} ${x1 + r} ${y2} H ${x2}`;
};

const usePowerLines = (shape: Shape) => {
  const box = useRef<HTMLDivElement>(null);
  const cards = useRef<Record<string, HTMLElement | null>>({});
  const [lines, setLines] = useState<Line[]>([]);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [paused, setPaused] = useState(true);

  const measure = useCallback(() => {
    const root = box.current;
    if (!root) return;
    const o = root.getBoundingClientRect();
    const local = (el: HTMLElement) => {
      const r = el.getBoundingClientRect();
      return new DOMRect(r.left - o.left, r.top - o.top, r.width, r.height);
    };
    setLines(
      edges.map((edge) => ({
        ...edge,
        d: shape(
          local(cards.current[edge.from]!),
          local(cards.current[edge.to]!),
        ),
      })),
    );
    setSize({ w: o.width, h: o.height });
  }, [shape]);

  useLayoutEffect(() => {
    measure();
    const observer = new ResizeObserver(measure);
    if (box.current) observer.observe(box.current);
    return () => observer.disconnect();
  }, [measure]);

  // Only animate while the tree is on screen.
  useEffect(() => {
    const node = box.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) =>
      setPaused(!entry.isIntersecting),
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const cardRef = (slug: string) => (el: HTMLElement | null) => {
    cards.current[slug] = el;
  };

  return { box, cardRef, lines, size, paused };
};

const PowerLines = ({
  lines,
  size,
  id,
}: {
  lines: Line[];
  size: { w: number; h: number };
  id: string;
}) => (
  <svg
    aria-hidden
    className="pointer-events-none absolute inset-0 overflow-visible"
    width={size.w}
    height={size.h}
  >
    <defs>
      <filter id={id} x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="3" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
    {lines.map((line) => (
      <g key={`${line.from}-${line.to}`}>
        {/* The resting line. */}
        <path d={line.d} fill="none" stroke="var(--input)" strokeWidth={1.25} />
        {/* The pulse running along it, forever. */}
        <path
          d={line.d}
          fill="none"
          stroke="var(--brand)"
          strokeWidth={2.5}
          strokeLinecap="round"
          pathLength={100}
          filter={`url(#${id})`}
          className="power-line"
          style={{ animationDelay: delayFor(line.depth - 1) }}
        />
      </g>
    ))}
  </svg>
);

// ----------------------------------------------------------------------

/** Desktop: cards on a grid, joined by curves. */
const DesktopTree = () => {
  const { box, cardRef, lines, size, paused } = usePowerLines(curve);

  return (
    <div
      ref={box as RefObject<HTMLDivElement>}
      className={cn(
        "relative mx-auto grid w-max grid-cols-[repeat(4,8.75rem)_2rem_repeat(3,8.75rem)] gap-x-2.5 gap-y-9",
        paused && "power-paused",
      )}
    >
      <PowerLines lines={lines} size={size} id="power-glow-wide" />
      {Object.keys(place).map((slug) => (
        <div
          key={slug}
          ref={cardRef(slug)}
          className={cn("relative z-10 justify-self-center", place[slug])}
        >
          <Card
            member={member(slug)}
            layout="tile"
            flashDelay={delayFor(depthOf[slug])}
          />
        </div>
      ))}
    </div>
  );
};

/** Phones and tablets: the tree as an indented outline, lines down the left. */
const MobileTree = () => {
  const { box, cardRef, lines, size, paused } = usePowerLines(elbow);

  return (
    <div
      ref={box as RefObject<HTMLDivElement>}
      className={cn("relative mx-auto max-w-md", paused && "power-paused")}
    >
      <PowerLines lines={lines} size={size} id="power-glow-narrow" />
      <ul className="relative z-10 flex flex-col gap-2">
        {outline.map(({ slug, depth }) => (
          <li
            key={slug}
            style={{
              marginLeft: depth * INDENT,
              // Same width for everyone, whatever the depth.
              width: `calc(100% - ${maxDepth * INDENT}px)`,
            }}
          >
            <div ref={cardRef(slug)}>
              <Card
                member={member(slug)}
                layout="row"
                flashDelay={delayFor(depth)}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

// ----------------------------------------------------------------------
// Faint icons of the work the team does, scattered behind the tree in the two
// brand colours. Decoration only: hidden from screen readers, never clickable.

type Glyph = {
  icon: LucideIcon;
  top: string;
  left: string;
  size: number;
  warm?: boolean;
  tilt: number;
  /** Shown on phones too. */
  phone?: boolean;
};

const glyphs: Glyph[] = [
  { icon: Code2, top: "2%", left: "4%", size: 44, tilt: -12, phone: true },
  { icon: Sparkles, top: "6%", left: "30%", size: 28, warm: true, tilt: 8 },
  { icon: BrainCircuit, top: "4%", left: "68%", size: 48, tilt: 6 },
  {
    icon: Rocket,
    top: "3%",
    left: "90%",
    size: 40,
    warm: true,
    tilt: 20,
    phone: true,
  },
  { icon: Cpu, top: "22%", left: "14%", size: 34, warm: true, tilt: -6 },
  { icon: Layers, top: "24%", left: "50%", size: 30, tilt: 0 },
  { icon: Cloud, top: "20%", left: "82%", size: 42, tilt: -8 },
  { icon: Terminal, top: "42%", left: "2%", size: 38, tilt: 10, phone: true },
  { icon: GitBranch, top: "40%", left: "42%", size: 30, warm: true, tilt: -14 },
  {
    icon: Palette,
    top: "44%",
    left: "94%",
    size: 40,
    warm: true,
    tilt: 12,
    phone: true,
  },
  { icon: Database, top: "58%", left: "22%", size: 32, tilt: 4 },
  {
    icon: Smartphone,
    top: "62%",
    left: "60%",
    size: 34,
    warm: true,
    tilt: -10,
  },
  { icon: Megaphone, top: "60%", left: "86%", size: 38, tilt: -16 },
  {
    icon: Workflow,
    top: "78%",
    left: "6%",
    size: 40,
    warm: true,
    tilt: 6,
    phone: true,
  },
  { icon: Zap, top: "80%", left: "38%", size: 28, tilt: 14 },
  { icon: Globe, top: "84%", left: "72%", size: 44, warm: true, tilt: -4 },
  { icon: PenTool, top: "92%", left: "52%", size: 30, tilt: 18 },
  {
    icon: TrendingUp,
    top: "90%",
    left: "92%",
    size: 36,
    tilt: -6,
    phone: true,
  },
];

const IconField = ({
  fieldRef,
}: {
  fieldRef: RefObject<HTMLDivElement | null>;
}) => (
  <div
    ref={fieldRef}
    aria-hidden
    className="pointer-events-none absolute -inset-x-4 -inset-y-8 overflow-hidden"
  >
    {glyphs.map(({ icon: Icon, top, left, size, warm, tilt, phone }, index) => (
      <span
        key={index}
        className={cn("icon-parallax absolute", !phone && "hidden md:block")}
        style={
          {
            top,
            left,
            // Bigger icons feel nearer, so they follow the pointer further.
            "--depth": `${Math.round(size / 2)}px`,
          } as CSSProperties
        }
      >
        <span
          className="icon-wander block"
          style={
            {
              "--tilt": `${tilt}deg`,
              "--dx": `${6 + (index % 4) * 3}px`,
              "--dy": `${8 + (index % 3) * 4}px`,
              "--wander": `${14 + (index % 5) * 2}s`,
              "--delay": `${-index * 1.3}s`,
            } as CSSProperties
          }
        >
          <span
            className={cn(
              "icon-breathe block",
              warm ? "text-warm" : "text-brand",
            )}
            style={
              {
                "--breathe": `${5 + (index % 4) * 1.5}s`,
                "--delay": `${-index * 0.9}s`,
              } as CSSProperties
            }
          >
            <Icon size={size} strokeWidth={1.25} />
          </span>
        </span>
      </span>
    ))}
  </div>
);

/** Moves the icons a little toward the pointer, for depth. Desktop only. */
const useParallax = () => {
  const area = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = area.current;
    if (!node) return;
    if (
      !window.matchMedia("(pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    let frame = 0;
    const move = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = node.getBoundingClientRect();
        const x = ((event.clientX - r.left) / r.width) * 2 - 1;
        const y = ((event.clientY - r.top) / r.height) * 2 - 1;
        field.current?.style.setProperty("--mx", x.toFixed(3));
        field.current?.style.setProperty("--my", y.toFixed(3));
      });
    };
    const leave = () => {
      field.current?.style.setProperty("--mx", "0");
      field.current?.style.setProperty("--my", "0");
    };
    node.addEventListener("pointermove", move);
    node.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      node.removeEventListener("pointermove", move);
      node.removeEventListener("pointerleave", leave);
    };
  }, []);

  return { area, field };
};

const TeamPowerTree = () => {
  const { area, field } = useParallax();
  return (
    <div ref={area} className="relative isolate">
      <IconField fieldRef={field} />
      <div className="relative hidden xl:block">
        <DesktopTree />
      </div>
      <div className="relative xl:hidden">
        <MobileTree />
      </div>
    </div>
  );
};

export default TeamPowerTree;
